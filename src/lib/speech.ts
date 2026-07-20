/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SpeechVoiceOption {
  name: string;
  lang: string;
  native: boolean;
  raw: SpeechSynthesisVoice;
}

export class SpeechService {
  private synth: SpeechSynthesis | null = null;
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private voicesList: SpeechSynthesisVoice[] = [];

  constructor() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      this.synth = window.speechSynthesis;
      this.loadVoices();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.loadVoices();
      }
    }
  }

  private loadVoices() {
    if (!this.synth) return;
    this.voicesList = this.synth.getVoices();
  }

  /**
   * Filter and return Bengali voices specifically.
   */
  public getBengaliVoices(): SpeechSynthesisVoice[] {
    if (this.voicesList.length === 0 && this.synth) {
      this.voicesList = this.synth.getVoices();
    }
    // Search for 'bn' or 'bengali'
    return this.voicesList.filter(
      (voice) =>
        voice.lang.toLowerCase().startsWith("bn") ||
        voice.name.toLowerCase().includes("bengali") ||
        voice.name.toLowerCase().includes("bangla")
    );
  }

  /**
   * Return all system voices.
   */
  public getAllVoices(): SpeechSynthesisVoice[] {
    return this.voicesList;
  }

  /**
   * Play the given Bengali text.
   */
  public speak(
    text: string,
    options: {
      rate?: number;
      voice?: SpeechSynthesisVoice | null;
      onStart?: () => void;
      onEnd?: () => void;
      onError?: (err: any) => void;
    } = {}
  ) {
    if (!this.synth) {
      if (options.onError) {
        options.onError(new Error("Speech synthesis not supported in this browser."));
      }
      return;
    }

    // Cancel current speaking
    this.synth.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "bn-BD"; // Bengali (Bangladesh) primary target

    // Set voice if available
    if (options.voice) {
      utterance.voice = options.voice;
    } else {
      // Find any Bengali voice as default fallback
      const bnVoices = this.getBengaliVoices();
      if (bnVoices.length > 0) {
        // Prefer Google Bengali voice if available, otherwise first Bengali voice
        const googleBn = bnVoices.find(v => v.name.toLowerCase().includes("google"));
        utterance.voice = googleBn || bnVoices[0];
      }
    }

    // Set playback parameters
    if (options.rate !== undefined) {
      utterance.rate = options.rate;
    }

    // Add listeners
    if (options.onStart) {
      utterance.onstart = () => {
        options.onStart?.();
      };
    }

    utterance.onend = () => {
      this.currentUtterance = null;
      options.onEnd?.();
    };

    utterance.onerror = (event) => {
      this.currentUtterance = null;
      // Filter out benign user cancel events
      if (event.error !== "interrupted") {
        options.onError?.(event);
      }
    };

    this.currentUtterance = utterance;
    this.synth.speak(utterance);
  }

  /**
   * Pause speech synthesis
   */
  public pause() {
    if (this.synth && this.synth.speaking) {
      this.synth.pause();
    }
  }

  /**
   * Resume speech synthesis
   */
  public resume() {
    if (this.synth && this.synth.paused) {
      this.synth.resume();
    }
  }

  /**
   * Cancel speech synthesis
   */
  public cancel() {
    if (this.synth) {
      this.synth.cancel();
      this.currentUtterance = null;
    }
  }

  /**
   * Check if speaking
   */
  public isSpeaking(): boolean {
    return this.synth ? this.synth.speaking : false;
  }

  /**
   * Check if paused
   */
  public isPaused(): boolean {
    return this.synth ? this.synth.paused : false;
  }
}

export const speechService = new SpeechService();
