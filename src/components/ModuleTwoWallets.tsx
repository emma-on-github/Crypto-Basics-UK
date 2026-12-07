import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  HardDrive,
  KeyRound,
  Mail,
  ShieldAlert,
  Smartphone,
  XCircle,
} from 'lucide-react';
import { MODULE_2_QUIZ } from '../data/curriculum';
import { ModuleQuickCheck } from './ModuleQuickCheck';

interface ModuleTwoWalletsProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNextModule: () => void;
}

interface HygieneScenario {
  id: string;
  statement: string;
  isSafe: boolean;
  feedback: string;
}

const HYGIENE_SCENARIOS: HygieneScenario[] = [
  {
    id: 'h1',
    statement: 'Sharing your public wallet address with a friend so they can send you £20 worth of crypto.',
    isSafe: true,
    feedback:
      'Safe habit. Your public address works like a letterbox slot—people need it to send coins in, and it cannot be used to take anything out.',
  },
  {
    id: 'h2',
    statement: 'Taking a photo of your 12-word recovery phrase and saving it in your phone’s cloud photos.',
    isSafe: false,
    feedback:
      'Risky mistake. Anyone who gains access to your email or cloud photos could copy your recovery words and take full control.',
  },
  {
    id: 'h3',
    statement: 'Writing your recovery phrase offline on paper and keeping it somewhere private at home.',
    isSafe: true,
    feedback:
      'Safe habit. Keeping your backup words completely offline protects them from remote hackers and phishing links.',
  },
  {
    id: 'h4',
    statement: 'Typing your 12-word recovery phrase into a pop-up window to "verify" an unexpected reward.',
    isSafe: false,
    feedback:
      'Risky mistake. Legitimate services never ask you to type your recovery phrase online.',
  },
];

export function ModuleTwoWallets({
  isCompleted,
  onMarkComplete,
  onNextModule,
}: ModuleTwoWalletsProps) {
  const [showPrivateKeyDemo, setShowPrivateKeyDemo] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [hygieneAnswers, setHygieneAnswers] = useState<Record<string, boolean>>({});

  return (
    <div className="space-y-8">
      {/* Letterbox & Key Analogy */}
      <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-7">
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-12">
          <div className="md:col-span-5 overflow-hidden rounded-xl border border-[#E7E3DC] bg-[#FAF8F5]">
            {!imageError ? (
              <img
                src="/src/assets/images/letterbox_key_analogy_1796626340464.jpg"
                alt="Editorial textbook illustration comparing a public letterbox slot with a private brass key"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-56 w-full object-cover md:h-full"
              />
            ) : (
              <div className="flex h-56 flex-col items-center justify-center bg-[#ECFDF5] p-8 text-center md:h-full">
                <Mail className="h-12 w-12 text-[#047857]" aria-hidden="true" />
                <p className="mt-3 font-display text-lg font-semibold text-[#1C1917]">
                  Letterbox &amp; Brass Key
                </p>
              </div>
            )}
          </div>

          <div className="md:col-span-7 flex flex-col justify-center space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#047857]">The Everyday Analogy</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
                A letterbox and a brass key
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                A crypto &ldquo;wallet&rdquo; doesn&apos;t actually hold coins inside your phone—your
                balance stays on the public ledger. The wallet simply holds two keys:
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
                  <Mail className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                  <span>Public Address</span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                  Like your letterbox slot. Safe to share so others can send coins to you.
                </p>
                <p className="mt-2.5 font-mono text-[11px] text-stone-500 truncate">
                  bc1qxy2kgdygjrsqtzq2n0yrf2493p...
                </p>
              </div>

              <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1917]">
                    <KeyRound className="h-4 w-4 text-amber-700" aria-hidden="true" />
                    <span>Private Key</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPrivateKeyDemo((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#047857] hover:underline whitespace-nowrap shrink-0"
                  >
                    {showPrivateKeyDemo ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" /> Hide
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" /> Demo
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
                  Like the brass key, backed up as 12 or 24 random words. Keep strictly secret.
                </p>
                <p className="mt-2.5 font-mono text-[11px] text-stone-500 truncate">
                  {showPrivateKeyDemo ? 'kettle maple bridge river ...' : '•••••• •••••• •••••• ••••••'}
                </p>
              </div>
            </div>

            <p className="text-xs text-stone-500">
              Because there is no bank helpline, losing your recovery words permanently locks a
              self-custody wallet.
            </p>
          </div>
        </div>
      </section>

      {/* Hot vs Cold Storage */}
      <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-7">
        <p className="text-xs font-semibold text-[#047857]">Where Keys Are Kept</p>
        <h3 className="mt-1 font-display text-xl font-semibold text-[#1C1917]">
          Hot wallets vs. cold storage
        </h3>
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-5">
            <div className="flex items-center gap-2.5">
              <Smartphone className="h-5 w-5 text-amber-700" aria-hidden="true" />
              <h4 className="text-base font-semibold text-[#1C1917]">
                Hot Wallet (Online)
              </h4>
            </div>
            <p className="mt-1 text-xs text-stone-500">Like cash in your coat pocket</p>
            <ul className="mt-3 space-y-1.5 text-sm text-stone-600">
              <li>• Mobile apps, browser extensions, or platform accounts.</li>
              <li>• Handy for small amounts, yet exposed to phishing and malware.</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-5">
            <div className="flex items-center gap-2.5">
              <HardDrive className="h-5 w-5 text-[#047857]" aria-hidden="true" />
              <h4 className="text-base font-semibold text-[#1C1917]">
                Cold Storage (Offline)
              </h4>
            </div>
            <p className="mt-1 text-xs text-stone-500">Like a locked safe at home</p>
            <ul className="mt-3 space-y-1.5 text-sm text-stone-600">
              <li>• Dedicated USB-like hardware devices or offline paper backups.</li>
              <li>• Keys never touch the internet, blocking remote hackers.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Wallet Hygiene Check */}
      <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-[#047857]">Quick Practice</p>
            <h3 className="mt-1 font-display text-xl font-semibold text-[#1C1917]">
              Safe habit or risky mistake?
            </h3>
          </div>
          <span className="text-xs text-stone-500 tabular-nums">
            {Object.keys(hygieneAnswers).length} of {HYGIENE_SCENARIOS.length} checked
          </span>
        </div>

        <div className="mt-5 divide-y divide-[#F0ECE4]">
          {HYGIENE_SCENARIOS.map((item) => {
            const userChoice = hygieneAnswers[item.id];
            const hasAnswered = userChoice !== undefined;
            const gotItRight = hasAnswered && userChoice === item.isSafe;

            return (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm font-medium text-[#1C1917]">{item.statement}</p>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setHygieneAnswers((prev) => ({ ...prev, [item.id]: true }))}
                      className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        userChoice === true
                          ? 'border-[#047857] bg-[#047857] text-white'
                          : 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-700 hover:bg-[#F0ECE4]'
                      }`}
                    >
                      Safe
                    </button>
                    <button
                      type="button"
                      onClick={() => setHygieneAnswers((prev) => ({ ...prev, [item.id]: false }))}
                      className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        userChoice === false
                          ? 'border-amber-700 bg-amber-700 text-white'
                          : 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-700 hover:bg-[#F0ECE4]'
                      }`}
                    >
                      Risky
                    </button>
                  </div>
                </div>

                {hasAnswered && (
                  <p
                    className={`mt-2.5 flex items-start gap-2 text-xs leading-relaxed ${
                      gotItRight ? 'text-[#065F46]' : 'text-rose-800'
                    }`}
                  >
                    {gotItRight ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                    ) : item.isSafe ? (
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-700" aria-hidden="true" />
                    )}
                    <span>{item.feedback}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <ModuleQuickCheck
        questions={MODULE_2_QUIZ}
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
          Next: Types &amp; Sandbox
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
