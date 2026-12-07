import { useState } from 'react';
import {
  AlertTriangle,
  Bot,
  Bug,
  CheckCircle2,
  ExternalLink,
  FlipHorizontal2,
  Globe,
  Landmark,
  Lock,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import {
  MODULE_6_QUIZ,
  MYTH_REALITY_CARDS,
  SCAM_SCENARIOS,
  UK_SAFETY_RESOURCES,
} from '../data/curriculum';
import { ModuleQuickCheck } from './ModuleQuickCheck';

interface ModuleFiveSafetyProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  activeSection?: SafetySection;
  onSelectSection?: (section: SafetySection) => void;
  showLeftTopics?: boolean;
}

export type SafetySection = 'risks' | 'ai-myths' | 'scam-game' | 'uk-help';

export const SAFETY_ITEMS: Array<{
  id: SafetySection;
  title: string;
  subtitle: string;
}> = [
  {
    id: 'risks',
    title: '1. Everyday Risks',
    subtitle: 'No FSCS, irreversible transfers & app bugs',
  },
  {
    id: 'ai-myths',
    title: '2. AI Threats & Myths',
    subtitle: 'Deepfakes, bots & fact-checker cards',
  },
  {
    id: 'scam-game',
    title: '3. Spot the AI Scam',
    subtitle: '3-scenario interactive practice',
  },
  {
    id: 'uk-help',
    title: '4. UK Help & Reporting',
    subtitle: 'FCA ScamSmart, Action Fraud & NCSC',
  },
];

export function ModuleFiveSafety({
  isCompleted,
  onMarkComplete,
  activeSection: controlledSection,
  onSelectSection,
  showLeftTopics = false,
}: ModuleFiveSafetyProps) {
  const [internalSection, setInternalSection] = useState<SafetySection>('risks');
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [activeScenarioIdx, setActiveScenarioIdx] = useState(0);
  const [foundFlagsByScenario, setFoundFlagsByScenario] = useState<Record<string, string[]>>({});

  const activeSection = controlledSection ?? internalSection;
  const setActiveSection = (section: SafetySection) => {
    if (onSelectSection) {
      onSelectSection(section);
    } else {
      setInternalSection(section);
    }
  };

  const toggleCard = (id: string) => {
    setFlippedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeScenario = SCAM_SCENARIOS[activeScenarioIdx] ?? SCAM_SCENARIOS[0];
  const foundFlags = foundFlagsByScenario[activeScenario.id] ?? [];

  const handleFlagClick = (flagId: string) => {
    setFoundFlagsByScenario((prev) => {
      const existing = prev[activeScenario.id] ?? [];
      if (existing.includes(flagId)) return prev;
      return {
        ...prev,
        [activeScenario.id]: [...existing, flagId],
      };
    });
  };

  const handleRevealAllFlags = () => {
    setFoundFlagsByScenario((prev) => ({
      ...prev,
      [activeScenario.id]: activeScenario.redFlags.map((f) => f.id),
    }));
  };

  const detailContent = (
    <div className="space-y-6">
        {activeSection === 'risks' && (
          <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 space-y-6 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
            <div>
              <p className="text-xs font-semibold text-[#047857]">Current Real-World Worries</p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
                Three things to know before getting involved
              </h2>
            </div>

            <div className="divide-y divide-[#F0ECE4]">
              <div className="py-5 first:pt-0">
                <div className="flex items-center gap-2 text-base font-semibold text-[#1C1917]">
                  <Landmark className="h-4 w-4 text-rose-700" aria-hidden="true" />
                  <span>No bank reversals and no FSCS protection</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Unlike a UK bank transfer, blockchain transactions cannot be undone once sent.
                  Cryptoassets are also{' '}
                  <strong className="font-semibold text-[#1C1917]">
                    not covered by the Financial Services Compensation Scheme (FSCS)
                  </strong>{' '}
                  if a platform goes bust or funds are stolen.
                </p>
              </div>

              <div className="py-5">
                <div className="flex items-center gap-2 text-base font-semibold text-[#1C1917]">
                  <Bug className="h-4 w-4 text-amber-700" aria-hidden="true" />
                  <span>Hacks &amp; smart contract bugs</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Apps and &ldquo;bridges&rdquo; connecting blockchains are written by humans.
                  Cybercriminals look for mistakes in that code to drain funds, even when the main
                  blockchain network itself is working properly.
                </p>
              </div>

              <div className="py-5 last:pb-0">
                <div className="flex items-center gap-2 text-base font-semibold text-[#1C1917]">
                  <Globe className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                  <span>Energy debates &amp; changing UK rules</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">
                  Some older networks use substantial electricity, while newer designs use far less.
                  Meanwhile, the UK&apos;s Financial Conduct Authority (FCA) restricts misleading
                  promotions and requires clear risk warnings for British consumers.
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t border-[#F0ECE4] pt-5">
              <button
                type="button"
                onClick={() => setActiveSection('ai-myths')}
                className="rounded-lg bg-[#047857] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065F46]"
              >
                Next: AI Threats &amp; Myths →
              </button>
            </div>
          </section>
        )}

        {activeSection === 'ai-myths' && (
          <section className="space-y-6">
            <div className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 space-y-5 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
              <div>
                <p className="text-xs font-semibold text-[#047857]">Present &amp; Future</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
                  AI &amp; cybersecurity worries
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-rose-800">
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                    Happening today
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold text-[#1C1917]">
                    Deepfakes &amp; AI phishing
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                    Criminals clone celebrity voices and write convincing emails with zero spelling
                    errors to trick people into handing over their recovery words.
                  </p>
                </div>

                <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800">
                    <Bot className="h-3.5 w-3.5" aria-hidden="true" />
                    Growing risk
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold text-[#1C1917]">
                    Automated AI bots
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                    Bots can flood social media with fake enthusiasm or push rapid trades to distort
                    prices and lure beginners in.
                  </p>
                </div>

                <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
                    <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                    Future concern
                  </p>
                  <h3 className="mt-1.5 text-sm font-semibold text-[#1C1917]">
                    Autonomous AI hacking
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                    Researchers worry future AI tools could scan public app code for hidden flaws
                    faster than human developers can fix them.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
              <div>
                <h3 className="font-display text-xl font-semibold text-[#1C1917]">
                  Myth vs. Reality Fact-Checker
                </h3>
                <p className="mt-0.5 text-xs text-stone-500">
                  Click any card to flip between the common fear and the facts.
                </p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {MYTH_REALITY_CARDS.map((card) => {
                  const isFlipped = Boolean(flippedCards[card.id]);
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => toggleCard(card.id)}
                      aria-pressed={isFlipped}
                      className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors ${
                        isFlipped
                          ? 'border-[#047857] bg-[#ECFDF5]'
                          : 'border-[#E7E3DC] bg-[#FAF8F5] hover:border-stone-300'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                          <span className={isFlipped ? 'text-[#047857]' : 'text-stone-500'}>
                            {isFlipped ? `Reality · ${card.realityLabel}` : 'Common Fear'}
                          </span>
                          <span className="inline-flex items-center gap-1 text-stone-500 whitespace-nowrap shrink-0">
                            <FlipHorizontal2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {isFlipped ? 'Question' : 'Check fact'}
                          </span>
                        </div>

                        {!isFlipped ? (
                          <p className="mt-3 text-sm font-semibold leading-snug text-[#1C1917]">
                            &ldquo;{card.myth}&rdquo;
                          </p>
                        ) : (
                          <div className="mt-3 space-y-2">
                            <p className="text-sm leading-relaxed text-[#1C1917]">{card.reality}</p>
                            <p className="border-t border-emerald-200/80 pt-2 text-xs leading-relaxed text-stone-600">
                              {card.takeaway}
                            </p>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex justify-end border-t border-[#F0ECE4] pt-5">
                <button
                  type="button"
                  onClick={() => setActiveSection('scam-game')}
                  className="rounded-lg bg-[#047857] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065F46]"
                >
                  Next: Spot the AI Scam →
                </button>
              </div>
            </div>
          </section>
        )}

        {activeSection === 'scam-game' && (
          <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 space-y-6 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#047857]">Interactive Practice</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
                  Spot the AI Scam
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  Click the underlined suspicious clues inside each example to see how scammers
                  operate.
                </p>
              </div>

              <div className="flex items-center gap-1 rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] p-1">
                {SCAM_SCENARIOS.map((sc, idx) => {
                  const count = (foundFlagsByScenario[sc.id] ?? []).length;
                  const active = idx === activeScenarioIdx;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => setActiveScenarioIdx(idx)}
                      className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#047857] text-white'
                          : 'text-stone-700 hover:bg-white hover:text-[#1C1917]'
                      }`}
                    >
                      Case {idx + 1} ({count}/{sc.redFlags.length})
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-5">
              <div className="flex items-baseline justify-between gap-2 border-b border-[#E7E3DC] pb-3">
                <div>
                  <p className="text-xs text-stone-500">{activeScenario.channel}</p>
                  <h3 className="text-base font-semibold text-[#1C1917]">{activeScenario.title}</h3>
                </div>
                <span className="text-xs font-semibold text-[#047857] tabular-nums">
                  {foundFlags.length}/{activeScenario.redFlags.length} spotted
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-[#E7E3DC] bg-white p-5">
                <p className="font-mono text-xs text-stone-500">{activeScenario.senderOrContext}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-800">
                  {activeScenario.bodySegments.map((seg, i) => {
                    if (!seg.flagId) return <span key={i}>{seg.text}</span>;
                    const spotted = foundFlags.includes(seg.flagId);
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleFlagClick(seg.flagId!)}
                        className={`inline rounded px-1 py-0.5 text-left font-medium underline decoration-2 underline-offset-4 transition-colors ${
                          spotted
                            ? 'bg-rose-100 text-rose-950 decoration-rose-600'
                            : 'bg-amber-50 text-[#1C1917] decoration-amber-500 hover:bg-amber-100'
                        }`}
                      >
                        {seg.text}
                      </button>
                    );
                  })}
                </p>
              </div>

              {foundFlags.length < activeScenario.redFlags.length && (
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={handleRevealAllFlags}
                    className="text-xs font-semibold text-[#047857] hover:underline underline-offset-4"
                  >
                    Reveal remaining clues
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-3">
              {activeScenario.redFlags.map((flag, idx) => {
                const spotted = foundFlags.includes(flag.id);
                return (
                  <div
                    key={flag.id}
                    className={`rounded-xl border p-4 ${
                      spotted ? 'border-rose-200 bg-rose-50/70' : 'border-[#E7E3DC] bg-[#FAF8F5]'
                    }`}
                  >
                    {spotted ? (
                      <>
                        <p className="flex items-center gap-1.5 text-xs font-semibold text-rose-900">
                          <ShieldAlert className="h-4 w-4 text-rose-700" aria-hidden="true" />
                          Clue {idx + 1}: {flag.label}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-stone-700">
                          {flag.explanation}
                        </p>
                      </>
                    ) : (
                      <p className="text-xs text-stone-500">
                        Clue {idx + 1} — Click a highlighted phrase in the message above to inspect
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-end border-t border-[#F0ECE4] pt-5">
              <button
                type="button"
                onClick={() => setActiveSection('uk-help')}
                className="rounded-lg bg-[#047857] px-4 py-2 text-xs font-semibold text-white hover:bg-[#065F46]"
              >
                Next: UK Help &amp; Reporting →
              </button>
            </div>
          </section>
        )}

        {activeSection === 'uk-help' && (
          <section
            id="uk-safety-hub"
            className="rounded-2xl border border-emerald-200 bg-[#ECFDF5] p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start gap-3">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#047857]" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-[#047857]">Official UK Resources</p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
                  UK Safety &amp; Consumer Protection Directory
                </h2>
                <p className="mt-1 text-sm text-stone-700">
                  Official British websites for checking firms and reporting suspected fraud.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {UK_SAFETY_RESOURCES.map((resource) => (
                <article
                  key={resource.name}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-200/80 bg-white p-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <p className="text-xs font-medium text-[#047857]">{resource.organisation}</p>
                    <h3 className="mt-1 text-base font-semibold text-[#1C1917]">{resource.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                      {resource.purpose}
                    </p>
                  </div>
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-4 py-2 text-xs font-semibold text-[#047857] transition-colors hover:bg-[#ECFDF5] whitespace-nowrap shrink-0"
                  >
                    {resource.linkLabel}
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-emerald-200/80 pt-5">
              <p className="text-xs text-stone-700">
                Finished all six modules? Mark this final module complete to save your learning
                progress.
              </p>
              <button
                type="button"
                onClick={onMarkComplete}
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isCompleted
                    ? 'border border-emerald-300 bg-white text-[#065F46]'
                    : 'bg-[#047857] text-white hover:bg-[#065F46]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                {isCompleted ? 'Module 6 Completed' : 'Complete Module 6'}
              </button>
            </div>
          </section>
        )}

        <ModuleQuickCheck
          questions={MODULE_6_QUIZ}
          isCompleted={isCompleted}
          onMarkComplete={onMarkComplete}
        />
    </div>
  );

  if (!showLeftTopics) {
    return detailContent;
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
      <aside
        aria-label="UK Safety Hub topics"
        className="lg:col-span-4 rounded-2xl border border-[#E7E3DC] bg-white p-5 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
      >
        <p className="text-xs font-semibold text-[#047857]">Safety Topics</p>
        <p className="mt-1 text-xs text-stone-500">
          Choose a topic on the left to read clear guidance on the right.
        </p>

        <div className="mt-4 space-y-2" role="tablist" aria-label="Safety lesson topics">
          {SAFETY_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveSection(item.id)}
                className={`flex w-full flex-col rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857] ${
                  active
                    ? 'border-[#047857] bg-[#ECFDF5] text-[#1C1917]'
                    : 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-800 hover:bg-[#F2EFE8]'
                }`}
              >
                <span
                  className={`text-sm font-semibold ${
                    active ? 'text-[#047857]' : 'text-[#1C1917]'
                  }`}
                >
                  {item.title}
                </span>
                <span className="mt-0.5 text-xs text-stone-500">{item.subtitle}</span>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="lg:col-span-8">{detailContent}</div>
    </div>
  );
}
