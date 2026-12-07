import { useState } from 'react';
import { ArrowRight, BarChart3, CheckCircle2, Eye, Scale, TrendingUp } from 'lucide-react';
import { MODULE_5_QUIZ } from '../data/curriculum';
import { formatGbp } from '../utils/formatters';
import { ModuleQuickCheck } from './ModuleQuickCheck';

interface ModuleFourSandboxProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNextModule: () => void;
  onOpenSandboxInModule3: () => void;
}

export function ModuleFourSandbox({
  isCompleted,
  onMarkComplete,
  onNextModule,
  onOpenSandboxInModule3,
}: ModuleFourSandboxProps) {
  const [coinSupplyMillions, setCoinSupplyMillions] = useState<number>(100);
  const [coinUnitPriceGbp, setCoinUnitPriceGbp] = useState<number>(0.5);

  const exampleCoinBMarketCap = coinSupplyMillions * 1_000_000 * coinUnitPriceGbp;
  const fixedCoinAMarketCap = 100_000 * 50;

  return (
    <div className="space-y-8">
      {/* Volatility & Chart Reading Basics */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5 rounded-2xl border border-[#E7E3DC] bg-white p-6 space-y-5 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
              <TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />
              1. Why prices swing
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-[#1C1917]">
              What volatility means
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600">
              Unlike a £10 note in your pocket, crypto prices change constantly as people buy and
              sell worldwide. Because the market trades 24/7 and reacts quickly to headlines, prices
              can rise or drop sharply within hours.
            </p>
          </div>

          <div className="border-t border-[#F0ECE4] pt-4">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              2. Reading charts calmly
            </p>
            <p className="mt-1 text-sm leading-relaxed text-stone-600">
              Always check the GBP scale on the left and the dates along the bottom. A short 7-day
              chart can make small bumps look dramatic, and past charts never predict the future.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-2xl border border-[#E7E3DC] bg-white p-6 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857]">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Comparison
          </p>
          <h2 className="mt-1 font-display text-xl font-semibold text-[#1C1917]">
            Coin price vs. total value (Market Cap)
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            A £0.50 coin isn&apos;t automatically &ldquo;cheaper&rdquo; than a £50 coin—total value
            depends on how many coins exist. Try moving the sliders for Coin B:
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
              <p className="text-xs text-stone-500">Coin A · 100,000 coins at £50.00</p>
              <p className="mt-1.5 font-mono text-lg font-semibold text-[#047857] tabular-nums">
                {formatGbp(fixedCoinAMarketCap)}
              </p>
              <p className="text-xs text-stone-500">Total market cap</p>
            </div>

            <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
              <p className="text-xs text-stone-500 tabular-nums">
                Coin B · {coinSupplyMillions}M coins at {formatGbp(coinUnitPriceGbp)}
              </p>
              <p className="mt-1.5 font-mono text-lg font-semibold text-amber-800 tabular-nums">
                {formatGbp(exampleCoinBMarketCap)}
              </p>
              <p className="text-xs text-stone-500">Total market cap</p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <div className="flex justify-between text-xs font-medium text-stone-700">
                <label htmlFor="unit-price-slider">Coin B price</label>
                <span className="font-mono tabular-nums">{formatGbp(coinUnitPriceGbp)}</span>
              </div>
              <input
                id="unit-price-slider"
                type="range"
                min={0.05}
                max={2}
                step={0.05}
                value={coinUnitPriceGbp}
                onChange={(e) => setCoinUnitPriceGbp(Number(e.target.value))}
                className="mt-1.5 w-full accent-[#047857]"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-stone-700">
                <label htmlFor="supply-slider">Coin B supply</label>
                <span className="font-mono tabular-nums">{coinSupplyMillions}M coins</span>
              </div>
              <input
                id="supply-slider"
                type="range"
                min={1}
                max={200}
                step={1}
                value={coinSupplyMillions}
                onChange={(e) => setCoinSupplyMillions(Number(e.target.value))}
                className="mt-1.5 w-full accent-amber-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Responsible Chart Habits + Link to Module 3 Sandbox */}
      <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 space-y-6 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
        <div>
          <p className="text-xs font-semibold text-[#047857]">Avoiding Hype &amp; Fear of Missing Out</p>
          <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
            Three calm checks whenever you look at a chart
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
            <h3 className="text-sm font-semibold text-[#1C1917]">1. Zoom out to 1 year</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
              A sharp spike over 24 hours often looks tiny across 12 months. Longer windows help you
              spot how volatile an asset really is.
            </p>
          </div>
          <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
            <h3 className="text-sm font-semibold text-[#1C1917]">2. Check the currency</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
              Most global charts use US Dollars. Viewing figures in pounds sterling (£) stops
              currency conversions from hiding real gains or losses.
            </p>
          </div>
          <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-4">
            <h3 className="text-sm font-semibold text-[#1C1917]">3. Ignore &ldquo;predictions&rdquo;</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-stone-600">
              Historical charts record what already happened—they cannot tell you what a coin will
              be worth tomorrow or next year.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 rounded-xl border border-emerald-200 bg-[#ECFDF5] p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-sm font-semibold text-[#1C1917]">
              Want to test these checks on real GBP (£) history?
            </h3>
            <p className="mt-1 text-xs text-stone-700">
              Open the interactive 12-month GBP Price Sandbox located inside Module 3.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenSandboxInModule3}
            className="inline-flex items-center gap-2 self-start sm:self-center rounded-lg bg-[#047857] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap shrink-0"
          >
            <BarChart3 className="h-4 w-4" aria-hidden="true" />
            Open GBP Price Sandbox (Module 3)
          </button>
        </div>
      </section>

      <ModuleQuickCheck
        questions={MODULE_5_QUIZ}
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
          Next: Risks, AI &amp; UK Safety
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
