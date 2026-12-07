import { Compass, Sparkles } from 'lucide-react';
import { ActiveView } from '../types/curriculum';
import { useActiveBook } from '../context/BookContext';

interface ProfileViewProps {
  dilemmaChoices: Record<string, string>;
  onSelectDilemma: (dilemmaId: string, optionId: string) => void;
  onNavigate: (view: ActiveView) => void;
}

export function ProfileView({ dilemmaChoices, onSelectDilemma }: ProfileViewProps) {
  const book = useActiveBook();
  if (!book.profileConfig) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center text-sm text-[var(--ink-secondary)]">
        本書尚未設定個人立場光譜。
      </div>
    );
  }
  const profile = book.profileConfig.computeProfile(dilemmaChoices);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-8">
      <header className="mb-6 border-b border-[var(--border-subtle)] pb-6">
        <span className="font-mono-tech text-xs font-bold tracking-wider text-[var(--accent-brass)]">
          VALUE PROFILE · {profile.answeredCount} / {profile.totalCount} 題已表態
        </span>
        <h1 className="font-serif-tc mt-1 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
          {book.profileConfig.pageTitle}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {book.profileConfig.pageSubtitle}
        </p>
      </header>

      {/* Archetype & 4-Axis Spectrum Card */}
      <section className="mb-8 rounded-lg bg-[var(--bg-observatory)] p-6 text-[var(--ink-inverse)]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-300">
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          你的思想輪廓
        </div>
        <h2 className="font-serif-tc mt-2 text-2xl font-bold text-white">{profile.archetypeTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-200">{profile.archetypeSummary}</p>
        <div className="mt-3 inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/5 px-3 py-1 text-xs text-amber-200">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          {book.profileConfig.twinLabel}：{profile.bookTwin}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
          {profile.axes.map((axis) => (
            <div key={axis.key} className="rounded-md border border-white/10 bg-[var(--bg-observatory-elevated)] p-3.5">
              <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                <span className={axis.percent < 50 ? 'text-amber-300' : 'text-slate-300'}>{axis.leftLabel}</span>
                <span className={axis.percent > 50 ? 'text-teal-300' : 'text-slate-300'}>{axis.rightLabel}</span>
              </div>
              <div className="relative h-2.5 w-full rounded-full bg-slate-700">
                <div className="absolute top-0 left-1/2 h-2.5 w-0.5 -translate-x-1/2 bg-white/30" />
                <div
                  className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-slate-900 bg-amber-400 transition-all duration-300"
                  style={{ left: `${axis.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Dilemmas List (can answer or change anytime) */}
      <section className="space-y-4">
        <h2 className="font-serif-tc text-xl font-bold text-[var(--ink-primary)]">
          全書核心立場選擇題（隨時可以來改選看看光譜怎麼變）
        </h2>
        {book.dilemmas.map((d, idx) => {
          const day = book.days.find((m) => m.id === d.dayId);
          const pickedId = dilemmaChoices[d.id];
          const pickedOpt = d.options.find((o) => o.id === pickedId);
          return (
            <article
              key={d.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-tech font-bold text-[var(--accent-primary)]">
                  第 {idx + 1} 題 · {day?.weekdayZh}
                </span>
                <span className="text-[var(--ink-muted)]">{d.context}</span>
              </div>
              <h3 className="font-serif-tc mt-2 text-base font-bold text-[var(--ink-primary)]">{d.prompt}</h3>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {d.options.map((opt) => {
                  const selected = pickedId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => onSelectDilemma(d.id, opt.id)}
                      className={`rounded-md border p-3 text-left transition ${
                        selected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]'
                      }`}
                    >
                      <div className="text-xs font-bold">{opt.label}</div>
                      <p className={`mt-1 text-[11px] leading-relaxed ${selected ? 'text-slate-100' : 'text-[var(--ink-secondary)]'}`}>
                        {opt.desc}
                      </p>
                    </button>
                  );
                })}
              </div>

              {pickedOpt && (
                <p className="mt-3 rounded bg-[var(--bg-subtle)] px-3 py-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <strong className="text-[var(--accent-primary)]">解讀：</strong>
                  {pickedOpt.reaction}
                </p>
              )}
            </article>
          );
        })}
      </section>
    </div>
  );
}
