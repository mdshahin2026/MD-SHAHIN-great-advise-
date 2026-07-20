/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from "react";
import { User } from "firebase/auth";
import { initAuth } from "./lib/firebase";
import { OFFICE_GUIDELINES, Guideline } from "./types";
import { GuidelineCard } from "./components/GuidelineCard";
import { AudioPlayer } from "./components/AudioPlayer";
import { TasksPanel } from "./components/TasksPanel";
import {
  Search,
  Filter,
  CheckCircle,
  HelpCircle,
  Clock,
  Shield,
  Users,
  Sparkles,
  Settings,
  Grid,
  List,
  RotateCcw,
  CheckSquare,
  Square,
  Volume2,
} from "lucide-react";

export default function App() {
  // Auth state
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  // Guidelines interactive state
  const [selectedGuidelineIds, setSelectedGuidelineIds] = useState<number[]>([]);
  const [syncedGuidelineIds, setSyncedGuidelineIds] = useState<number[]>([]);
  const [activeGuidelineId, setActiveGuidelineId] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showHelp, setShowHelp] = useState<boolean>(true);

  // Initialize auth state listener on mount
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, token) => {
        setUser(currentUser);
        setAccessToken(token);
      },
      () => {
        setUser(null);
        setAccessToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  // Filter guidelines based on query & category
  const filteredGuidelines = useMemo(() => {
    return OFFICE_GUIDELINES.filter((guideline) => {
      const matchesSearch = guideline.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
        guideline.id.toString().includes(searchQuery) ||
        guideline.categoryNameBengali.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === "all" || guideline.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  // Statistics calculation
  const stats = useMemo(() => {
    const total = OFFICE_GUIDELINES.length;
    const synced = syncedGuidelineIds.length;
    const syncedPercent = Math.round((synced / total) * 100) || 0;
    
    // Group count by category
    const categoriesCount = OFFICE_GUIDELINES.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      total,
      synced,
      syncedPercent,
      categoriesCount,
    };
  }, [syncedGuidelineIds]);

  // Handle Play Click for individual card
  const handlePlayGuideline = (id: number) => {
    if (activeGuidelineId === id) {
      // Toggle play/pause
      setIsPlaying(!isPlaying);
    } else {
      setActiveGuidelineId(id);
      setIsPlaying(true);
    }
  };

  // Toggle selection checkbox for single card
  const handleToggleSelect = (id: number) => {
    setSelectedGuidelineIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Bulk operations
  const handleSelectAllFiltered = () => {
    const filteredIds = filteredGuidelines.map((g) => g.id);
    setSelectedGuidelineIds((prev) => {
      // Add all filtered IDs that aren't already selected
      const uniqueNew = filteredIds.filter((id) => !prev.includes(id));
      return [...prev, ...uniqueNew];
    });
  };

  const handleDeselectAllFiltered = () => {
    const filteredIds = filteredGuidelines.map((g) => g.id);
    setSelectedGuidelineIds((prev) => prev.filter((id) => !filteredIds.includes(id)));
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
  };

  return (
    <div className="min-h-screen bg-gray-50/50 text-gray-800 pb-32">
      {/* Premium Header Banner */}
      <header className="relative bg-gradient-to-r from-emerald-800 to-teal-900 text-white py-12 px-6 md:px-12 shadow-md overflow-hidden">
        {/* Background visual graphics */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-emerald-100 to-teal-900" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl -mr-20 -mt-20" />
        
        <div className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-200 text-xs font-semibold uppercase tracking-wider">
              <CheckCircle className="w-3.5 h-3.5" />
              ১০০ জনের বড় প্রতিষ্ঠানের জন্য গাইড
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              অফিস কর্মসংস্কৃতি ও নীতিবাক্য পোর্টাল
            </h1>
            <p className="text-emerald-100/90 text-sm md:text-[15px] font-medium max-w-2xl leading-relaxed">
              সংগঠনের শৃঙ্খলা, সততা, এবং পেশাদারিত্ব বজায় রাখার ৩০টি সুবর্ণ নীতিবাক্য। নীতিবাক্যগুলো ধারাবাহিকভাবে শুনতে নিচে প্লে বাটনে চাপুন অথবা সরাসরি আপনার গুগল টাস্ক চেকলিস্টে সিঙ্ক করুন।
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 shrink-0 flex items-center gap-4">
            <div className="text-center px-2">
              <span className="block text-2xl font-extrabold text-emerald-300">৩০টি</span>
              <span className="text-[11px] text-emerald-100 font-medium uppercase tracking-wider">মোট নীতিবাক্য</span>
            </div>
            <div className="w-px h-10 bg-white/20" />
            <div className="text-center px-2">
              <span className="block text-2xl font-extrabold text-emerald-300">
                {stats.syncedPercent.toLocaleString("bn-BD")}%
              </span>
              <span className="text-[11px] text-emerald-100 font-medium uppercase tracking-wider">টাস্ক সিঙ্ক প্রোগ্রেস</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8">
        
        {/* Help & Instruction Box */}
        {showHelp && (
          <div id="app-help-box" className="bg-emerald-50/60 border border-emerald-100 rounded-3xl p-5 mb-8 relative transition-all shadow-sm">
            <button
              id="close-help-btn"
              onClick={() => setShowHelp(false)}
              className="absolute top-4 right-4 text-emerald-700/60 hover:text-emerald-900 text-xs font-bold transition cursor-pointer"
            >
              বন্ধ করুন [x]
            </button>
            <div className="flex gap-3.5">
              <div className="p-2.5 bg-emerald-100 rounded-2xl text-emerald-800 shrink-0 self-start">
                <HelpCircle className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h4 className="font-bold text-emerald-900 text-[15px]">ব্যবহার নির্দেশিকা ও সুবিধা</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-gray-700 leading-relaxed pt-1">
                  <div className="space-y-1">
                    <span className="font-bold text-emerald-800 block">🔊 বাংলা নীতিবাক্য শ্রবণ:</span>
                    নিচের প্লেয়ার বা প্রতি কার্ডের 'শুনুন' বাটনে ক্লিক করে নীতিবাক্যগুলো স্পষ্ট বাংলা উচ্চারণে শুনতে পারবেন। প্লেয়ারের স্পিড ও ভয়েস পরিবর্তন করার সুবিধা রয়েছে।
                  </div>
                  <div className="space-y-1">
                    <span className="font-bold text-emerald-800 block">📋 গুগল টাস্ক (Google Tasks) সিঙ্ক:</span>
                    ডানপাশে গুগল দিয়ে লগ-ইন করুন। আপনার বামপাশের নীতিবাক্যগুলোর চেক-বক্স সিলেক্ট করে 'টাস্কে যুক্ত করুন' বাটনে ক্লিক করলেই আপনার গুগল টাস্কে একটি নতুন টাস্ক লিস্ট বা কাজ হিসেবে যুক্ত হবে।
                  </div>
                  <div className="space-y-1">
                    <span className="font-bold text-emerald-800 block">📊 ১০০ জনের সুসংগঠিত টিম:</span>
                    এই সংক্ষিপ্ত নীতিবাক্যগুলো সবার মাঝে নিয়ম মেনে চলার সুঅভ্যাস ও পেশাদারিত্ব গড়ে তুলতে সহায়ক হবে। কাজের অগ্রগতির সাথে গুগল টাস্কে কাজের স্ট্যাটাস আপডেট করুন।
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard Layout: Left Content, Right Sidepanel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Guidelines List & Filters (8 Columns) */}
          <section className="lg:col-span-8 space-y-6">
            
            {/* Filters Bar */}
            <div className="bg-white rounded-3xl border border-gray-100 p-4 md:p-5 shadow-sm space-y-4 dark:bg-gray-900 dark:border-gray-800">
              <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
                
                {/* Search Input */}
                <div className="relative w-full md:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="search-input"
                    type="text"
                    placeholder="নীতিবাক্য বা আইডি খুঁজুন..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 text-sm bg-gray-50 border border-gray-200/80 rounded-xl focus:ring-emerald-500 focus:border-emerald-500 dark:bg-gray-850 dark:border-gray-700 dark:text-gray-200"
                  />
                </div>

                {/* Categories Tab Selectors */}
                <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                  <button
                    id="cat-filter-all"
                    onClick={() => setSelectedCategory("all")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                      selectedCategory === "all"
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "bg-gray-50 text-gray-600 hover:bg-gray-100 dark:bg-gray-850 dark:text-gray-300"
                    }`}
                  >
                    সবগুলো
                  </button>
                  <button
                    id="cat-filter-discipline"
                    onClick={() => setSelectedCategory("discipline")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                      selectedCategory === "discipline"
                        ? "bg-amber-600 text-white shadow-sm"
                        : "bg-amber-50/60 text-amber-800 hover:bg-amber-100/70"
                    }`}
                  >
                    <Clock className="w-3 h-3" />
                    শৃঙ্খলা
                  </button>
                  <button
                    id="cat-filter-integrity"
                    onClick={() => setSelectedCategory("integrity")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                      selectedCategory === "integrity"
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "bg-indigo-50/60 text-indigo-800 hover:bg-indigo-100/70"
                    }`}
                  >
                    <Shield className="w-3 h-3" />
                    সততা
                  </button>
                  <button
                    id="cat-filter-teamwork"
                    onClick={() => setSelectedCategory("teamwork")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                      selectedCategory === "teamwork"
                        ? "bg-emerald-600 text-white shadow-sm"
                        : "bg-emerald-50/60 text-emerald-800 hover:bg-emerald-100/70"
                    }`}
                  >
                    <Users className="w-3 h-3" />
                    দলগত কাজ
                  </button>
                  <button
                    id="cat-filter-growth"
                    onClick={() => setSelectedCategory("growth")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                      selectedCategory === "growth"
                        ? "bg-purple-600 text-white shadow-sm"
                        : "bg-purple-50/60 text-purple-800 hover:bg-purple-100/70"
                    }`}
                  >
                    <Sparkles className="w-3 h-3" />
                    উন্নতি
                  </button>
                </div>

              </div>

              {/* Bulk Selection Actions & Grid/List Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-gray-100 dark:border-gray-800/80">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-bold text-gray-400 mr-2">নির্বাচন:</span>
                  <button
                    id="bulk-select-all-btn"
                    onClick={handleSelectAllFiltered}
                    className="text-emerald-600 hover:text-emerald-700 font-bold transition flex items-center gap-1"
                  >
                    <CheckSquare className="w-3.5 h-3.5" />
                    ফিল্টারকৃত সব সিলেক্ট
                  </button>
                  <span className="text-gray-300">|</span>
                  <button
                    id="bulk-deselect-all-btn"
                    onClick={handleDeselectAllFiltered}
                    className="text-gray-500 hover:text-gray-600 font-semibold transition flex items-center gap-1"
                  >
                    <Square className="w-3.5 h-3.5" />
                    নির্বাচন বাতিল
                  </button>
                  {(searchQuery || selectedCategory !== "all") && (
                    <>
                      <span className="text-gray-300">|</span>
                      <button
                        id="reset-filters-btn"
                        onClick={handleResetFilters}
                        className="text-amber-600 hover:text-amber-700 font-semibold transition flex items-center gap-1"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        রিসেট ফিল্টার
                      </button>
                    </>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-gray-400">
                    ফিল্টারকৃত: {filteredGuidelines.length.toLocaleString("bn-BD")} / ৩০
                  </span>
                  
                  {/* Grid / List Toggler */}
                  <div className="flex items-center bg-gray-100 p-0.5 rounded-lg dark:bg-gray-850">
                    <button
                      id="view-mode-grid"
                      onClick={() => setViewMode("grid")}
                      className={`p-1 rounded transition ${
                        viewMode === "grid" ? "bg-white shadow text-emerald-600" : "text-gray-400 hover:text-gray-600"
                      }`}
                      title="গ্রিড ভিউ"
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      id="view-mode-list"
                      onClick={() => setViewMode("list")}
                      className={`p-1 rounded transition ${
                        viewMode === "list" ? "bg-white shadow text-emerald-600" : "text-gray-400 hover:text-gray-600"
                      }`}
                      title="লিস্ট ভিউ"
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Empty States */}
            {filteredGuidelines.length === 0 && (
              <div className="bg-white rounded-3xl border border-gray-100 p-12 text-center shadow-sm dark:bg-gray-900 dark:border-gray-800">
                <Search className="w-12 h-12 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
                <h3 className="font-bold text-gray-700 dark:text-gray-300 mb-1">কোনো নীতিবাক্য পাওয়া যায়নি</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                  আপনার অনুসন্ধানকৃত শব্দের সাথে মিলছে এমন কোনো গাইডলাইন বা নির্দেশনা খুঁজে পাওয়া যায়নি। অনুগ্রহ করে অনুসন্ধান পরিবর্তন বা রিসেট করুন।
                </p>
                <button
                  id="empty-state-reset-btn"
                  onClick={handleResetFilters}
                  className="mt-4 px-4 py-2 bg-emerald-50 text-emerald-700 font-bold rounded-xl text-xs hover:bg-emerald-100 transition"
                >
                  ফিল্টার রিসেট করুন
                </button>
              </div>
            )}

            {/* Guidelines Cards Container */}
            <div
              id="guidelines-list-container"
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 gap-5"
                  : "space-y-4"
              }
            >
              {filteredGuidelines.map((guideline) => (
                <GuidelineCard
                  key={guideline.id}
                  guideline={guideline}
                  isActive={activeGuidelineId === guideline.id}
                  isPlaying={isPlaying}
                  isSelected={selectedGuidelineIds.includes(guideline.id)}
                  isSynced={syncedGuidelineIds.includes(guideline.id)}
                  onPlayClick={() => handlePlayGuideline(guideline.id)}
                  onSelectToggle={() => handleToggleSelect(guideline.id)}
                />
              ))}
            </div>

          </section>

          {/* RIGHT: Tasks sidecar & statistics (4 Columns) */}
          <aside className="lg:col-span-4 space-y-6">
            
            {/* Google Tasks Authorization & Checklist Integration */}
            <TasksPanel
              user={user}
              accessToken={accessToken}
              selectedGuidelineIds={selectedGuidelineIds}
              guidelines={OFFICE_GUIDELINES}
              onAuthChange={(currentUser, token) => {
                setUser(currentUser);
                setAccessToken(token);
              }}
              syncedIds={syncedGuidelineIds}
              onSyncedIdsChange={(ids) => setSyncedGuidelineIds(ids)}
            />

            {/* Quick Statistics Breakdowns */}
            <div id="stats-summary-card" className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm dark:bg-gray-900 dark:border-gray-800">
              <h3 className="font-bold text-gray-900 dark:text-gray-100 text-[15px] mb-4 flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-emerald-600" />
                শ্রেণীবিভাগ ও পরিসংখ্যান
              </h3>

              <div className="space-y-3.5 text-xs font-semibold text-gray-600 dark:text-gray-300">
                {/* Discipline */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-amber-700 dark:text-amber-400">
                      <Clock className="w-3.5 h-3.5" />
                      শৃঙ্খলা ও সময়ানুবর্তিতা
                    </span>
                    <span className="text-gray-400">
                      {stats.categoriesCount["discipline"] || 0}টি নীতিবাক্য
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-amber-500 rounded-full" style={{ width: `${((stats.categoriesCount["discipline"] || 0) / 30) * 100}%` }} />
                  </div>
                </div>

                {/* Integrity */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-indigo-700 dark:text-indigo-400">
                      <Shield className="w-3.5 h-3.5" />
                      সততা ও পেশাদারিত্ব
                    </span>
                    <span className="text-gray-400">
                      {stats.categoriesCount["integrity"] || 0}টি নীতিবাক্য
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${((stats.categoriesCount["integrity"] || 0) / 30) * 100}%` }} />
                  </div>
                </div>

                {/* Teamwork */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <Users className="w-3.5 h-3.5" />
                      সহযোগিতা ও দলগত কাজ
                    </span>
                    <span className="text-gray-400">
                      {stats.categoriesCount["teamwork"] || 0}টি নীতিবাক্য
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${((stats.categoriesCount["teamwork"] || 0) / 30) * 100}%` }} />
                  </div>
                </div>

                {/* Growth */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-purple-700 dark:text-purple-400">
                      <Sparkles className="w-3.5 h-3.5" />
                      ব্যক্তিগত ও প্রাতিষ্ঠানিক বৃদ্ধি
                    </span>
                    <span className="text-gray-400">
                      {stats.categoriesCount["growth"] || 0}টি নীতিবাক্য
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 rounded-full" style={{ width: `${((stats.categoriesCount["growth"] || 0) / 30) * 100}%` }} />
                  </div>
                </div>

                {/* Operations */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-sky-700 dark:text-sky-400">
                      <Settings className="w-3.5 h-3.5" />
                      কর্মপরিবেশ ও পরিচালনা
                    </span>
                    <span className="text-gray-400">
                      {stats.categoriesCount["operations"] || 0}টি নীতিবাক্য
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-sky-500 rounded-full" style={{ width: `${((stats.categoriesCount["operations"] || 0) / 30) * 100}%` }} />
                  </div>
                </div>
              </div>
            </div>

          </aside>

        </div>

      </main>

      {/* Floating Audio Playback Controller Sticky Panel */}
      <AudioPlayer
        guidelines={OFFICE_GUIDELINES}
        activeGuidelineId={activeGuidelineId}
        isPlaying={isPlaying}
        onGuidelineChange={(id) => setActiveGuidelineId(id)}
        onIsPlayingChange={(playing) => setIsPlaying(playing)}
      />

    </div>
  );
}
