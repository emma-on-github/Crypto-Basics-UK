import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  Printer,
  RotateCcw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { FINAL_EXAM_QUESTIONS } from '../data/curriculum';

interface KnowledgeCheckViewProps {
  bestScore: number | null;
  onRecordScore: (score: number) => void;
}

function getTodayUkDate(): string {
  const now = new Date();
  const dd = String(now.getDate()).padStart(2, '0');
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const yyyy = now.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    const width = ctx.measureText(testLine).width;
    if (width > maxWidth && line) {
      ctx.fillText(line, x, currentY);
      line = word;
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
  }
  return currentY;
}

export function KnowledgeCheckView({
  bestScore,
  onRecordScore,
}: KnowledgeCheckViewProps) {
  const [learnerName, setLearnerName] = useState('');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = FINAL_EXAM_QUESTIONS.length;
  const allAnswered = answeredCount === totalQuestions;

  const score = useMemo(() => {
    return FINAL_EXAM_QUESTIONS.reduce((acc, q) => {
      return answers[q.id] === q.correctIndex ? acc + 1 : acc;
    }, 0);
  }, [answers]);

  const passed = submitted && score >= 4;
  const displayName = learnerName.trim() || 'Crypto Basics UK Learner';
  const completionDate = useMemo(() => getTodayUkDate(), []);

  const handleSelectOption = (questionId: string, optionIdx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleSubmit = () => {
    if (!allAnswered) return;
    setSubmitted(true);
    onRecordScore(score);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadCertificate = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1600;
    canvas.height = 1120;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Warm ivory background
    ctx.fillStyle = '#FAF8F5';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Inner white certificate card
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(64, 64, 1472, 992);

    // Outer emerald frame + inner subtle stone border
    ctx.strokeStyle = '#047857';
    ctx.lineWidth = 6;
    ctx.strokeRect(84, 84, 1432, 952);

    ctx.strokeStyle = '#E7E3DC';
    ctx.lineWidth = 2;
    ctx.strokeRect(102, 102, 1396, 916);

    const cx = canvas.width / 2;
    ctx.textAlign = 'center';

    // Top informal education banner
    ctx.fillStyle = '#ECFDF5';
    ctx.fillRect(460, 142, 680, 48);
    ctx.strokeStyle = '#A7F3D0';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(460, 142, 680, 48);

    ctx.fillStyle = '#065F46';
    ctx.font = '600 22px "DM Sans", Arial, sans-serif';
    ctx.fillText('INFORMAL EDUCATION ONLY · SELF-STUDY RECORD', cx, 174);

    // Brand & Title
    ctx.fillStyle = '#047857';
    ctx.font = '600 28px "DM Sans", Arial, sans-serif';
    ctx.fillText('Crypto Basics UK', cx, 255);

    ctx.fillStyle = '#1C1917';
    ctx.font = '700 60px Georgia, serif';
    ctx.fillText('Certificate of Informal Completion', cx, 336);

    // Subtitle
    ctx.fillStyle = '#57534E';
    ctx.font = '400 28px "DM Sans", Arial, sans-serif';
    ctx.fillText('This recognises that', cx, 412);

    // Learner name
    ctx.fillStyle = '#1C1917';
    ctx.font = '700 54px Georgia, serif';
    ctx.fillText(displayName, cx, 492);

    // Underline below name
    ctx.strokeStyle = '#D6D3CD';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(420, 518);
    ctx.lineTo(1180, 518);
    ctx.stroke();

    // Description
    ctx.fillStyle = '#44403C';
    ctx.font = '400 26px "DM Sans", Arial, sans-serif';
    drawWrappedText(
      ctx,
      'has completed the 5-question Crypto Basics UK Knowledge Check covering blockchain basics, wallet safety, cryptocurrency types, UK HMRC essentials, volatility, and scam awareness.',
      cx,
      578,
      1060,
      38
    );

    // Score & Date Box
    ctx.fillStyle = '#FAF8F5';
    ctx.fillRect(360, 695, 880, 110);
    ctx.strokeStyle = '#E7E3DC';
    ctx.lineWidth = 2;
    ctx.strokeRect(360, 695, 880, 110);

    ctx.fillStyle = '#57534E';
    ctx.font = '600 20px "DM Sans", Arial, sans-serif';
    ctx.fillText('ASSESSMENT SCORE', 580, 738);
    ctx.fillText('DATE COMPLETED (UK)', 1020, 738);

    ctx.fillStyle = '#047857';
    ctx.font = '700 34px "IBM Plex Mono", monospace';
    ctx.fillText(`${score} / ${totalQuestions} (Pass: 4/5)`, 580, 782);

    ctx.fillStyle = '#1C1917';
    ctx.font = '700 34px "IBM Plex Mono", monospace';
    ctx.fillText(completionDate, 1020, 782);

    // Explicit Informal Education & Non-FCA Disclaimer
    ctx.fillStyle = '#57534E';
    ctx.font = '400 20px "DM Sans", Arial, sans-serif';
    drawWrappedText(
      ctx,
      'Informal Education Notice: Issued solely as a free, personal self-study milestone on Crypto Basics UK. This document is not a formal accreditation, financial advice, or a qualification recognised by the Financial Conduct Authority (FCA).',
      cx,
      885,
      1180,
      30
    );

    const safeSlug = displayName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'learner';

    const link = document.createElement('a');
    link.download = `crypto-basics-uk-informal-certificate-${safeSlug}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="space-y-6">
      {/* Header Banner (Hidden when printing certificate) */}
      <section className="print:hidden rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#047857]">
              Informal Education Only · 5-Question Knowledge Check
            </p>
            <h1 className="mt-1 font-display text-2xl font-semibold text-[#1C1917] sm:text-3xl">
              End-of-Course Informal Knowledge Check
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-stone-600">
              Answer 5 questions covering the six Crypto Basics UK modules. Score{' '}
              <strong className="font-semibold text-[#1C1917]">4 out of 5 or higher</strong> to
              unlock a downloadable completion certificate for your own informal education
              records—this is not a formal accreditation or FCA-recognised financial qualification.
            </p>
          </div>

          {bestScore !== null && (
            <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] px-4 py-2.5 text-left sm:text-right shrink-0">
              <p className="text-[11px] font-medium text-stone-500">Best score this session</p>
              <p className="font-mono text-base font-semibold text-[#047857] tabular-nums">
                {bestScore} / {totalQuestions}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Result & Certificate Section (When submitted) */}
      {submitted && (
        <section className="space-y-6">
          <div
            className={`print:hidden rounded-2xl border p-6 shadow-[0_1px_2px_rgba(28,25,23,0.04)] ${
              passed
                ? 'border-emerald-300 bg-[#ECFDF5]'
                : 'border-amber-200 bg-amber-50/80'
            }`}
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                {passed ? (
                  <Award className="mt-0.5 h-6 w-6 shrink-0 text-[#047857]" aria-hidden="true" />
                ) : (
                  <XCircle className="mt-0.5 h-6 w-6 shrink-0 text-amber-700" aria-hidden="true" />
                )}
                <div>
                  <h2 className="font-display text-xl font-semibold text-[#1C1917]">
                    {passed
                      ? `Well done — you scored ${score} out of ${totalQuestions}!`
                      : `You scored ${score} out of ${totalQuestions} (4/5 needed for the certificate)`}
                  </h2>
                  <p className="mt-1 text-sm text-stone-700">
                    {passed
                      ? 'Your informal completion certificate is ready below. You can personalise your name, download it as a PNG image, or print / save it as a PDF.'
                      : 'Review the explanations below and try again anytime—there is no limit on attempts.'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 self-start sm:self-center rounded-lg border border-[#E7E3DC] bg-white px-4 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#FAF8F5] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Retake Check
              </button>
            </div>
          </div>

          {/* Unlocked Informal Certificate Preview + Download Controls */}
          {passed && (
            <div className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(28,25,23,0.04)] space-y-6 print:border-none print:shadow-none print:p-0">
              <div className="print:hidden flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[#F0ECE4] pb-5">
                <div className="w-full sm:max-w-xs">
                  <label
                    htmlFor="certificate-learner-name"
                    className="block text-xs font-semibold text-stone-700"
                  >
                    Name on certificate (optional, stays in browser)
                  </label>
                  <input
                    id="certificate-learner-name"
                    type="text"
                    value={learnerName}
                    onChange={(e) => setLearnerName(e.target.value)}
                    placeholder="Crypto Basics UK Learner"
                    maxLength={60}
                    className="mt-1.5 w-full rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#1C1917] focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadCertificate}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#047857] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Certificate (PNG)
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-4 py-2.5 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#F0ECE4] whitespace-nowrap shrink-0"
                  >
                    <Printer className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                    Print / Save as PDF
                  </button>
                </div>
              </div>

              {/* Visual Certificate Preview */}
              <div className="rounded-xl border-2 border-[#047857] bg-[#FAF8F5] p-3 sm:p-4">
                <div className="rounded-lg border border-[#E7E3DC] bg-white px-6 py-8 sm:px-10 sm:py-10 text-center space-y-5">
                  <p className="inline-block rounded-md border border-emerald-200 bg-[#ECFDF5] px-3.5 py-1 text-[11px] font-semibold tracking-wide text-[#065F46]">
                    INFORMAL EDUCATION ONLY · PERSONAL SELF-STUDY RECORD
                  </p>

                  <div>
                    <p className="text-xs font-semibold text-[#047857]">Crypto Basics UK</p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#1C1917] sm:text-3xl">
                      Certificate of Informal Completion
                    </h3>
                  </div>

                  <p className="text-sm text-stone-600">This recognises that</p>

                  <p className="mx-auto max-w-md border-b border-[#E7E3DC] pb-2 font-display text-2xl font-bold text-[#1C1917] sm:text-3xl">
                    {displayName}
                  </p>

                  <p className="mx-auto max-w-2xl text-sm leading-relaxed text-stone-700">
                    has completed the 5-question Crypto Basics UK Knowledge Check covering blockchain
                    basics, wallet safety, cryptocurrency types, UK HMRC essentials, volatility, and
                    scam awareness.
                  </p>

                  <div className="mx-auto grid max-w-lg grid-cols-1 gap-4 rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4 sm:grid-cols-2">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
                        Score Achieved
                      </p>
                      <p className="mt-0.5 font-mono text-lg font-semibold text-[#047857] tabular-nums">
                        {score} / {totalQuestions}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">
                        Date Completed (UK)
                      </p>
                      <p className="mt-0.5 font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
                        {completionDate}
                      </p>
                    </div>
                  </div>

                  <div className="mx-auto flex max-w-2xl items-start gap-2 rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] p-3 text-left text-xs leading-relaxed text-stone-600">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                      aria-hidden="true"
                    />
                    <p>
                      <strong className="font-semibold text-[#1C1917]">
                        Informal Education Disclaimer:
                      </strong>{' '}
                      This certificate reflects personal, non-commercial informal learning on
                      Crypto Basics UK. It is not a formal accreditation, financial advice, or a
                      qualification recognised by the Financial Conduct Authority (FCA).
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 5 Questions Card */}
      <section className="print:hidden rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(28,25,23,0.04)] space-y-6">
        {!submitted && (
          <div className="grid grid-cols-1 gap-4 border-b border-[#F0ECE4] pb-6 sm:grid-cols-2 sm:items-end">
            <div>
              <label
                htmlFor="exam-name-input"
                className="block text-xs font-semibold text-stone-700"
              >
                Your name for the certificate (optional)
              </label>
              <input
                id="exam-name-input"
                type="text"
                value={learnerName}
                onChange={(e) => setLearnerName(e.target.value)}
                placeholder="e.g. Alex Taylor (stays only in your browser)"
                maxLength={60}
                className="mt-1.5 w-full rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-3.5 py-2 text-sm text-[#1C1917] focus:border-[#047857] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex items-center sm:justify-end text-xs text-stone-500">
              <span className="font-mono tabular-nums">
                {answeredCount} of {totalQuestions} questions answered · Pass mark: 4/5
              </span>
            </div>
          </div>
        )}

        <div className="space-y-6 divide-y divide-[#F0ECE4]">
          {FINAL_EXAM_QUESTIONS.map((q, qIdx) => {
            const selectedIdx = answers[q.id];
            const isCorrect = selectedIdx === q.correctIndex;

            return (
              <div key={q.id} className="pt-6 first:pt-0 space-y-3">
                <p className="text-sm font-semibold text-[#1C1917] sm:text-base">
                  <span className="mr-2 font-mono text-xs text-[#047857]">Q{qIdx + 1}.</span>
                  {q.question}
                </p>

                <div className="space-y-2">
                  {q.options.map((option, optIdx) => {
                    const isSelected = selectedIdx === optIdx;
                    const isRightAnswer = optIdx === q.correctIndex;

                    let cardStyle =
                      'border-[#E7E3DC] bg-[#FAF8F5] text-stone-800 hover:bg-[#F2EFE8]';
                    if (!submitted && isSelected) {
                      cardStyle = 'border-[#047857] bg-[#ECFDF5] text-[#1C1917] font-medium';
                    } else if (submitted && isRightAnswer) {
                      cardStyle = 'border-emerald-300 bg-[#ECFDF5] text-[#065F46] font-medium';
                    } else if (submitted && isSelected && !isRightAnswer) {
                      cardStyle = 'border-rose-300 bg-rose-50 text-rose-950';
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        disabled={submitted}
                        onClick={() => handleSelectOption(q.id, optIdx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors ${cardStyle}`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-xs font-mono ${
                            isSelected || (submitted && isRightAnswer)
                              ? 'border-[#047857] bg-[#047857] text-white'
                              : 'border-stone-300 bg-white text-stone-500'
                          }`}
                        >
                          {String.fromCharCode(65 + optIdx)}
                        </span>
                        <span className="leading-relaxed">{option}</span>
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                      isCorrect
                        ? 'border-emerald-200 bg-[#ECFDF5] text-stone-700'
                        : 'border-amber-200 bg-amber-50/70 text-stone-700'
                    }`}
                  >
                    <p className="inline-flex items-center gap-1.5 font-semibold text-[#1C1917]">
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                      ) : (
                        <XCircle className="h-4 w-4 text-amber-700" aria-hidden="true" />
                      )}
                      {isCorrect ? 'Correct' : 'Not quite — here is why'}
                    </p>
                    <p className="mt-1">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F0ECE4] pt-5">
          <p className="text-xs text-stone-500">
            Informal self-study check only · Nothing is uploaded or stored on any server.
          </p>

          {!submitted ? (
            <button
              type="button"
              disabled={!allAnswered}
              onClick={handleSubmit}
              className={`rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                allAnswered
                  ? 'bg-[#047857] text-white hover:bg-[#065F46]'
                  : 'cursor-not-allowed bg-stone-200 text-stone-500'
              }`}
            >
              {allAnswered
                ? 'Submit & Check Score'
                : `Answer all 5 questions (${answeredCount}/5)`}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-lg bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Try Questions Again
            </button>
          )}
        </div>
      </section>
    </div>
  );
}
