import { useMemo, useState } from 'react';
import { BookOpen, Search, X } from 'lucide-react';
import { GLOSSARY_TERMS, type GlossaryTerm } from '../data/glossary';

interface GlossaryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CATEGORIES: Array<'All' | GlossaryTerm['category']> = [
  'All',
  'Core Concepts',
  'Wallets & Security',
  'Market Terms',
  'UK & AI Safety',
];

export function GlossaryDrawer({ isOpen, onClose }: GlossaryDrawerProps) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | GlossaryTerm['category']>('All');

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !q || item.term.toLowerCase().includes(q) || item.definition.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, selectedCategory]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-900/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="jargon-buster-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#E7E3DC] bg-[#FAF8F5] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-[#E7E3DC] bg-white px-6 py-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium text-[#047857]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Quick Reference</span>
            </div>
            <h2 id="jargon-buster-title" className="mt-1 font-display text-2xl font-semibold text-[#1C1917]">
              Jargon Buster
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Everyday definitions with zero hype or technical clutter.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E7E3DC] bg-white text-stone-600 transition-colors hover:bg-[#F5F2EC] hover:text-[#1C1917] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
            aria-label="Close Jargon Buster glossary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-[#E7E3DC] bg-white px-6 py-4 space-y-3">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search terms (e.g. FSCS, seed phrase, volatility)..."
              aria-label="Search glossary terms"
              className="w-full rounded-lg border border-[#E7E3DC] bg-[#FAF8F5] py-2.5 pl-10 pr-4 text-sm text-[#1C1917] placeholder:text-stone-400 focus:border-[#047857] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter glossary by topic">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#047857] ${
                    active
                      ? 'bg-[#047857] text-white'
                      : 'bg-[#F2EFE8] text-stone-700 hover:bg-[#E7E3DC] hover:text-[#1C1917]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-3">
          {filteredTerms.length === 0 ? (
            <div className="rounded-xl border border-[#E7E3DC] bg-white p-6 text-center">
              <p className="text-sm font-medium text-[#1C1917]">No matching terms found</p>
              <p className="mt-1 text-sm text-stone-500">
                Try clearing your search or choosing &ldquo;All&rdquo; categories.
              </p>
            </div>
          ) : (
            filteredTerms.map((item) => (
              <article
                key={item.term}
                className="rounded-xl border border-[#E7E3DC] bg-white p-4 transition-colors"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-base font-semibold text-[#1C1917]">{item.term}</h3>
                  <span className="text-xs text-stone-500 whitespace-nowrap shrink-0">
                    {item.category}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{item.definition}</p>
              </article>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
