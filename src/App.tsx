import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Coins,
  Cpu,
  Layers,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  CRYPTO_CATEGORIES,
  MODULES,
  type CryptoCategoryId,
} from './data/curriculum';
import { GlossaryDrawer } from './components/GlossaryDrawer';
import { KnowledgeCheckView } from './components/KnowledgeCheckView';
import { ModuleOneBlockchain } from './components/ModuleOneBlockchain';
import { ModuleTwoWallets } from './components/ModuleTwoWallets';
import {
  ModuleThreeExplorer,
  type ModuleThreeView,
} from './components/ModuleThreeExplorer';
import { ModuleFourTransfersHmrc } from './components/ModuleFourTransfersHmrc';
import { ModuleFourSandbox } from './components/ModuleFourSandbox';
import {
  ModuleFiveSafety,
  SAFETY_ITEMS,
  type SafetySection,
} from './components/ModuleFiveSafety';

const STORAGE_KEY = 'cryptolearn_uk_completed_modules_v2';
const EXAM_SCORE_KEY = 'cryptolearn_uk_best_exam_score_v1';

type ActiveTab = 'home' | 'lessons' | 'exam';

function getCategoryIcon(id: CryptoCategoryId) {
  switch (id) {
    case 'digital-currencies':
      return Coins;
    case 'smart-contracts':
      return Cpu;
    case 'stablecoins':
      return Scale;
    case 'utility-infrastructure':
      return Layers;
    case 'community-meme':
      return Users;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [activeModuleId, setActiveModuleId] = useState<number>(1);
  const [activeCategoryId, setActiveCategoryId] =
    useState<CryptoCategoryId>('digital-currencies');
  const [moduleThreeView, setModuleThreeView] = useState<ModuleThreeView>('category');
  const [activeSafetySection, setActiveSafetySection] = useState<SafetySection>('risks');
  const [completedModules, setCompletedModules] = useState<number[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.filter((n): n is number => typeof n === 'number' && n >= 1 && n <= 6)
        : [];
    } catch {
      return [];
    }
  });

  const [glossaryOpen, setGlossaryOpen] = useState(false);
  const [sandboxCoinId, setSandboxCoinId] = useState<string>('bitcoin');
  const [bestExamScore, setBestExamScore] = useState<number | null>(() => {
    try {
      const saved = window.localStorage.getItem(EXAM_SCORE_KEY);
      if (!saved) return null;
      const num = Number(saved);
      return Number.isInteger(num) && num >= 0 && num <= 5 ? num : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(completedModules));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedModules]);

  const handleRecordExamScore = (score: number) => {
    setBestExamScore((prev) => {
      const next = prev === null ? score : Math.max(prev, score);
      try {
        window.localStorage.setItem(EXAM_SCORE_KEY, String(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  };

  const toggleModuleComplete = (moduleId: number) => {
    setCompletedModules((prev) =>
      prev.includes(moduleId) ? prev.filter((id) => id !== moduleId) : [...prev, moduleId]
    );
  };

  const markModuleComplete = (moduleId: number) => {
    setCompletedModules((prev) => (prev.includes(moduleId) ? prev : [...prev, moduleId]));
  };

  const openLessonsModule = (moduleId: number) => {
    setActiveModuleId(moduleId);
    setActiveTab('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openSandboxInModule3 = () => {
    setActiveModuleId(3);
    setModuleThreeView('sandbox');
    setActiveTab('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeModule = MODULES.find((m) => m.id === activeModuleId) ?? MODULES[0];
  const completedCount = completedModules.length;
  const progressPct = Math.round((completedCount / MODULES.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1C1917]">
      {/* Clean Top Navigation Bar: Brand + Home, Guided Lessons, Jargon Buster */}
      <header className="print:hidden sticky top-0 z-40 border-b border-[#E7E3DC] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => switchTab('home')}
            className="font-display text-2xl font-bold tracking-tight text-[#1C1917] sm:text-[1.7rem] whitespace-nowrap shrink-0"
          >
            Crypto Basics UK
          </button>

          <nav
            aria-label="Primary navigation"
            className="flex items-center gap-6 text-base font-medium text-stone-600 sm:text-[1.05rem]"
          >
            <button
              type="button"
              onClick={() => switchTab('home')}
              className={`pb-0.5 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'home' && !glossaryOpen
                  ? 'border-b-2 border-[#047857] font-semibold text-[#047857]'
                  : 'hover:text-[#1C1917]'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => switchTab('lessons')}
              className={`pb-0.5 transition-colors whitespace-nowrap shrink-0 ${
                activeTab === 'lessons' && !glossaryOpen
                  ? 'border-b-2 border-[#047857] font-semibold text-[#047857]'
                  : 'hover:text-[#1C1917]'
              }`}
            >
              Guided Lessons
            </button>

            <button
              type="button"
              onClick={() => setGlossaryOpen(true)}
              className={`pb-0.5 transition-colors whitespace-nowrap shrink-0 ${
                glossaryOpen
                  ? 'border-b-2 border-[#047857] font-semibold text-[#047857]'
                  : 'hover:text-[#1C1917]'
              }`}
            >
              Jargon Buster
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-stone-600">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                Free Non-Commercial UK Guide · Pounds Sterling (£)
              </span>
              <span className="font-mono tabular-nums text-stone-500">
                {completedCount} of {MODULES.length} modules completed
              </span>
            </div>

            {/* Warm Editorial Welcome Card */}
            <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
              <p className="text-xs font-semibold tracking-wide text-[#047857]">
                Self-Paced UK Cryptocurrency Learning
              </p>
              <h1 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl">
                Choose Your Crypto Learning Module
              </h1>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-stone-600 sm:text-base">
                Pick a topic below to learn how cryptocurrency works using everyday comparisons, UK
                HMRC basics, real GBP (£) charts, and online safety exercises. Strictly
                educational—never financial advice.
              </p>
            </section>

            {/* Balanced 3x2 Module Overview Grid */}
            <section
              aria-label="Learning modules"
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {MODULES.map((mod) => {
                const isDone = completedModules.includes(mod.id);
                return (
                  <article
                    key={mod.id}
                    className="flex flex-col justify-between rounded-2xl border border-[#E7E3DC] bg-white p-6 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
                  >
                    <div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#047857]">Module {mod.id}</span>
                        <span className="text-stone-500">{mod.readTime} read</span>
                      </div>

                      <h2 className="mt-2 font-display text-xl font-semibold leading-snug text-[#1C1917]">
                        {mod.title}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-stone-600">
                        {mod.subtitle}
                      </p>

                      <div className="my-4 border-t border-[#F0ECE4]" />

                      <ol className="space-y-2.5">
                        {mod.topics.map((topic, idx) => (
                          <li key={topic} className="flex items-center gap-2.5 text-xs text-stone-700">
                            <span
                              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-medium tabular-nums ${
                                isDone
                                  ? 'border-emerald-200 bg-emerald-50 text-[#047857]'
                                  : 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-500'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div className="mt-6 border-t border-[#F0ECE4] pt-4">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-stone-500">Progress</span>
                        <span className="font-mono font-medium text-stone-700 tabular-nums">
                          {isDone ? '1/1 (100%)' : '0/1 (0%)'}
                        </span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F0ECE4]">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${
                            isDone ? 'w-full bg-[#047857]' : 'w-0 bg-[#047857]'
                          }`}
                        />
                      </div>

                      <button
                        type="button"
                        onClick={() => openLessonsModule(mod.id)}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#047857] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#065F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
                      >
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{isDone ? `Review Module ${mod.id}` : `Start Module ${mod.id}`}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </section>

            {/* Informal Education Knowledge Check & Certificate Card */}
            <section className="rounded-2xl border border-emerald-200 bg-[#ECFDF5] p-6 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                <div className="space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                    Informal Education Check · 5 Questions (Pass Mark: 4/5)
                  </p>
                  <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                    Ready for Your Informal Certificate?
                  </h2>
                  <p className="max-w-3xl text-xs leading-relaxed text-stone-700 sm:text-sm">
                    Check what you have learned across all six modules with 5 quick questions.
                    Achieving 4/5 or more unlocks a downloadable completion certificate for{' '}
                    <strong className="font-semibold text-[#1C1917]">informal education only</strong>{' '}
                    (not an FCA-recognised or formal financial qualification).
                  </p>
                </div>

                <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
                  {bestExamScore !== null && (
                    <span className="font-mono text-xs font-medium text-[#065F46] tabular-nums">
                      Best score: {bestExamScore}/5{bestExamScore >= 4 ? ' · Passed' : ''}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => switchTab('exam')}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#047857] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap shrink-0"
                  >
                    <Award className="h-4 w-4" aria-hidden="true" />
                    {bestExamScore !== null && bestExamScore >= 4
                      ? 'Retake Check or View Certificate'
                      : 'Take the 5-Question Check'}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>

            {/* Bottom Quick-Access Pair */}
            <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:flex-row sm:items-center shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                    Explore Historical GBP (£) Charts
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    Inspect real 12-month price movements in pounds sterling across 20 coins inside
                    Module 3 with zero trading pressure.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={openSandboxInModule3}
                  className="inline-flex items-center gap-2 self-start sm:self-center rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#F0ECE4] whitespace-nowrap shrink-0"
                >
                  <BarChart3 className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                  Open Price Sandbox
                </button>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:flex-row sm:items-center shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#1C1917]">
                    Crypto Jargon Buster
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-stone-600">
                    Look up everyday explanations for Blockchain, Private Key, Market Cap, Deepfake,
                    and FSCS anytime.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setGlossaryOpen(true)}
                  className="inline-flex items-center gap-2 self-start sm:self-center rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#F0ECE4] whitespace-nowrap shrink-0"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                  Open Jargon Buster
                </button>
              </div>
            </section>
          </div>
        )}

        {/* Guided Lessons Tab: Modules + Nested Sub-Topics in Left Sidebar, Full-Width Content on Right */}
        {activeTab === 'lessons' && (
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <div className="mb-5">
              <button
                type="button"
                onClick={() => switchTab('home')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] hover:underline underline-offset-4"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to overview
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
              {/* Left-Hand Sidebar: Modules 1-6 + Nested Module 3 Categories/Sandbox + Nested Module 6 Safety Topics */}
              <aside
                aria-label="Guided Lessons navigation"
                className="lg:col-span-4 lg:sticky lg:top-20 rounded-2xl border border-[#E7E3DC] bg-white p-5 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#047857]">Guided Lessons</span>
                  <span className="font-mono text-stone-500 tabular-nums">
                    {completedCount}/{MODULES.length} done ({progressPct}%)
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F0ECE4]">
                  <div
                    className="h-full rounded-full bg-[#047857] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>

                <nav className="mt-5 space-y-2" aria-label="Module list">
                  {MODULES.map((mod) => {
                    const isActive = mod.id === activeModuleId;
                    const isDone = completedModules.includes(mod.id);
                    return (
                      <div key={mod.id} className="space-y-2">
                        <button
                          type="button"
                          onClick={() => openLessonsModule(mod.id)}
                          className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                            isActive
                              ? 'border-[#047857] bg-[#ECFDF5] text-[#1C1917]'
                              : 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-700 hover:bg-[#F2EFE8]'
                          }`}
                        >
                          <div className="min-w-0">
                            <p
                              className={`text-xs font-semibold ${
                                isActive ? 'text-[#047857]' : 'text-stone-500'
                              }`}
                            >
                              Module {mod.id} · {mod.readTime}
                            </p>
                            <p className="mt-0.5 text-sm font-semibold leading-snug text-[#1C1917]">
                              {mod.title}
                            </p>
                          </div>
                          {isDone && (
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                              aria-label="Completed"
                            />
                          )}
                        </button>

                        {/* Categories by Purpose & GBP Price Sandbox inside Module 3 on the left-hand side */}
                        {mod.id === 3 && isActive && (
                          <div className="pl-2 pt-1 space-y-1.5">
                            <p className="px-2 text-[11px] font-semibold text-[#047857]">
                              Categories by Purpose
                            </p>
                            {CRYPTO_CATEGORIES.map((category) => {
                              const Icon = getCategoryIcon(category.id);
                              const catActive =
                                moduleThreeView === 'category' && category.id === activeCategoryId;
                              return (
                                <button
                                  key={category.id}
                                  type="button"
                                  onClick={() => {
                                    setActiveCategoryId(category.id);
                                    setModuleThreeView('category');
                                  }}
                                  className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                                    catActive
                                      ? 'border-[#047857] bg-[#047857] text-white'
                                      : 'border-[#E7E3DC] bg-white text-stone-700 hover:bg-[#FAF8F5]'
                                  }`}
                                >
                                  <Icon
                                    className={`h-3.5 w-3.5 shrink-0 ${
                                      catActive ? 'text-white' : 'text-stone-500'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{category.title}</span>
                                </button>
                              );
                            })}

                            <p className="px-2 pt-1.5 text-[11px] font-semibold text-[#047857]">
                              Interactive Chart Tool
                            </p>
                            <button
                              type="button"
                              onClick={() => setModuleThreeView('sandbox')}
                              className={`flex w-full items-center gap-2 rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                                moduleThreeView === 'sandbox'
                                  ? 'border-[#047857] bg-[#047857] text-white'
                                  : 'border-[#E7E3DC] bg-white text-stone-700 hover:bg-[#FAF8F5]'
                              }`}
                            >
                              <BarChart3
                                className={`h-3.5 w-3.5 shrink-0 ${
                                  moduleThreeView === 'sandbox' ? 'text-white' : 'text-stone-500'
                                }`}
                                aria-hidden="true"
                              />
                              <span className="truncate">Price Sandbox (GBP)</span>
                            </button>
                          </div>
                        )}

                        {/* Safety Topics inside Module 6 on the left-hand side */}
                        {mod.id === 6 && isActive && (
                          <div className="pl-2 pt-1 space-y-1.5">
                            <p className="px-2 text-[11px] font-semibold text-[#047857]">
                              Safety Topics
                            </p>
                            {SAFETY_ITEMS.map((item) => {
                              const topicActive = activeSafetySection === item.id;
                              return (
                                <button
                                  key={item.id}
                                  type="button"
                                  onClick={() => setActiveSafetySection(item.id)}
                                  className={`flex w-full flex-col rounded-lg border px-3 py-2 text-left transition-colors ${
                                    topicActive
                                      ? 'border-[#047857] bg-[#047857] text-white'
                                      : 'border-[#E7E3DC] bg-white text-stone-700 hover:bg-[#FAF8F5]'
                                  }`}
                                >
                                  <span className="text-xs font-semibold leading-snug">
                                    {item.title}
                                  </span>
                                  <span
                                    className={`mt-0.5 text-[11px] leading-snug ${
                                      topicActive ? 'text-emerald-100' : 'text-stone-500'
                                    }`}
                                  >
                                    {item.subtitle}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </aside>

              {/* Right-Hand Active Lesson Content (Full 8-col width) */}
              <div className="lg:col-span-8 space-y-6">
                <div className="flex flex-col gap-4 rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:flex-row sm:items-center sm:justify-between shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-semibold text-[#047857]">
                        Module {activeModule.id} of {MODULES.length}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeModule.readTime} read</span>
                      {completedModules.includes(activeModule.id) && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#047857]">Completed</span>
                        </>
                      )}
                    </div>
                    <h1 className="mt-1 font-display text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                      {activeModule.title}
                    </h1>
                    <p className="mt-1.5 text-sm text-stone-600">{activeModule.subtitle}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleModuleComplete(activeModule.id)}
                    className={`inline-flex items-center gap-2 self-start sm:self-center rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      completedModules.includes(activeModule.id)
                        ? 'border-emerald-300 bg-[#ECFDF5] text-[#065F46]'
                        : 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-700 hover:bg-[#F0ECE4]'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    {completedModules.includes(activeModule.id) ? 'Completed' : 'Mark Complete'}
                  </button>
                </div>

                {activeModuleId === 1 && (
                  <ModuleOneBlockchain
                    isCompleted={completedModules.includes(1)}
                    onMarkComplete={() => markModuleComplete(1)}
                    onNextModule={() => openLessonsModule(2)}
                  />
                )}
                {activeModuleId === 2 && (
                  <ModuleTwoWallets
                    isCompleted={completedModules.includes(2)}
                    onMarkComplete={() => markModuleComplete(2)}
                    onNextModule={() => openLessonsModule(3)}
                  />
                )}
                {activeModuleId === 3 && (
                  <ModuleThreeExplorer
                    isCompleted={completedModules.includes(3)}
                    onMarkComplete={() => markModuleComplete(3)}
                    onNextModule={() => openLessonsModule(4)}
                    selectedCoinId={sandboxCoinId}
                    onSelectCoinId={setSandboxCoinId}
                    activeCategoryId={activeCategoryId}
                    onSelectCategoryId={setActiveCategoryId}
                    activeView={moduleThreeView}
                    onSelectView={setModuleThreeView}
                    showLeftCategories={false}
                  />
                )}
                {activeModuleId === 4 && (
                  <ModuleFourTransfersHmrc
                    isCompleted={completedModules.includes(4)}
                    onMarkComplete={() => markModuleComplete(4)}
                    onNextModule={() => openLessonsModule(5)}
                  />
                )}
                {activeModuleId === 5 && (
                  <ModuleFourSandbox
                    isCompleted={completedModules.includes(5)}
                    onMarkComplete={() => markModuleComplete(5)}
                    onNextModule={() => openLessonsModule(6)}
                    onOpenSandboxInModule3={openSandboxInModule3}
                  />
                )}
                {activeModuleId === 6 && (
                  <ModuleFiveSafety
                    isCompleted={completedModules.includes(6)}
                    onMarkComplete={() => markModuleComplete(6)}
                    activeSection={activeSafetySection}
                    onSelectSection={setActiveSafetySection}
                    showLeftTopics={false}
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {/* Informal Knowledge Check & Downloadable Certificate View */}
        {activeTab === 'exam' && (
          <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-5">
            <div className="print:hidden">
              <button
                type="button"
                onClick={() => switchTab('home')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] hover:underline underline-offset-4"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to overview
              </button>
            </div>

            <KnowledgeCheckView
              bestScore={bestExamScore}
              onRecordScore={handleRecordExamScore}
            />
          </div>
        )}
      </main>

      {/* Editorial Footer with UK Risk Warning & CoinGecko Link */}
      <footer className="print:hidden mt-12 border-t border-[#E7E3DC] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-4">
          <div className="flex items-start gap-2.5 text-xs leading-relaxed text-stone-600">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
            <p>
              <strong className="font-semibold text-[#1C1917]">
                Educational Notice &amp; UK Risk Warning:
              </strong>{' '}
              Crypto Basics UK is a free, non-commercial learning resource and does not provide
              financial advice. In the UK, cryptoassets remain largely unregulated, can rise and
              fall sharply in value, and are not protected by the Financial Services Compensation
              Scheme (FSCS). Progress is saved only in your browser.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F0ECE4] pt-4 text-xs text-stone-500">
            <span>Crypto Basics UK · Created by Emma Hicks</span>
            <a
              href="https://www.coingecko.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#047857] hover:text-[#065F46] hover:underline underline-offset-4"
            >
              Data provided by CoinGecko
            </a>
          </div>
        </div>
      </footer>

      <GlossaryDrawer isOpen={glossaryOpen} onClose={() => setGlossaryOpen(false)} />
    </div>
  );
}
