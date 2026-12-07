import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  ChevronDown,
  ExternalLink,
  RefreshCw,
  Search,
} from 'lucide-react';
import { COINS } from '../data/curriculum';
import {
  formatGbp,
  formatIsoToUkDate,
  formatTimestampToUkDate,
  getSandboxDateBounds,
  subtractDaysFromIso,
} from '../utils/formatters';

interface PricePoint {
  timestamp: number;
  priceGbp: number;
}

interface PriceSandboxCardProps {
  selectedCoinId: string;
  onSelectCoinId: (coinId: string) => void;
}

export function PriceSandboxCard({
  selectedCoinId,
  onSelectCoinId,
}: PriceSandboxCardProps) {
  const [bounds, setBounds] = useState<{ minDate: string; maxDate: string }>(() =>
    getSandboxDateBounds()
  );
  const [startDate, setStartDate] = useState<string>(() => {
    const b = getSandboxDateBounds();
    return subtractDaysFromIso(b.maxDate, 30, b.minDate);
  });
  const [endDate, setEndDate] = useState<string>(() => getSandboxDateBounds().maxDate);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [coinSearch, setCoinSearch] = useState('');
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  const [points, setPoints] = useState<PricePoint[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [retryCounter, setRetryCounter] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/crypto/bounds')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { minDate?: string; maxDate?: string } | null) => {
        if (!active || !data?.minDate || !data?.maxDate) return;
        setBounds({ minDate: data.minDate, maxDate: data.maxDate });
        setEndDate((prev) => (prev > data.maxDate! || prev < data.minDate! ? data.maxDate! : prev));
        setStartDate((prev) => {
          if (prev < data.minDate!) return data.minDate!;
          if (prev > data.maxDate!) return subtractDaysFromIso(data.maxDate!, 30, data.minDate!);
          return prev;
        });
      })
      .catch(() => {
        // Keep client UTC bounds fallback
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    if (!selectedCoinId || !startDate || !endDate) return;
    if (startDate > endDate) {
      setErrorMsg('Start date must be on or before end date.');
      setPoints([]);
      return;
    }

    const controller = new AbortController();
    setLoading(true);
    setErrorMsg(null);
    setHoverIndex(null);

    const params = new URLSearchParams({
      coinId: selectedCoinId,
      start: startDate,
      end: endDate,
    });

    fetch(`/api/crypto/history?${params.toString()}`, { signal: controller.signal })
      .then(async (res) => {
        const body = (await res.json()) as { points?: PricePoint[]; error?: string };
        if (!res.ok) {
          throw new Error(body.error || 'Unable to load historical data right now.');
        }
        return body.points ?? [];
      })
      .then((data) => {
        setPoints(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setErrorMsg(
          err instanceof Error ? err.message : 'Unable to reach historical data service.'
        );
        setPoints([]);
        setLoading(false);
      });

    return () => controller.abort();
  }, [selectedCoinId, startDate, endDate, retryCounter]);

  const selectedCoin = useMemo(
    () => COINS.find((c) => c.id === selectedCoinId) ?? COINS[0],
    [selectedCoinId]
  );

  const filteredCoins = useMemo(() => {
    const q = coinSearch.trim().toLowerCase();
    if (!q) return COINS;
    return COINS.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.symbol.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    );
  }, [coinSearch]);

  const applyQuickRange = (days: number) => {
    const end = bounds.maxDate;
    const start = days >= 365 ? bounds.minDate : subtractDaysFromIso(end, days, bounds.minDate);
    setStartDate(start);
    setEndDate(end);
  };

  const summaryStats = useMemo(() => {
    if (points.length === 0) return null;
    let minPoint = points[0];
    let maxPoint = points[0];
    for (const p of points) {
      if (p.priceGbp < minPoint.priceGbp) minPoint = p;
      if (p.priceGbp > maxPoint.priceGbp) maxPoint = p;
    }
    const swingPct =
      minPoint.priceGbp > 0
        ? ((maxPoint.priceGbp - minPoint.priceGbp) / minPoint.priceGbp) * 100
        : 0;

    return { minPoint, maxPoint, swingPct };
  }, [points]);

  const chartWidth = 820;
  const chartHeight = 290;
  const padLeft = 74;
  const padRight = 24;
  const padTop = 24;
  const padBottom = 42;
  const innerWidth = chartWidth - padLeft - padRight;
  const innerHeight = chartHeight - padTop - padBottom;

  const chartGeometry = useMemo(() => {
    if (points.length < 2) return null;
    const prices = points.map((p) => p.priceGbp);
    const minVal = Math.min(...prices);
    const maxVal = Math.max(...prices);
    const span = maxVal - minVal || Math.max(minVal * 0.05, 0.01);
    const yMin = Math.max(0, minVal - span * 0.08);
    const yMax = maxVal + span * 0.08;
    const ySpan = yMax - yMin || 1;

    const coords = points.map((p, idx) => {
      const x = padLeft + (idx / (points.length - 1)) * innerWidth;
      const y = padTop + innerHeight - ((p.priceGbp - yMin) / ySpan) * innerHeight;
      return { x, y, point: p };
    });

    const linePath = coords
      .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
      .join(' ');
    const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(1)} ${(
      padTop + innerHeight
    ).toFixed(1)} L ${coords[0].x.toFixed(1)} ${(padTop + innerHeight).toFixed(1)} Z`;

    const yTicks = [0, 0.5, 1].map((ratio) => {
      const val = yMin + ratio * ySpan;
      const y = padTop + innerHeight - ratio * innerHeight;
      return { val, y };
    });

    return { coords, linePath, areaPath, yTicks };
  }, [points, innerWidth, innerHeight]);

  const activePoint =
    hoverIndex !== null && chartGeometry?.coords[hoverIndex]
      ? chartGeometry.coords[hoverIndex]
      : null;

  return (
    <section
      id="price-sandbox"
      className="rounded-2xl border border-[#E7E3DC] bg-white p-6 sm:p-8 space-y-6 shadow-[0_1px_2px_rgba(28,25,23,0.04)]"
    >
      <div>
        <p className="text-xs font-semibold text-[#047857]">Safe Historical Data Sandbox</p>
        <h2 className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
          See real GBP (£) price swings over the past year
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
          Pick any of the 20 example coins from Module 3 to inspect how its price moved in pounds
          sterling over a chosen date window. Educational history only—never a buying signal.
        </p>
      </div>

      {/* Controls Bar */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="md:col-span-4 relative" ref={dropdownRef}>
          <label className="block text-xs font-semibold text-stone-700">
            Choose a cryptocurrency (20 examples)
          </label>
          <button
            type="button"
            onClick={() => setDropdownOpen((o) => !o)}
            aria-expanded={dropdownOpen}
            aria-haspopup="listbox"
            className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-3.5 py-2.5 text-left text-sm font-medium text-[#1C1917] hover:border-stone-300"
          >
            <span className="truncate">
              {selectedCoin.name}{' '}
              <span className="font-mono text-xs text-stone-500">({selectedCoin.symbol})</span>
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 text-stone-500" aria-hidden="true" />
          </button>

          {dropdownOpen && (
            <div className="absolute left-0 right-0 z-30 mt-1.5 rounded-xl border border-[#E7E3DC] bg-white shadow-xl">
              <div className="border-b border-[#E7E3DC] p-2.5">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-stone-400"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={coinSearch}
                    onChange={(e) => setCoinSearch(e.target.value)}
                    placeholder="Search name or symbol..."
                    aria-label="Search cryptocurrency list"
                    className="w-full rounded-md border border-[#E7E3DC] bg-[#FAF8F5] py-1.5 pl-8 pr-3 text-xs text-[#1C1917] focus:border-[#047857] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
              <ul role="listbox" aria-label="Cryptocurrency options" className="max-h-60 overflow-y-auto py-1">
                {filteredCoins.length === 0 ? (
                  <li className="px-4 py-3 text-xs text-stone-500">No matching coins found.</li>
                ) : (
                  filteredCoins.map((coin) => {
                    const active = coin.id === selectedCoinId;
                    return (
                      <li key={coin.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={active}
                          onClick={() => {
                            onSelectCoinId(coin.id);
                            setDropdownOpen(false);
                            setCoinSearch('');
                          }}
                          className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm transition-colors ${
                            active
                              ? 'bg-[#ECFDF5] font-semibold text-[#047857]'
                              : 'text-stone-700 hover:bg-[#FAF8F5]'
                          }`}
                        >
                          <span>{coin.name}</span>
                          <span className="font-mono text-xs text-stone-500">{coin.symbol}</span>
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
            </div>
          )}
        </div>

        <div className="md:col-span-4 grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="sandbox-start-date" className="block text-xs font-semibold text-stone-700">
              Start ({formatIsoToUkDate(startDate)})
            </label>
            <input
              id="sandbox-start-date"
              type="date"
              value={startDate}
              min={bounds.minDate}
              max={endDate}
              onChange={(e) => {
                const val = e.target.value;
                if (val >= bounds.minDate && val <= endDate) setStartDate(val);
              }}
              className="mt-1.5 w-full rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-3 py-2 text-xs font-medium text-[#1C1917] tabular-nums focus:border-[#047857] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="sandbox-end-date" className="block text-xs font-semibold text-stone-700">
              End ({formatIsoToUkDate(endDate)})
            </label>
            <input
              id="sandbox-end-date"
              type="date"
              value={endDate}
              min={startDate}
              max={bounds.maxDate}
              onChange={(e) => {
                const val = e.target.value;
                if (val >= startDate && val <= bounds.maxDate) setEndDate(val);
              }}
              className="mt-1.5 w-full rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] px-3 py-2 text-xs font-medium text-[#1C1917] tabular-nums focus:border-[#047857] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="md:col-span-4">
          <span className="block text-xs font-semibold text-stone-700">Quick ranges</span>
          <div className="mt-1.5 flex items-center gap-1 rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] p-1">
            {[
              { label: 'Last 30 Days', days: 30 },
              { label: 'Last 90 Days', days: 90 },
              { label: 'Last 1 Year', days: 365 },
            ].map((btn) => {
              const expectedStart =
                btn.days >= 365
                  ? bounds.minDate
                  : subtractDaysFromIso(bounds.maxDate, btn.days, bounds.minDate);
              const isSelected = startDate === expectedStart && endDate === bounds.maxDate;
              return (
                <button
                  key={btn.label}
                  type="button"
                  onClick={() => applyQuickRange(btn.days)}
                  className={`flex-1 rounded-md px-2 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#047857] text-white'
                      : 'text-stone-700 hover:bg-white hover:text-[#1C1917]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quiet 3-Stat Callout Strip */}
      {summaryStats && (
        <div className="grid grid-cols-1 gap-4 border-y border-[#F0ECE4] py-4 sm:grid-cols-3">
          <div>
            <p className="text-xs text-stone-500">Highest in this window</p>
            <p className="mt-0.5 font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
              {formatGbp(summaryStats.maxPoint.priceGbp)}{' '}
              <span className="font-sans text-xs font-normal text-stone-500">
                on {formatTimestampToUkDate(summaryStats.maxPoint.timestamp)}
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500">Lowest in this window</p>
            <p className="mt-0.5 font-mono text-lg font-semibold text-[#1C1917] tabular-nums">
              {formatGbp(summaryStats.minPoint.priceGbp)}{' '}
              <span className="font-sans text-xs font-normal text-stone-500">
                on {formatTimestampToUkDate(summaryStats.minPoint.timestamp)}
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-500">Low-to-high swing</p>
            <p className="mt-0.5 font-mono text-lg font-semibold text-[#047857] tabular-nums">
              {summaryStats.swingPct.toFixed(1)}%{' '}
              <span className="font-sans text-xs font-normal text-stone-500">
                range difference
              </span>
            </p>
          </div>
        </div>
      )}

      {/* Full-Width GBP Chart */}
      <div>
        <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
          <span className="font-semibold text-[#1C1917]">
            {selectedCoin.name} ({selectedCoin.symbol}) · {formatIsoToUkDate(startDate)} to{' '}
            {formatIsoToUkDate(endDate)}
          </span>
          {activePoint ? (
            <span className="font-mono font-semibold text-[#047857] tabular-nums">
              {formatTimestampToUkDate(activePoint.point.timestamp)}:{' '}
              {formatGbp(activePoint.point.priceGbp)}
            </span>
          ) : (
            points.length > 0 && (
              <span className="text-stone-500">Move across the line to see daily GBP prices</span>
            )
          )}
        </div>

        {loading ? (
          <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] text-center">
            <RefreshCw className="h-6 w-6 animate-spin text-[#047857]" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium text-stone-700">
              Loading historical GBP prices...
            </p>
          </div>
        ) : errorMsg ? (
          <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-rose-200 bg-rose-50/70 p-6 text-center">
            <AlertCircle className="h-6 w-6 text-rose-700" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-rose-950">
              Could not load chart data right now
            </p>
            <p className="mt-1 max-w-md text-xs text-rose-900">{errorMsg}</p>
            <button
              type="button"
              onClick={() => setRetryCounter((c) => c + 1)}
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-4 py-2 text-xs font-semibold text-rose-900 hover:bg-rose-50"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Try Again
            </button>
          </div>
        ) : chartGeometry ? (
          <div className="rounded-xl border border-[#E7E3DC] bg-[#FAF8F5] p-3">
            <svg
              viewBox={`0 0 ${chartWidth} ${chartHeight}`}
              className="h-auto w-full select-none"
              role="img"
              aria-label={`Line chart showing ${selectedCoin.name} historical price in GBP from ${formatIsoToUkDate(
                startDate
              )} to ${formatIsoToUkDate(endDate)}`}
              onMouseLeave={() => setHoverIndex(null)}
            >
              <defs>
                <linearGradient id="gbpAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#047857" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#047857" stopOpacity="0.01" />
                </linearGradient>
              </defs>

              {chartGeometry.yTicks.map((tick, i) => (
                <g key={i}>
                  <line
                    x1={padLeft}
                    y1={tick.y}
                    x2={chartWidth - padRight}
                    y2={tick.y}
                    stroke="#E7E3DC"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={padLeft - 8}
                    y={tick.y + 4}
                    textAnchor="end"
                    className="fill-stone-500 font-mono text-[11px]"
                  >
                    {formatGbp(tick.val)}
                  </text>
                </g>
              ))}

              <path d={chartGeometry.areaPath} fill="url(#gbpAreaGrad)" />
              <path
                d={chartGeometry.linePath}
                fill="none"
                stroke="#047857"
                strokeWidth="2.25"
                strokeLinejoin="round"
                strokeLinecap="round"
              />

              <text
                x={padLeft}
                y={chartHeight - 12}
                textAnchor="start"
                className="fill-stone-500 font-mono text-[11px]"
              >
                {formatTimestampToUkDate(points[0].timestamp)}
              </text>
              <text
                x={padLeft + innerWidth / 2}
                y={chartHeight - 12}
                textAnchor="middle"
                className="fill-stone-500 font-mono text-[11px]"
              >
                {formatTimestampToUkDate(points[Math.floor(points.length / 2)].timestamp)}
              </text>
              <text
                x={chartWidth - padRight}
                y={chartHeight - 12}
                textAnchor="end"
                className="fill-stone-500 font-mono text-[11px]"
              >
                {formatTimestampToUkDate(points[points.length - 1].timestamp)}
              </text>

              {activePoint && (
                <g>
                  <line
                    x1={activePoint.x}
                    y1={padTop}
                    x2={activePoint.x}
                    y2={padTop + innerHeight}
                    stroke="#047857"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={activePoint.x}
                    cy={activePoint.y}
                    r="5"
                    fill="#047857"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                  />
                </g>
              )}

              <rect
                x={padLeft}
                y={padTop}
                width={innerWidth}
                height={innerHeight}
                fill="transparent"
                onMouseMove={(e) => {
                  const svg = e.currentTarget.ownerSVGElement;
                  if (!svg) return;
                  const rect = svg.getBoundingClientRect();
                  const relX = ((e.clientX - rect.left) / rect.width) * chartWidth - padLeft;
                  const ratio = Math.min(1, Math.max(0, relX / innerWidth));
                  const idx = Math.round(ratio * (points.length - 1));
                  setHoverIndex(idx);
                }}
              />
            </svg>
          </div>
        ) : null}

        {/* Note + Clickable CoinGecko Link Directly Below Chart */}
        <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-stone-500">
          <p className="flex items-start gap-2">
            <Calendar className="mt-0.5 h-3.5 w-3.5 shrink-0 text-stone-400" aria-hidden="true" />
            <span>
              Older dates are disabled because CoinGecko&apos;s free public API covers the past 365
              days up to the latest completed day ({formatIsoToUkDate(bounds.minDate)} to{' '}
              {formatIsoToUkDate(bounds.maxDate)}).
            </span>
          </p>
          <a
            href="https://www.coingecko.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#047857] underline decoration-emerald-300 underline-offset-4 hover:text-[#065F46] whitespace-nowrap shrink-0"
          >
            Data provided by CoinGecko
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
