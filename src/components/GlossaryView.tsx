import { useState, useMemo, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useActiveBook } from '../context/BookContext';

export function GlossaryView() {
  const book = useActiveBook();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('全部');
  const [dayFilter, setDayFilter] = useState<string>('all');

  useEffect(() => {
    setQuery('');
    setCategory('全部');
    setDayFilter('all');
  }, [book.id]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(book.glossary.map((g) => g.category)));
    return ['全部', ...unique];
  }, [book.glossary]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return book.glossary.filter((item) => {
      if (category !== '全部' && item.category !== category) return false;
      if (dayFilter !== 'all' && item.dayId !== dayFilter) return false;
      if (!q) return true;
      return (
        item.termZh.toLowerCase().includes(q) ||
        item.termEn.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
      );
    });
  }, [book.glossary, query, category, dayFilter]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
      <header className="mb-6 border-b border-[var(--border-subtle)] pb-6">
        <span className="font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-brass)] uppercase">
          GLOSSARY · {book.glossary.length} CORE CONCEPTS
        </span>
        <h1 className="font-serif-tc mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
          課程白話名詞表（中英對照）
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
          忘記某個名詞什麼意思時隨時來查，全部用大白話講清楚，不甩文謅謅的術語。
        </p>
      </header>

      {/* Filters */}
      <div className="mb-6 space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋中英文術語或解釋"
              aria-label="搜尋核心概念辭典"
              className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] py-2 pr-3 pl-9 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent-primary)] focus:outline-none"
            />
          </div>
          <select
            value={dayFilter}
            onChange={(e) => setDayFilter(e.target.value)}
            aria-label="依單元篩選"
            className="rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-2 text-xs font-semibold text-[var(--ink-primary)]"
          >
            <option value="all">全部單元</option>
            {book.days.filter((d) => book.glossary.some((g) => g.dayId === d.id)).map((d) => (
              <option key={d.id} value={d.id}>
                {d.weekdayZh}（{d.weekdayEn}）
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md border px-2.5 py-1 text-xs font-medium transition ${
                category === cat
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div role="status" className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-12 text-center">
          <p className="text-sm font-semibold text-[var(--ink-primary)]">找不到符合條件的詞條</p>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">請試著清除搜尋字或切換分類條件。</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const day = book.days.find((d) => d.id === item.dayId);
            return (
              <article
                key={item.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 transition hover:border-[var(--border-strong)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-semibold text-[var(--ink-secondary)]">
                    {item.category}
                  </span>
                  <span className="font-mono-tech text-[10px] font-semibold text-[var(--accent-brass)]">
                    {day?.weekdayZh} · {day?.weekdayEn}
                  </span>
                </div>
                <h2 className="font-serif-tc mt-2 text-base font-bold text-[var(--ink-primary)]">{item.termZh}</h2>
                <div className="font-mono-tech text-xs text-[var(--accent-primary)]">{item.termEn}</div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">{item.definition}</p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
