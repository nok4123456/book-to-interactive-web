import { Compass, CheckCircle2 } from 'lucide-react';
import { ActiveView, DilemmaItem } from '../types/curriculum';

interface DilemmaCardProps {
  dilemma: DilemmaItem;
  selectedOptionId?: string;
  onSelect: (optionId: string) => void;
  onOpenProfile: (view: ActiveView) => void;
}

export function DilemmaCard({ dilemma, selectedOptionId, onSelect, onOpenProfile }: DilemmaCardProps) {
  const picked = dilemma.options.find((o) => o.id === selectedOptionId);

  return (
    <section className="rounded-lg border-2 border-[var(--accent-brass)]/45 bg-[var(--accent-brass-soft)]/65 p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--accent-brass)]">
          <Compass className="h-4 w-4" aria-hidden="true" />
          換你表態：這題沒有標準答案
        </span>
        {picked && (
          <span className="inline-flex items-center gap-1 rounded bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-sage)]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            已收錄至你的烏托邦檔案
          </span>
        )}
      </div>

      <p className="mt-2 text-xs text-[var(--ink-secondary)]">{dilemma.context}</p>
      <h3 className="font-serif-tc mt-1 text-base font-bold leading-relaxed text-[var(--ink-primary)]">
        {dilemma.prompt}
      </h3>

      <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {dilemma.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(opt.id)}
              className={`rounded-md border p-3.5 text-left transition ${
                isSelected
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white shadow-sm'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]'
              }`}
            >
              <div className="text-sm font-bold leading-snug">{opt.label}</div>
              <p className={`mt-1 text-xs leading-relaxed ${isSelected ? 'text-slate-100' : 'text-[var(--ink-secondary)]'}`}>
                {opt.desc}
              </p>
            </button>
          );
        })}
      </div>

      {picked && (
        <div className="mt-3.5 flex flex-col gap-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            <strong className="text-[var(--accent-primary)]">你的選擇解讀：</strong>
            {picked.reaction}
          </div>
          <button
            type="button"
            onClick={() => onOpenProfile({ type: 'profile' })}
            className="shrink-0 rounded border border-[var(--accent-primary)] px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-primary)] hover:bg-[var(--accent-primary-soft)]"
          >
            看我的價值光譜 →
          </button>
        </div>
      )}
    </section>
  );
}
