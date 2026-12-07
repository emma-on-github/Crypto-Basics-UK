import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { QuizQuestion } from '../data/curriculum';

interface ModuleQuickCheckProps {
  questions: QuizQuestion[];
  isCompleted: boolean;
  onMarkComplete: () => void;
  title?: string;
}

export function ModuleQuickCheck({
  questions,
  isCompleted,
  onMarkComplete,
  title = 'Check your understanding',
}: ModuleQuickCheckProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = questions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length;

  const handleSubmit = () => {
    setSubmitted(true);
    if (correctCount === questions.length && !isCompleted) {
      onMarkComplete();
    }
  };

  return (
    <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-7 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-xs font-semibold text-[#047857]">Quick check</p>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#1C1917]">{title}</h3>
        </div>
        <span className="text-xs text-stone-500 tabular-nums">
          {answeredCount} of {questions.length} answered
        </span>
      </div>

      <div className="mt-6 divide-y divide-[#F0ECE4]">
        {questions.map((q, qIdx) => {
          const chosen = selectedAnswers[q.id];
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
                  if (submitted) {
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
                          setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          if (submitted) setSubmitted(false);
                        }}
                        className="mt-0.5 h-4 w-4 accent-[#047857]"
                      />
                      <span>{opt}</span>
                    </label>
                  );
                })}
              </div>

              {submitted && chosen !== undefined && (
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

      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#F0ECE4] pt-5">
        <button
          type="button"
          onClick={handleSubmit}
          disabled={answeredCount < questions.length}
          className="rounded-lg bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0"
        >
          Check Answers
        </button>
        {submitted && (
          <span className="text-sm font-medium text-stone-700 tabular-nums">
            Score: {correctCount} / {questions.length}
          </span>
        )}
      </div>
    </section>
  );
}
