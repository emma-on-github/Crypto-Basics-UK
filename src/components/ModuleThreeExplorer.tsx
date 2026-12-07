import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Coins,
  Cpu,
  Layers,
  Scale,
  Users,
  X,
} from 'lucide-react';
import {
  COINS,
  CRYPTO_CATEGORIES,
  MODULE_3_QUIZ,
  type CoinItem,
  type CryptoCategoryId,
} from '../data/curriculum';
import { ModuleQuickCheck } from './ModuleQuickCheck';
import { PriceSandboxCard } from './PriceSandboxCard';

export type ModuleThreeView = 'category' | 'sandbox';

interface ModuleThreeExplorerProps {
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNextModule: () => void;
  selectedCoinId: string;
  onSelectCoinId: (coinId: string) => void;
  activeCategoryId?: CryptoCategoryId;
  onSelectCategoryId?: (id: CryptoCategoryId) => void;
  activeView?: ModuleThreeView;
  onSelectView?: (view: ModuleThreeView) => void;
  showLeftCategories?: boolean;
}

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

export function ModuleThreeExplorer({
  isCompleted,
  onMarkComplete,
  onNextModule,
  selectedCoinId,
  onSelectCoinId,
  activeCategoryId: controlledCategoryId,
  onSelectCategoryId,
  activeView: controlledView,
  onSelectView,
  showLeftCategories = false,
}: ModuleThreeExplorerProps) {
  const [internalCategoryId, setInternalCategoryId] =
    useState<CryptoCategoryId>('digital-currencies');
  const [internalView, setInternalView] = useState<ModuleThreeView>('category');
  const [selectedCoin, setSelectedCoin] = useState<CoinItem | null>(null);
  const [showAllCoins, setShowAllCoins] = useState(false);

  const activeCategoryId = controlledCategoryId ?? internalCategoryId;
  const activeView = controlledView ?? internalView;

  const setCategoryId = (id: CryptoCategoryId) => {
    if (onSelectCategoryId) {
      onSelectCategoryId(id);
    } else {
      setInternalCategoryId(id);
    }
  };

  const setView = (view: ModuleThreeView) => {
    if (onSelectView) {
      onSelectView(view);
    } else {
      setInternalView(view);
    }
  };

  const handleInspectCoin = (coinId: string) => {
    onSelectCoinId(coinId);
    setView('sandbox');
  };

  const activeCategory =
    CRYPTO_CATEGORIES.find((c) => c.id === activeCategoryId) ?? CRYPTO_CATEGORIES[0];
  const categoryCoins = COINS.filter((coin) => coin.categoryId === activeCategory.id);

  const categoryDetailPanel = (
    <section className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 shadow-[0_1px_2px_rgba(28,25,23,0.04)] space-y-6">
      <div>
        <p className="text-xs font-semibold text-[#047857]">{activeCategory.purposeTag}</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
          {activeCategory.title}
        </h2>
      </div>

      <div className="space-y-4 border-t border-[#F0ECE4] pt-5">
        <div>
          <h3 className="text-sm font-semibold text-[#1C1917]">How it works</h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">
            {activeCategory.howItWorks}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#1C1917]">Real-world use</h3>
          <p className="mt-1 text-sm leading-relaxed text-stone-600">
            {activeCategory.realWorldUseCase}
          </p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
          <h3 className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-950">
            <AlertTriangle className="h-4 w-4 text-amber-700" aria-hidden="true" />
            Key risks to know
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-amber-900">
            {activeCategory.keyRisks}
          </p>
        </div>
      </div>

      <div className="border-t border-[#F0ECE4] pt-5">
        <h3 className="text-sm font-semibold text-[#1C1917]">Example coins in this group</h3>
        <p className="mt-1 text-xs text-stone-500">
          Click any coin for a one-sentence summary or to open its GBP (£) history.
        </p>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {categoryCoins.map((coin) => (
            <button
              key={coin.id}
              type="button"
              onClick={() => setSelectedCoin(coin)}
              className="flex items-center justify-between rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] px-4 py-3 text-left transition-colors hover:border-[#047857] hover:bg-[#ECFDF5]"
            >
              <div>
                <span className="text-sm font-semibold text-[#1C1917]">{coin.name}</span>
                <span className="ml-2 font-mono text-xs text-stone-500">{coin.symbol}</span>
              </div>
              <span className="text-xs font-medium text-[#047857] whitespace-nowrap shrink-0">
                Explain →
              </span>
            </button>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0ECE4] pt-4">
          <button
            type="button"
            onClick={() => setShowAllCoins((v) => !v)}
            className="text-xs font-semibold text-[#047857] hover:underline underline-offset-4"
          >
            {showAllCoins ? 'Hide full list of 20 coins' : 'View all 20 example coins at once'}
          </button>

          <button
            type="button"
            onClick={() => setView('sandbox')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-3.5 py-2 text-xs font-semibold text-[#1C1917] transition-colors hover:bg-[#F0ECE4] whitespace-nowrap shrink-0"
          >
            <BarChart3 className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
            Open GBP Price Sandbox →
          </button>
        </div>

        {showAllCoins && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {COINS.map((coin) => (
              <button
                key={coin.id}
                type="button"
                onClick={() => {
                  setCategoryId(coin.categoryId);
                  setSelectedCoin(coin);
                }}
                className="rounded-md border border-[#E7E3DC] bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:border-[#047857] hover:text-[#047857] whitespace-nowrap shrink-0"
              >
                {coin.name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#F0ECE4] pt-5">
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
          Next: Transfers, Fees &amp; HMRC
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );

  const sandboxPanel = (
    <div className="space-y-6">
      <PriceSandboxCard
        selectedCoinId={selectedCoinId}
        onSelectCoinId={onSelectCoinId}
      />

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E7E3DC] bg-white p-5 shadow-[0_1px_2px_rgba(28,25,23,0.04)]">
        <button
          type="button"
          onClick={() => setView('category')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] hover:underline underline-offset-4"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Crypto Categories
        </button>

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
            className="inline-flex items-center gap-2 rounded-lg bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap shrink-0"
          >
            Next: Transfers, Fees &amp; HMRC
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );

  const rightContent = activeView === 'sandbox' ? sandboxPanel : categoryDetailPanel;

  return (
    <div className="space-y-6">
      {showLeftCategories ? (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          <aside
            aria-label="Cryptocurrency purpose categories and sandbox"
            className="lg:col-span-4 rounded-2xl border border-[#E7E3DC] bg-white p-5 shadow-[0_1px_2px_rgba(28,25,23,0.04)] space-y-4"
          >
            <div>
              <p className="text-xs font-semibold text-[#047857]">Categories by Purpose</p>
              <p className="mt-1 text-xs text-stone-500">
                Select a category or open the GBP Price Sandbox.
              </p>
            </div>

            <div className="space-y-2">
              {CRYPTO_CATEGORIES.map((category) => {
                const Icon = getCategoryIcon(category.id);
                const active = activeView === 'category' && category.id === activeCategory.id;
                const count = COINS.filter((c) => c.categoryId === category.id).length;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => {
                      setCategoryId(category.id);
                      setView('category');
                    }}
                    className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857] ${
                      active
                        ? 'border-[#047857] bg-[#ECFDF5] text-[#1C1917]'
                        : 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-800 hover:bg-[#F2EFE8]'
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Icon
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          active ? 'text-[#047857]' : 'text-stone-500'
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold leading-snug text-[#1C1917]">
                          {category.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-stone-500 line-clamp-1">
                          {category.purposeTag}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-stone-500 tabular-nums whitespace-nowrap shrink-0">
                      {count}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setView('sandbox')}
                className={`flex w-full items-start gap-2.5 rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857] ${
                  activeView === 'sandbox'
                    ? 'border-[#047857] bg-[#ECFDF5] text-[#1C1917]'
                    : 'border-[#E7E3DC] bg-[#FAF8F5] text-stone-800 hover:bg-[#F2EFE8]'
                }`}
              >
                <BarChart3
                  className={`mt-0.5 h-4 w-4 shrink-0 ${
                    activeView === 'sandbox' ? 'text-[#047857]' : 'text-stone-500'
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold leading-snug text-[#1C1917]">
                    Price Sandbox (GBP)
                  </h3>
                  <p className="mt-0.5 text-xs text-stone-500 line-clamp-1">
                    12-month historical price viewer
                  </p>
                </div>
              </button>
            </div>
          </aside>

          <div className="lg:col-span-8">{rightContent}</div>
        </div>
      ) : (
        rightContent
      )}

      <ModuleQuickCheck
        questions={MODULE_3_QUIZ}
        isCompleted={isCompleted}
        onMarkComplete={onMarkComplete}
      />

      {/* Coin Summary Modal */}
      {selectedCoin && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="coin-modal-title"
        >
          <div className="fixed inset-0" onClick={() => setSelectedCoin(null)} aria-hidden="true" />
          <div className="relative z-10 w-full max-w-md rounded-2xl border border-[#E7E3DC] bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#047857]">
                  {CRYPTO_CATEGORIES.find((c) => c.id === selectedCoin.categoryId)?.title}
                </p>
                <h4
                  id="coin-modal-title"
                  className="mt-1 font-display text-2xl font-semibold text-[#1C1917]"
                >
                  {selectedCoin.name}{' '}
                  <span className="font-mono text-base font-normal text-stone-500">
                    ({selectedCoin.symbol})
                  </span>
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCoin(null)}
                aria-label="Close coin summary"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E7E3DC] text-stone-500 hover:bg-[#FAF8F5] hover:text-[#1C1917]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-stone-700">
              {selectedCoin.plainDescription}
            </p>

            <p className="mt-4 text-xs text-stone-500">
              Educational example only—not an endorsement or recommendation.
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedCoin(null)}
                className="rounded-lg border border-[#E7E3DC] bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-[#FAF8F5] whitespace-nowrap shrink-0"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = selectedCoin.id;
                  setSelectedCoin(null);
                  handleInspectCoin(id);
                }}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#047857] px-4 py-2 text-sm font-semibold text-white hover:bg-[#065F46] whitespace-nowrap shrink-0"
              >
                <BarChart3 className="h-4 w-4" aria-hidden="true" />
                View GBP History
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
