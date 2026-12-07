import { useEffect, useState } from 'react';
import { CheckCircle2, Target, Sparkles } from 'lucide-react';

export interface LabMission {
  id: string;
  title: string;
  hint: string;
  isMetNow: boolean;
}

interface LabMissionChecklistProps {
  missions: LabMission[];
  onAllComplete?: () => void;
}

export function LabMissionChecklist({ missions, onAllComplete }: LabMissionChecklistProps) {
  const [achievedIds, setAchievedIds] = useState<string[]>([]);
  const [notifiedAll, setNotifiedAll] = useState(false);

  useEffect(() => {
    const newlyMet = missions.filter((m) => m.isMetNow && !achievedIds.includes(m.id)).map((m) => m.id);
    if (newlyMet.length > 0) {
      setAchievedIds((prev) => Array.from(new Set([...prev, ...newlyMet])));
    }
  }, [missions, achievedIds]);

  const allDone = missions.length > 0 && missions.every((m) => achievedIds.includes(m.id));

  useEffect(() => {
    if (allDone && !notifiedAll) {
      setNotifiedAll(true);
      onAllComplete?.();
    }
  }, [allDone, notifiedAll, onAllComplete]);

  return (
    <section className="rounded-lg border border-[var(--accent-primary)]/30 bg-[var(--accent-primary-soft)]/70 p-4">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-primary)]">
          <Target className="h-4 w-4" aria-hidden="true" />
          動手破關任務（親手調出這兩個反直覺現象就過關！）
        </div>
        <span className="font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
          已完成 {achievedIds.length} / {missions.length}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {missions.map((m, idx) => {
          const done = achievedIds.includes(m.id);
          return (
            <div
              key={m.id}
              className={`rounded-md border p-3 transition ${
                done
                  ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
              }`}
            >
              <div className="flex items-start gap-2">
                {done ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]" aria-hidden="true" />
                ) : (
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-[var(--accent-primary)] font-mono-tech text-[10px] font-bold text-[var(--accent-primary)]">
                    {idx + 1}
                  </span>
                )}
                <div>
                  <div
                    className={`text-xs font-bold leading-snug ${
                      done ? 'text-[var(--accent-sage)]' : 'text-[var(--ink-primary)]'
                    }`}
                  >
                    {m.title} {done ? '· 達成！' : ''}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--ink-secondary)]">{m.hint}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {allDone && (
        <div className="mt-3 flex items-center gap-1.5 rounded bg-[var(--accent-sage)] px-3 py-1.5 text-xs font-semibold text-white">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          太棒了！這座實驗室的兩個關鍵現象你都親手調出來了，已自動幫你記錄完成！
        </div>
      )}
    </section>
  );
}
