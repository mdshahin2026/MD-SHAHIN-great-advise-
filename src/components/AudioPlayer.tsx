/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { speechService } from "../lib/speech";
import { Guideline } from "../types";
import {
  Play,
  Pause,
  Square,
  SkipForward,
  SkipBack,
  Volume2,
  Gauge,
  Sparkles,
  RefreshCw,
} from "lucide-react";

interface AudioPlayerProps {
  guidelines: Guideline[];
  activeGuidelineId: number | null;
  isPlaying: boolean;
  onGuidelineChange: (id: number | null) => void;
  onIsPlayingChange: (playing: boolean) => void;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({
  guidelines,
  activeGuidelineId,
  isPlaying,
  onGuidelineChange,
  onIsPlayingChange,
}) => {
  const [speed, setSpeed] = useState<number>(1);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);

  const activeGuidelineIndex = guidelines.findIndex((g) => g.id === activeGuidelineId);
  const activeGuideline = activeGuidelineId !== null ? guidelines[activeGuidelineIndex] : null;

  // Load voices on mount and voice change
  useEffect(() => {
    const loadSystemVoices = () => {
      const bnVoices = speechService.getBengaliVoices();
      setVoices(bnVoices);
      if (bnVoices.length > 0 && !selectedVoice) {
        // Try to select a Google voice, otherwise the first one
        const googleVoice = bnVoices.find((v) => v.name.toLowerCase().includes("google"));
        setSelectedVoice(googleVoice || bnVoices[0]);
      }
    };

    loadSystemVoices();
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = loadSystemVoices;
    }
  }, []);

  // When activeGuideline or speed changes, re-speak if we are in playing state
  useEffect(() => {
    if (isPlaying && activeGuideline) {
      speakGuideline(activeGuideline);
    }
  }, [activeGuidelineId, speed, selectedVoice]);

  const speakGuideline = (guideline: Guideline) => {
    speechService.speak(guideline.text, {
      rate: speed,
      voice: selectedVoice,
      onStart: () => {
        onIsPlayingChange(true);
      },
      onEnd: () => {
        handleSpeechEnd();
      },
      onError: (err) => {
        console.error("Speech error:", err);
        onIsPlayingChange(false);
      },
    });
  };

  const handleSpeechEnd = () => {
    if (autoAdvance && activeGuidelineIndex !== -1 && activeGuidelineIndex < guidelines.length - 1) {
      // Advance to next guideline
      const nextId = guidelines[activeGuidelineIndex + 1].id;
      onGuidelineChange(nextId);
    } else {
      // End of list or auto-advance off
      onIsPlayingChange(false);
      onGuidelineChange(null);
      speechService.cancel();
    }
  };

  const handlePlayPause = () => {
    if (activeGuidelineId === null) {
      // Start with the first one
      onGuidelineChange(guidelines[0].id);
      onIsPlayingChange(true);
      return;
    }

    if (isPlaying) {
      speechService.cancel();
      onIsPlayingChange(false);
    } else {
      if (activeGuideline) {
        speakGuideline(activeGuideline);
        onIsPlayingChange(true);
      }
    }
  };

  const handleStop = () => {
    speechService.cancel();
    onIsPlayingChange(false);
    onGuidelineChange(null);
  };

  const handlePrev = () => {
    if (activeGuidelineIndex > 0) {
      onGuidelineChange(guidelines[activeGuidelineIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (activeGuidelineIndex < guidelines.length - 1) {
      onGuidelineChange(guidelines[activeGuidelineIndex + 1].id);
    }
  };

  return (
    <div
      id="audio-guideline-player"
      className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-5 bg-white/95 backdrop-blur-md border-t border-gray-200 shadow-[0_-8px_30px_rgba(0,0,0,0.08)] transition-all duration-300 dark:bg-gray-900/95 dark:border-gray-800"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left: Active Policy Details */}
        <div className="w-full md:w-1/3 flex items-center gap-3">
          <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40">
            {isPlaying ? (
              // Waveform animation
              <div className="flex items-end gap-0.5 w-6 h-5">
                <span className="w-1 bg-emerald-500 rounded-full animate-[bounce_0.8s_infinite_100ms]" style={{ height: "40%" }} />
                <span className="w-1 bg-emerald-500 rounded-full animate-[bounce_0.8s_infinite_300ms]" style={{ height: "100%" }} />
                <span className="w-1 bg-emerald-500 rounded-full animate-[bounce_0.8s_infinite_0ms]" style={{ height: "60%" }} />
                <span className="w-1 bg-emerald-500 rounded-full animate-[bounce_0.8s_infinite_200ms]" style={{ height: "80%" }} />
              </div>
            ) : (
              <Volume2 className="w-5 h-5 text-emerald-600" />
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            {activeGuideline ? (
              <>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase">
                  নীতিবাক্য {activeGuideline.id.toLocaleString("bn-BD")} / ৩০
                </span>
                <p className="text-[14px] font-semibold text-gray-800 dark:text-gray-100 truncate mt-0.5">
                  {activeGuideline.text}
                </p>
              </>
            ) : (
              <>
                <span className="text-[11px] font-bold text-gray-400 dark:text-gray-500 tracking-wider uppercase">
                  প্লেয়ার নিষ্ক্রিয়
                </span>
                <p className="text-[14px] font-medium text-gray-500 dark:text-gray-400 mt-0.5">
                  নীতিবাক্য শুনতে প্লে বাটনে চাপুন
                </p>
              </>
            )}
          </div>
        </div>

        {/* Center: Controls */}
        <div className="flex flex-col items-center gap-2 w-full md:w-auto">
          <div className="flex items-center gap-3">
            {/* Prev Button */}
            <button
              id="player-prev-btn"
              onClick={handlePrev}
              disabled={activeGuidelineIndex <= 0}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent dark:text-gray-400 dark:hover:bg-gray-800 transition"
              title="পূর্ববর্তী নীতিবাক্য"
            >
              <SkipBack className="w-5 h-5" />
            </button>

            {/* Play/Pause Button */}
            <button
              id="player-play-btn"
              onClick={handlePlayPause}
              className="p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg transition-all transform hover:scale-105"
              title={isPlaying ? "বিরতি" : "শুনুন"}
            >
              {isPlaying ? <Pause className="w-6 h-6 fill-white" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
            </button>

            {/* Stop Button */}
            <button
              id="player-stop-btn"
              onClick={handleStop}
              disabled={activeGuidelineId === null}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent dark:text-gray-400 dark:hover:bg-gray-800 transition"
              title="বন্ধ করুন"
            >
              <Square className="w-5 h-5" />
            </button>

            {/* Next Button */}
            <button
              id="player-next-btn"
              onClick={handleNext}
              disabled={activeGuidelineIndex === -1 || activeGuidelineIndex >= guidelines.length - 1}
              className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 disabled:opacity-30 disabled:hover:bg-transparent dark:text-gray-400 dark:hover:bg-gray-800 transition"
              title="পরবর্তী নীতিবাক্য"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Right: Audio Settings (Rate, Voices, AutoAdvance) */}
        <div className="w-full md:w-1/3 flex flex-wrap items-center justify-end gap-4 text-xs">
          
          {/* Auto Advance Toggle */}
          <button
            id="player-autoadvance-btn"
            onClick={() => setAutoAdvance(!autoAdvance)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-medium transition ${
              autoAdvance
                ? "bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/20 dark:border-emerald-900/30 dark:text-emerald-400"
                : "bg-gray-50 border-gray-200 text-gray-600 dark:bg-gray-850 dark:border-gray-800 dark:text-gray-400"
            }`}
            title="একটি নীতিবাক্য শেষ হলে স্বয়ংক্রিয়ভাবে পরবর্তী নীতিবাক্যে যাওয়া"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${autoAdvance ? "animate-spin-slow" : ""}`} />
            স্বয়ংক্রিয় প্লেব্যাক: {autoAdvance ? "অন" : "অফ"}
          </button>

          {/* Speed / Rate Controller */}
          <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
            <Gauge className="w-3.5 h-3.5 text-gray-400 ml-1.5" />
            <select
              id="player-speed-select"
              value={speed}
              onChange={(e) => setSpeed(parseFloat(e.target.value))}
              className="bg-transparent border-0 font-medium text-gray-700 dark:text-gray-200 focus:ring-0 py-0.5 cursor-pointer"
            >
              <option value="0.8">০.৮x গতি</option>
              <option value="1">১.০x গতি</option>
              <option value="1.2">১.২x গতি</option>
              <option value="1.5">১.৫x গতি</option>
            </select>
          </div>

          {/* Voice Selector (Bengali voices only) */}
          {voices.length > 0 ? (
            <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg max-w-[160px]">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500 ml-1.5 shrink-0" />
              <select
                id="player-voice-select"
                value={selectedVoice?.name || ""}
                onChange={(e) => {
                  const voice = voices.find((v) => v.name === e.target.value);
                  if (voice) setSelectedVoice(voice);
                }}
                className="bg-transparent border-0 font-medium text-gray-700 dark:text-gray-200 focus:ring-0 py-0.5 cursor-pointer truncate text-ellipsis shrink"
              >
                {voices.map((voice) => (
                  <option key={voice.name} value={voice.name}>
                    {voice.name.replace(/Google/gi, "গুগুল").replace(/Bengali/gi, "বাংলা")}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <span className="text-[11px] font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg dark:bg-amber-950/20 dark:text-amber-400">
              ডিফল্ট বাংলা ভয়েস সক্রিয়
            </span>
          )}

        </div>
      </div>
    </div>
  );
};
