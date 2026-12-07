import { ArrowLeft, ArrowRight, CheckCircle2, Flame, Sparkles } from 'lucide-react';
import { ActiveView, DayId } from '../types/curriculum';
import { getBookFablesByDay, getBookNextStep, getBookPrevStep, useActiveBook } from '../context/BookContext';
import { RichTermText } from './RichTermText';

interface FableEpisodeViewProps {
  dayId: DayId;
  isCompleted: boolean;
  onMarkComplete: () => void;
  onNavigate: (view: ActiveView) => void;
}

export function FableEpisodeView({
  dayId,
  isCompleted,
  onMarkComplete,
  onNavigate,
}: FableEpisodeViewProps) {
  const book = useActiveBook();
  const day = book.days.find((d) => d.id === dayId)!;
  const episodes = getBookFablesByDay(book, dayId);
  const currentView: ActiveView = { type: 'fable-day', dayId };
  const prevStep = getBookPrevStep(book, currentView);
  const nextStep = getBookNextStep(book, currentView);
  const isFeodor = episodes[0]?.series === 'feodor';

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-8">
      <header className="mb-6 border-b border-[var(--border-subtle)] pb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
          <span
            className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-semibold text-white ${
              isFeodor ? 'bg-[var(--accent-brass)]' : 'bg-[var(--accent-primary)]'
            }`}
          >
            {isFeodor ? <Sparkles className="h-3.5 w-3.5" /> : <Flame className="h-3.5 w-3.5" />}
            {day.weekdayZh}睡前故事彩蛋
          </span>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 rounded bg-[var(--accent-sage-soft)] px-2.5 py-1 font-semibold text-[var(--accent-sage)]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              已讀完
            </span>
          )}
        </div>
        <h1 className="font-serif-tc text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
          {isFeodor ? `小狐狸的森林來信（${day.weekdayZh}）` : '星期五壓軸寓言：《電暖器的升華》全三集'}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          恭喜搞定{day.weekdayZh}的課文、實驗跟測驗！下課後放鬆一下，來看一段精彩寓言，用故事角度回味今天剛學的道理。
        </p>
      </header>

      <div className="space-y-6">
        {episodes.map((ep) => (
          <section
            key={ep.id}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6"
          >
            <div className="font-mono-tech text-xs font-semibold text-[var(--accent-brass)]">{ep.epistleLabel}</div>
            <h2 className="font-serif-tc mt-1.5 text-xl font-bold text-[var(--ink-primary)]">{ep.title}</h2>
            <p className="mt-3 text-[15px] leading-[1.85] text-[var(--ink-primary)]">
              <RichTermText text={ep.summary} />
            </p>

            <div className="mt-4 rounded-md border-l-4 border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]">
              <strong className="text-[var(--accent-primary)]">跟今天上課有什麼關係？</strong>
              <RichTermText text={ep.philosophicalMirror} />
            </div>

            <ul className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3.5">
              {ep.keyTakeaways.map((t) => (
                <li key={t} className="flex items-start gap-2 text-xs text-[var(--ink-secondary)]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-brass)]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <footer className="mt-10 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {prevStep && (
            <button
              type="button"
              onClick={() => onNavigate(prevStep.view)}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              回上一站
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!isCompleted && (
            <button
              type="button"
              onClick={onMarkComplete}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-sage)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-sage)] hover:bg-[var(--accent-sage-soft)]"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              標記故事已看
            </button>
          )}
          {nextStep && (
            <button
              type="button"
              onClick={() => {
                if (!isCompleted) onMarkComplete();
                onNavigate(nextStep.view);
              }}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-primary-hover)]"
            >
              <span>故事看完，前往：{nextStep.label}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
