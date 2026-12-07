import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Plus,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { MODULE_1_QUIZ } from '../data/curriculum';

interface ModuleOneBlockchainProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNextModule: () => void;
}

interface ReceiptBlock {
  blockNumber: number;
  entry: string;
  originalEntry: string;
  prevSeal: string;
}

function simpleHash(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16).toUpperCase().padStart(8, '0').slice(0, 6);
}

const INITIAL_BLOCKS: ReceiptBlock[] = [
  {
    blockNumber: 1,
    entry: 'Sam sent £25 worth to Priya',
    originalEntry: 'Sam sent £25 worth to Priya',
    prevSeal: '000000',
  },
  {
    blockNumber: 2,
    entry: 'Priya sent £10 worth to Owen',
    originalEntry: 'Priya sent £10 worth to Owen',
    prevSeal: '',
  },
  {
    blockNumber: 3,
    entry: 'Owen sent £8 worth to Maya',
    originalEntry: 'Owen sent £8 worth to Maya',
    prevSeal: '',
  },
];

function buildInitialBlocks(): ReceiptBlock[] {
  const list: ReceiptBlock[] = [];
  let runningPrev = '000000';
  for (const item of INITIAL_BLOCKS) {
    list.push({ ...item, prevSeal: runningPrev });
    runningPrev = simpleHash(`${item.blockNumber}:${item.originalEntry}:${runningPrev}`);
  }
  return list;
}

export function ModuleOneBlockchain({
  isCompleted,
  onMarkComplete,
  onNextModule,
}: ModuleOneBlockchainProps) {
  const [blocks, setBlocks] = useState<ReceiptBlock[]>(() => buildInitialBlocks());
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [imageError, setImageError] = useState(false);

  const evaluatedBlocks = blocks.map((block, index) => {
    const expectedPrevSeal =
      index === 0
        ? '000000'
        : simpleHash(
            `${blocks[index - 1].blockNumber}:${blocks[index - 1].originalEntry}:${blocks[index - 1].prevSeal}`
          );
    const currentSeal = simpleHash(`${block.blockNumber}:${block.entry}:${block.prevSeal}`);
    const entryTampered = block.entry !== block.originalEntry;
    const prevChainBroken = index > 0 && blocks[index - 1].entry !== blocks[index - 1].originalEntry;
    const isBroken = entryTampered || prevChainBroken || block.prevSeal !== expectedPrevSeal;

    return { ...block, currentSeal, isBroken, entryTampered };
  });

  const anyTampered = evaluatedBlocks.some((b) => b.isBroken);

  const handleTamperBlockOne = () => {
    setBlocks((prev) =>
      prev.map((b, i) => (i === 0 ? { ...b, entry: 'Sam sent £2,500 worth to Sam' } : b))
    );
  };

  const handleAddBlock = () => {
    if (blocks.length >= 4 || anyTampered) return;
    const last = evaluatedBlocks[evaluatedBlocks.length - 1];
    const nextEntry = 'Maya sent £15 worth to Tariq';
    setBlocks((prev) => [
      ...prev,
      {
        blockNumber: prev.length + 1,
        entry: nextEntry,
        originalEntry: nextEntry,
        prevSeal: last.currentSeal,
      },
    ]);
  };

  const handleResetLedger = () => {
    setBlocks(buildInitialBlocks());
  };

  const answeredCount = Object.keys(selectedQuizAnswers).length;
  const correctCount = MODULE_1_QUIZ.filter(
    (q) => selectedQuizAnswers[q.id] === q.correctIndex
  ).length;

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    if (correctCount === MODULE_1_QUIZ.length && !isCompleted) {
      onMarkComplete();
    }
  };

  return (
    <div className="space-y-8">
      {/* Step 1: Three Everyday Ideas + Editorial Ledger Illustration */}
      <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-7 space-y-6">
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12">
          <div className="md:col-span-5 overflow-hidden rounded-xl border border-[#E7E3DC] bg-[#FAF8F5]">
            {!imageError ? (
              <img
                src="/src/assets/images/hero_digital_ledger_1796626340113.jpg"
                alt="Editorial textbook illustration of an open digital ledger book connected to blocks and a padlock"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-48 w-full object-cover md:h-full"
              />
            ) : (
              <div className="flex h-48 flex-col items-center justify-center p-6 text-center md:h-full">
                <BookOpen className="h-10 w-10 text-[#047857]" aria-hidden="true" />
                <p className="mt-2 font-display text-base font-semibold text-[#1C1917]">
                  Shared Digital Receipt Book
                </p>
              </div>
            )}
          </div>

          <div className="md:col-span-7 flex flex-col justify-center space-y-4">
            <h3 className="font-display text-xl font-semibold text-[#1C1917]">
              Three simple ideas to start with
            </h3>

            <div className="space-y-3 text-sm leading-relaxed text-stone-600">
              <p>
                <strong className="font-semibold text-[#047857]">1. Digital money:</strong> Pounds
                in a UK bank app are already digital numbers, not paper notes. Cryptocurrency works
                similarly, except the record is shared publicly rather than locked inside one bank.
              </p>
              <p>
                <strong className="font-semibold text-[#047857]">2. Decentralised:</strong>{' '}
                Thousands of independent computers each keep an identical copy of the record, so no
                single company or person can quietly alter past balances.
              </p>
              <p>
                <strong className="font-semibold text-[#047857]">3. Blockchain:</strong> New
                receipts are bundled onto numbered pages (&ldquo;blocks&rdquo;). Each page carries a
                unique seal linked to the page before it, making old entries tamper-evident.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Step 2: Interactive Shared Receipt Book */}
      <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-7 space-y-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#047857]">Try it yourself</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#1C1917]">
              The shared digital receipt book
            </h3>
            <p className="mt-1 text-sm text-stone-600">
              Click &ldquo;Change Page 1&rdquo; to see how altering an old receipt immediately breaks
              the chain of seals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleTamperBlockOne}
              disabled={anyTampered}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 transition-colors hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              Change Page 1
            </button>
            <button
              type="button"
              onClick={handleAddBlock}
              disabled={blocks.length >= 4 || anyTampered}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#F0ECE4] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add Page
            </button>
            <button
              type="button"
              onClick={handleResetLedger}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E3DC] bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 transition-colors hover:bg-[#FAF8F5] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        <div
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            anyTampered
              ? 'border-rose-200 bg-rose-50 text-rose-950'
              : 'border-emerald-200 bg-[#ECFDF5] text-[#065F46]'
          }`}
        >
          {anyTampered ? (
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" aria-hidden="true" />
          ) : (
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
          )}
          <div>
            <p className="font-semibold">
              {anyTampered
                ? 'Mismatch spotted — other computers reject this edit'
                : 'All pages match across the network'}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed opacity-90">
              {anyTampered
                ? 'Changing Page 1 changed its digital seal. Later pages still expect the original seal, so everyone immediately spots the tampering.'
                : 'Each page locks in the seal from the page before it, keeping the receipt history intact.'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {evaluatedBlocks.map((block, idx) => (
            <div
              key={block.blockNumber}
              className={`rounded-xl border p-4 transition-colors ${
                block.isBroken
                  ? 'border-rose-300 bg-rose-50/70'
                  : 'border-[#E7E3DC] bg-[#FAF8F5]'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#1C1917]">Page {block.blockNumber}</span>
                <span
                  className={`inline-flex items-center gap-1 font-medium ${
                    block.isBroken ? 'text-rose-700' : 'text-[#047857]'
                  }`}
                >
                  {block.isBroken ? (
                    <>
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" /> Broken
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" /> Valid
                    </>
                  )}
                </span>
              </div>

              <label htmlFor={`page-entry-${block.blockNumber}`} className="sr-only">
                Page {block.blockNumber} receipt
              </label>
              <input
                id={`page-entry-${block.blockNumber}`}
                type="text"
                value={block.entry}
                onChange={(e) => {
                  const val = e.target.value;
                  setBlocks((prev) =>
                    prev.map((item, i) => (i === idx ? { ...item, entry: val } : item))
                  );
                }}
                className="mt-3 w-full rounded-lg border border-[#E7E3DC] bg-white px-3 py-2 text-xs text-[#1C1917] focus:border-[#047857] focus:outline-none"
              />

              <div className="mt-3 flex items-center justify-between text-[11px] text-stone-500 font-mono tabular-nums">
                <span>Prev: {block.prevSeal}</span>
                <span className={block.entryTampered ? 'font-semibold text-rose-700' : 'text-[#047857]'}>
                  Seal: {block.currentSeal}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Step 3: 3-Question Quiz */}
      <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#047857]">Quick check</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#1C1917]">
              Check your understanding
            </h3>
          </div>
          <span className="text-xs text-stone-500 tabular-nums">
            {answeredCount} of {MODULE_1_QUIZ.length} answered
          </span>
        </div>

        <div className="mt-6 divide-y divide-[#F0ECE4]">
          {MODULE_1_QUIZ.map((q, qIdx) => {
            const chosen = selectedQuizAnswers[q.id];
            const isCorrect = chosen === q.correctIndex;

            return (
              <fieldset key={q.id} className="py-5 first:pt-0 last:pb-0">
                <legend className="text-sm font-semibold text-[#1C1917]">
                  {qIdx + 1}. {q.question}
                </legend>
                <div className="mt-3 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    let style = 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-800 hover:bg-[#F2EFE8]';
                    if (quizSubmitted) {
                      if (optIdx === q.correctIndex) {
                        style = 'border-emerald-300 bg-[#ECFDF5] text-[#065F46]';
                      } else if (selected && optIdx !== q.correctIndex) {
                        style = 'border-rose-300 bg-rose-50 text-rose-950';
                      }
                    } else if (selected) {
                      style = 'border-[#047857] bg-[#ECFDF5] text-[#1C1917]';
                    }

                    return (
                      <label
                        key={opt}
                        className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 text-sm transition-colors ${style}`}
                      >
                        <input
                          type="radio"
                          name={q.id}
                          checked={selected}
                          onChange={() => {
                            setSelectedQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            if (quizSubmitted) setQuizSubmitted(false);
                          }}
                          className="mt-0.5 h-4 w-4 accent-[#047857]"
                        />
                        <span>{opt}</span>
                      </label>
                    );
                  })}
                </div>

                {quizSubmitted && chosen !== undefined && (
                  <p
                    className={`mt-3 flex items-start gap-2 text-xs leading-relaxed ${
                      isCorrect ? 'text-[#065F46]' : 'text-amber-900'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                    )}
                    <span>
                      <strong className="font-semibold">
                        {isCorrect ? 'Spot on. ' : 'Not quite. '}
                      </strong>
                      {q.explanation}
                    </span>
                  </p>
                )}
              </fieldset>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F0ECE4] pt-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleSubmitQuiz}
              disabled={answeredCount < MODULE_1_QUIZ.length}
              className="rounded-lg bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              Check Answers
            </button>
            {quizSubmitted && (
              <span className="text-sm font-medium text-stone-700 tabular-nums">
                Score: {correctCount} / {MODULE_1_QUIZ.length}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onMarkComplete}
              className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'border-emerald-300 bg-[#ECFDF5] text-[#065F46]'
                  : 'border-[#E7E3DC] bg-white text-stone-800 hover:bg-[#FAF8F5]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              {isCompleted ? 'Completed' : 'Mark Complete'}
            </button>
            <button
              type="button"
              onClick={onNextModule}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#1C1917] transition-colors hover:bg-[#F0ECE4] whitespace-nowrap shrink-0"
            >
              Next: Wallets &amp; Keys
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
