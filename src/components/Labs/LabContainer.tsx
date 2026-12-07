import React from 'react';
import { CheckCircle2, FlaskConical, ArrowRight, ArrowLeft } from 'lucide-react';
import { ActiveView, DayMeta } from '../../types/curriculum';
import { getBookNextStep, getBookPrevStep, useActiveBook } from '../../context/BookContext';

interface LabContainerProps {
  day: DayMeta;
  labId: string;
  title: string;
  subtitle: string;
  isCompleted: boolean;
  onComplete: () => void;
  currentView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  children: React.ReactNode;
}

export function LabContainer({
  day,
  title,
  subtitle,
  isCompleted,
  onComplete,
  currentView,
  onNavigate,
  children,
}: LabContainerProps) {
  const book = useActiveBook();
  const prevStep = getBookPrevStep(book, currentView);
  const nextStep = getBookNextStep(book, currentView);

  return (
    <article className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
      <header className="mb-6 border-b border-[var(--border-subtle)] pb-6">
        <div className="mb-3 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide">
          <span className="inline-flex items-center gap-1.5 rounded border border-[var(--accent-primary)]/25 bg-[var(--accent-primary-soft)] px-2.5 py-1 text-[var(--accent-primary)]">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            動手玩實驗室
          </span>
          <span className="font-mono-tech text-[var(--ink-muted)]">
            {day.weekdayZh}
          </span>
          {isCompleted && (
            <span className="inline-flex items-center gap-1 rounded bg-[var(--accent-sage-soft)] px-2.5 py-1 text-[var(--accent-sage)]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              已過關
            </span>
          )}
        </div>
        <h1 className="font-serif-tc text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl">
          {title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
          {subtitle}
        </p>
      </header>

      <div className="space-y-6">{children}</div>

      <footer className="mt-10 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          {prevStep && (
            <button
              type="button"
              onClick={() => onNavigate(prevStep.view)}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition hover:bg-[var(--bg-subtle)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              返回上一節
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {!isCompleted ? (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-sage)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              標記實驗室已完成
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-sage)]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              已記錄至學習進度
            </span>
          )}

          {nextStep && (
            <button
              type="button"
              onClick={() => {
                if (!isCompleted) onComplete();
                onNavigate(nextStep.view);
              }}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-hover)]"
            >
              前往：{nextStep.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </footer>
    </article>
  );
}
