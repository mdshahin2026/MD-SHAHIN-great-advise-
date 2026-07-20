/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Guideline } from "../types";
import {
  Play,
  Volume2,
  CheckCircle,
  Clock,
  Shield,
  Users,
  Sparkles,
  Settings,
  CircleCheck,
} from "lucide-react";

interface GuidelineCardProps {
  guideline: Guideline;
  isActive: boolean; // Currently being read
  isPlaying: boolean; // Reading is playing vs paused
  isSelected: boolean; // Selected for Google Tasks sync
  isSynced: boolean; // Already synced to Google Tasks
  onPlayClick: () => void;
  onSelectToggle: () => void;
}

export const GuidelineCard: React.FC<GuidelineCardProps> = ({
  guideline,
  isActive,
  isPlaying,
  isSelected,
  isSynced,
  onPlayClick,
  onSelectToggle,
}) => {
  // Map category to styles & icons
  const getCategoryTheme = (cat: string) => {
    switch (cat) {
      case "discipline":
        return {
          icon: Clock,
          bg: "bg-amber-50 hover:bg-amber-100/70 border-amber-200/60 dark:bg-amber-950/20 dark:border-amber-900/40",
          text: "text-amber-700 dark:text-amber-400",
          accent: "border-amber-500",
          badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
        };
      case "integrity":
        return {
          icon: Shield,
          bg: "bg-indigo-50 hover:bg-indigo-100/70 border-indigo-200/60 dark:bg-indigo-950/20 dark:border-indigo-900/40",
          text: "text-indigo-700 dark:text-indigo-400",
          accent: "border-indigo-500",
          badge: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300",
        };
      case "teamwork":
        return {
          icon: Users,
          bg: "bg-emerald-50 hover:bg-emerald-100/70 border-emerald-200/60 dark:bg-emerald-950/20 dark:border-emerald-900/40",
          text: "text-emerald-700 dark:text-emerald-400",
          accent: "border-emerald-500",
          badge: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
        };
      case "growth":
        return {
          icon: Sparkles,
          bg: "bg-purple-50 hover:bg-purple-100/70 border-purple-200/60 dark:bg-purple-950/20 dark:border-purple-900/40",
          text: "text-purple-700 dark:text-purple-400",
          accent: "border-purple-500",
          badge: "bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300",
        };
      case "operations":
      default:
        return {
          icon: Settings,
          bg: "bg-sky-50 hover:bg-sky-100/70 border-sky-200/60 dark:bg-sky-950/20 dark:border-sky-900/40",
          text: "text-sky-700 dark:text-sky-400",
          accent: "border-sky-500",
          badge: "bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300",
        };
    }
  };

  const theme = getCategoryTheme(guideline.category);
  const CategoryIcon = theme.icon;

  return (
    <div
      id={`guideline-card-${guideline.id}`}
      className={`relative flex flex-col justify-between p-5 rounded-2xl border transition-all duration-300 ${
        isActive
          ? "ring-2 ring-emerald-500 bg-emerald-50/40 border-emerald-300 dark:bg-emerald-950/20"
          : theme.bg
      } ${isSelected ? "shadow-md scale-[1.01]" : "shadow-sm hover:shadow"}`}
    >
      {/* Top Section */}
      <div className="flex items-start justify-between gap-3 mb-4">
        {/* Category Badge & Checkbox */}
        <div className="flex items-center gap-2">
          <input
            id={`guideline-checkbox-${guideline.id}`}
            type="checkbox"
            checked={isSelected}
            onChange={onSelectToggle}
            className="w-4.5 h-4.5 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
          />
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-full flex items-center gap-1 ${theme.badge}`}
          >
            <CategoryIcon className="w-3.5 h-3.5" />
            {guideline.categoryNameBengali}
          </span>
        </div>

        {/* Sync Status Badge */}
        {isSynced && (
          <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full border border-emerald-200/50">
            <CheckCircle className="w-3.5 h-3.5" />
            টাস্কে যুক্ত
          </span>
        )}
      </div>

      {/* Main Guideline Text */}
      <div className="flex-1 mb-6">
        <div className="flex gap-3">
          <span className="font-mono text-lg font-bold text-gray-400 select-none">
            {guideline.id.toLocaleString("bn-BD")}।
          </span>
          <p
            className={`text-[17px] font-medium leading-relaxed ${
              isActive ? "text-emerald-900 dark:text-emerald-200" : "text-gray-800 dark:text-gray-200"
            }`}
          >
            {guideline.text}
          </p>
        </div>
      </div>

      {/* Action Buttons Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800/60">
        <button
          id={`play-button-${guideline.id}`}
          onClick={onPlayClick}
          className={`flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${
            isActive && isPlaying
              ? "bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
              : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
          }`}
        >
          {isActive && isPlaying ? (
            <>
              <Volume2 className="w-4 h-4 animate-bounce" />
              শুনুন (চলছে)
            </>
          ) : (
            <>
              <Play className="w-4 h-4 text-emerald-600" />
              শুনুন
            </>
          )}
        </button>

        <span className="font-mono text-xs text-gray-400 dark:text-gray-500">
          আইডি: #{guideline.id}
        </span>
      </div>
    </div>
  );
};
