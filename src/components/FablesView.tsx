import { useState } from 'react';
import { Sparkles, Flame } from 'lucide-react';
import { useActiveBook } from '../context/BookContext';

export function FablesView() {
  const book = useActiveBook();
  const [series, setSeries] = useState<'all' | 'feodor' | 'thermorex'>('all');

  const episodes = book.fables.filter((ep) => series === 'all' || ep.series === series);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
      <header className="mb-6 border-b border-[var(--border-subtle)] pb-6">
        <span className="font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-brass)] uppercase">
          ALLEGORIES & INSIDE VIEW
        </span>
        <h1 className="font-serif-tc mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
          兩篇超好讀的寓言：《小狐狸》與《電暖器》
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          光講哲學太乾，我們穿插了兩篇故事：一隻想拯救森林的小狐狸，跟一台繼承千億遺產的電暖器。
          這裡一次收齊兩條故事線的完整劇情，並點出每一段背後對應的核心思考。
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {(
            [
              ['all', '全部寓言（7 幕完整脈絡）'],
              ['feodor', '狐狸費奧多爾書信集（週一至週四）'],
              ['thermorex', 'ThermoRex 的升華（週五壓軸）'],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSeries(key)}
              className={`rounded-md border px-3.5 py-2 text-xs font-semibold transition ${
                series === key
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      <div className="space-y-6">
        {episodes.map((ep) => {
          const isFeodor = ep.series === 'feodor';
          return (
            <article
              key={ep.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={`inline-flex items-center gap-1 rounded px-2.5 py-0.5 font-semibold text-white ${
                    isFeodor ? 'bg-[var(--accent-brass)]' : 'bg-[var(--accent-primary)]'
                  }`}
                >
                  {isFeodor ? <Sparkles className="h-3.5 w-3.5" /> : <Flame className="h-3.5 w-3.5" />}
                  {isFeodor ? '狐狸費奧多爾' : 'ThermoRex 的升華'}
                </span>
                <span className="font-mono-tech font-semibold text-[var(--ink-muted)]">{ep.epistleLabel}</span>
              </div>

              <h2 className="font-serif-tc mt-2.5 text-xl font-bold text-[var(--ink-primary)]">{ep.title}</h2>

              <p className="mt-3 text-sm leading-[1.85] text-[var(--ink-primary)]">{ep.summary}</p>

              <div className="mt-4 rounded-md border-l-4 border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                <strong className="text-[var(--accent-primary)]">這段故事對應今天哪個道理？</strong>
                {ep.philosophicalMirror}
              </div>

              <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3.5">
                {ep.keyTakeaways.map((t) => (
                  <li key={t} className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-brass)]" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
