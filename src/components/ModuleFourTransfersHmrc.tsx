import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Fuel,
  Landmark,
  Network,
  Receipt,
  XCircle,
} from 'lucide-react';
import { MODULE_4_QUIZ } from '../data/curriculum';
import { ModuleQuickCheck } from './ModuleQuickCheck';

interface ModuleFourTransfersHmrcProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNextModule: () => void;
}

interface HmrcScenario {
  id: string;
  action: string;
  countsAsDisposal: boolean;
  explanation: string;
}

const HMRC_SCENARIOS: HmrcScenario[] = [
  {
    id: 'hmrc-1',
    action: 'Buying £100 of Bitcoin using pounds sterling and leaving it sitting in your wallet.',
    countsAsDisposal: false,
    explanation:
      'Not a taxable disposal. Under UK HMRC rules, simply buying and holding cryptoassets does not trigger Capital Gains Tax—tax questions only arise if you later dispose of them.',
  },
  {
    id: 'hmrc-2',
    action: 'Swapping £400 worth of Ethereum directly into Solana inside a wallet app.',
    countsAsDisposal: true,
    explanation:
      'Counts as a disposal. Even though no pounds (£) hit your bank account, HMRC treats swapping one cryptocurrency for another as selling the first asset at its GBP value on that day.',
  },
  {
    id: 'hmrc-3',
    action: 'Moving your own Bitcoin from an exchange app into your own offline hardware wallet.',
    countsAsDisposal: false,
    explanation:
      'Not a taxable disposal. Moving coins between two wallets that you personally own does not change ownership—though any small network fee paid in crypto is still worth noting.',
  },
];

export function ModuleFourTransfersHmrc({
  isCompleted,
  onMarkComplete,
  onNextModule,
}: ModuleFourTransfersHmrcProps) {
  const [selectedNetwork, setSelectedNetwork] = useState<'matching' | 'mismatch'>('matching');
  const [trafficLevel, setTrafficLevel] = useState<'quiet' | 'busy'>('quiet');
  const [showReceipt, setShowReceipt] = useState(false);
  const [hmrcAnswers, setHmrcAnswers] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-8">
      {/* Part 1: Anatomy of an Everyday Transfer */}
      <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-7 space-y-6 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
        <div>
          <p className="text-xs font-semibold text-[#047857]">Part 1 · Sending &amp; Receiving</p>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#1C1917]">
            How a transfer and its GBP network fee work
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
            Unlike UK Faster Payments—which are usually free and handled by your bank—blockchain
            transfers follow three simple rules:
          </p>
        </div>

        {/* 1A: Network Matching Simulator */}
        <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-5 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
              <Network className="h-4 w-4 text-[#047857]" aria-hidden="true" />
              <span>1. Always match the network</span>
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-[#E7E3DC] bg-white p-1">
              <button
                type="button"
                onClick={() => setSelectedNetwork('matching')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedNetwork === 'matching'
                    ? 'bg-[#047857] text-white'
                    : 'text-stone-700 hover:bg-[#FAF8F5]'
                }`}
              >
                Matching Network
              </button>
              <button
                type="button"
                onClick={() => setSelectedNetwork('mismatch')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  selectedNetwork === 'mismatch'
                    ? 'bg-rose-700 text-white'
                    : 'text-stone-700 hover:bg-[#FAF8F5]'
                }`}
              >
                Wrong Network
              </button>
            </div>
          </div>

          <div
            className={`flex items-start gap-3 rounded-xl border p-4 text-xs leading-relaxed ${
              selectedNetwork === 'matching'
                ? 'border-emerald-200 bg-[#ECFDF5] text-[#065F46]'
                : 'border-rose-200 bg-rose-50 text-rose-950'
            }`}
          >
            {selectedNetwork === 'matching' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
            )}
            <div>
              <p className="font-semibold">
                {selectedNetwork === 'matching'
                  ? 'Sending USDC on Ethereum → Recipient wallet on Ethereum'
                  : 'Sending USDC on Solana → Recipient address expecting Ethereum'}
              </p>
              <p className="mt-1">
                {selectedNetwork === 'matching'
                  ? 'Safe delivery. Both sides speak the same blockchain language, so the transfer arrives reliably.'
                  : 'Common beginner trap. Different blockchains are separate postal systems—sending coins down the wrong network can leave them stranded with no helpline to retrieve them.'}
              </p>
            </div>
          </div>
        </div>

        {/* 1B: Network ("Gas") Fee Explainer */}
        <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-5 space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
              <Fuel className="h-4 w-4 text-[#047857]" aria-hidden="true" />
              <span>2. Network (&ldquo;gas&rdquo;) fees depend on traffic, not amount</span>
            </div>
            <div className="flex items-center gap-1 rounded-lg border border-[#E7E3DC] bg-white p-1">
              <button
                type="button"
                onClick={() => setTrafficLevel('quiet')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  trafficLevel === 'quiet'
                    ? 'bg-[#047857] text-white'
                    : 'text-stone-700 hover:bg-[#FAF8F5]'
                }`}
              >
                Quiet Network
              </button>
              <button
                type="button"
                onClick={() => setTrafficLevel('busy')}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  trafficLevel === 'busy'
                    ? 'bg-amber-700 text-white'
                    : 'text-stone-700 hover:bg-[#FAF8F5]'
                }`}
              >
                Busy Peak Time
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 text-xs">
            <div className="rounded-lg border border-[#E7E3DC] bg-white p-3.5">
              <p className="text-stone-500">Transfer amount</p>
              <p className="mt-1 font-mono text-base font-semibold text-[#1C1917] tabular-nums">
                £50.00
              </p>
            </div>
            <div className="rounded-lg border border-[#E7E3DC] bg-white p-3.5">
              <p className="text-stone-500">Typical network fee</p>
              <p
                className={`mt-1 font-mono text-base font-semibold tabular-nums ${
                  trafficLevel === 'quiet' ? 'text-[#047857]' : 'text-amber-800'
                }`}
              >
                {trafficLevel === 'quiet' ? '£0.45' : '£6.80'}
              </p>
            </div>
            <div className="rounded-lg border border-[#E7E3DC] bg-white p-3.5">
              <p className="text-stone-500">Why?</p>
              <p className="mt-1 leading-relaxed text-stone-600">
                {trafficLevel === 'quiet'
                  ? 'Few people are waiting, so computers include your receipt quickly for pence.'
                  : 'Thousands of users are sending at once, bidding up the fee—just like rush-hour taxis.'}
              </p>
            </div>
          </div>
        </div>

        {/* 1C: Public Receipt Preview */}
        <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
              <Receipt className="h-4 w-4 text-[#047857]" aria-hidden="true" />
              <span>3. Checking a public receipt (Transaction ID)</span>
            </div>
            <button
              type="button"
              onClick={() => setShowReceipt((v) => !v)}
              className="rounded-lg border border-[#E7E3DC] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#047857] hover:bg-[#ECFDF5] whitespace-nowrap shrink-0"
            >
              {showReceipt ? 'Hide Example Receipt' : 'Inspect Example Receipt'}
            </button>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
            Every completed transfer gets a public reference code (called a transaction hash).
            Anyone can verify the timestamp and amount on a public ledger viewer—without seeing your
            name or home address.
          </p>

          {showReceipt && (
            <div className="mt-4 rounded-xl border border-[#E7E3DC] bg-white p-4 font-mono text-xs space-y-2 tabular-nums">
              <div className="flex flex-wrap justify-between gap-2 border-b border-[#F0ECE4] pb-2">
                <span className="text-stone-500">Status</span>
                <span className="font-semibold text-[#047857]">Confirmed (Block #21,408,912)</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-stone-500">Receipt ID</span>
                <span className="text-[#1C1917]">0x7c9a...48e2</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-stone-500">Date &amp; Time</span>
                <span className="text-[#1C1917]">06-12-2026 · 14:22 GMT</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2">
                <span className="text-stone-500">Fee Paid</span>
                <span className="text-[#1C1917]">£0.45</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Part 2: UK Record-Keeping & HMRC Basics */}
      <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-7 space-y-6 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#047857]">Part 2 · UK Tax &amp; Records</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#1C1917]">
              HMRC basics at a glance
            </h3>
          </div>
          <a
            href="https://www.gov.uk/government/collections/cryptoassets"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] underline decoration-emerald-300 underline-offset-4 hover:text-[#065F46] whitespace-nowrap shrink-0"
          >
            Official GOV.UK HMRC Guidance
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
              <Landmark className="h-4 w-4 text-[#047857]" aria-hidden="true" />
              <span>Treated like property</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              HMRC normally treats cryptocurrency as property (like shares), not ordinary money.
              Gains above your annual UK Capital Gains Tax allowance may need reporting.
            </p>
          </div>

          <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
              <FileText className="h-4 w-4 text-[#047857]" aria-hidden="true" />
              <span>Keep simple GBP notes</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-stone-600">
              Note down the date (DD-MM-YYYY), coin type, value in pounds sterling (£) at the time,
              and any fees paid. Exchanges don&apos;t always store old histories forever.
            </p>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-950">
              <AlertTriangle className="h-4 w-4 text-amber-700" aria-hidden="true" />
              <span>Beware fake HMRC threats</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-amber-900">
              HMRC will never text, WhatsApp, or phone demanding instant payment in cryptocurrency or
              threatening arrest over unpaid crypto tax.
            </p>
          </div>
        </div>

        {/* Interactive HMRC Disposal Check */}
        <div className="border-t border-[#F0ECE4] pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h4 className="text-sm font-semibold text-[#1C1917]">
              Quick check: Does this count as a &ldquo;disposal&rdquo; for UK Capital Gains Tax?
            </h4>
            <span className="text-xs text-stone-500 tabular-nums">
              {Object.keys(hmrcAnswers).length} of {HMRC_SCENARIOS.length} checked
            </span>
          </div>

          <div className="mt-4 divide-y divide-[#F0ECE4]">
            {HMRC_SCENARIOS.map((item) => {
              const userChoice = hmrcAnswers[item.id];
              const hasAnswered = userChoice !== undefined;
              const gotItRight = hasAnswered && userChoice === item.countsAsDisposal;

              return (
                <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm font-medium text-[#1C1917]">{item.action}</p>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setHmrcAnswers((prev) => ({ ...prev, [item.id]: true }))}
                        className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          userChoice === true
                            ? 'border-[#047857] bg-[#047857] text-white'
                            : 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-700 hover:bg-[#F0ECE4]'
                        }`}
                      >
                        Yes, disposal
                      </button>
                      <button
                        type="button"
                        onClick={() => setHmrcAnswers((prev) => ({ ...prev, [item.id]: false }))}
                        className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          userChoice === false
                            ? 'border-[#047857] bg-[#047857] text-white'
                            : 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-700 hover:bg-[#F0ECE4]'
                        }`}
                      >
                        No, not a disposal
                      </button>
                    </div>
                  </div>

                  {hasAnswered && (
                    <p
                      className={`mt-2.5 flex items-start gap-2 text-xs leading-relaxed ${
                        gotItRight ? 'text-[#065F46]' : 'text-amber-900'
                      }`}
                    >
                      {gotItRight ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                      ) : (
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
                      )}
                      <span>{item.explanation}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-stone-500">
          Note: This overview explains general UK principles for learning only—not personal tax
          advice. Rules can change each tax year; consult GOV.UK or a qualified adviser for personal
          circumstances.
        </p>
      </section>

      <ModuleQuickCheck
        questions={MODULE_4_QUIZ}
        isCompleted={isCompleted}
        onMarkComplete={onMarkComplete}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7E3DC] bg-white p-5 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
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
          className="inline-flex items-center gap-2 rounded-lg bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap shrink-0"
        >
          Next: Prices &amp; Market Cap
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
