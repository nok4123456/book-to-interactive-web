import { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Layers,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { ActiveView, LessonBlock, LessonUnit } from '../types/curriculum';
import {
  getBookDilemmaByDay,
  getBookNextStep,
  getBookPrevStep,
  useActiveBook,
} from '../context/BookContext';
import { RichTermText } from './RichTermText';
import { DilemmaCard } from './DilemmaCard';
import { shuffleQuestionOptions } from '../lib/textHelpers';

interface LessonViewProps {
  lesson: LessonUnit;
  isCompleted: boolean;
  quickCheckSolved: boolean;
  readingMode: 'steps' | 'full';
  dilemmaChoices: Record<string, string>;
  onChangeReadingMode: (mode: 'steps' | 'full') => void;
  onSelectDilemma: (dilemmaId: string, optionId: string) => void;
  onMarkComplete: () => void;
  onQuickCheckSolved: () => void;
  onNavigate: (view: ActiveView) => void;
}

export function LessonView({
  lesson,
  isCompleted,
  quickCheckSolved,
  readingMode,
  dilemmaChoices,
  onChangeReadingMode,
  onSelectDilemma,
  onMarkComplete,
  onQuickCheckSolved,
  onNavigate,
}: LessonViewProps) {
  const book = useActiveBook();
  const [stepIdx, setStepIdx] = useState(0);
  const [revealedBoxes, setRevealedBoxes] = useState<Record<number, boolean>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [submittedCheck, setSubmittedCheck] = useState(false);
  const [qcRetrySeed, setQcRetrySeed] = useState(0);

  // Reset local state when switching lessons
  useEffect(() => {
    setStepIdx(0);
    setRevealedBoxes({});
    setSelectedOption(null);
    setSubmittedCheck(false);
    setQcRetrySeed((s) => s + 1);
  }, [lesson.id]);

  // Shuffled inline quickCheck so option positions are never guessable
  const shuffledQuickCheck = useMemo(() => {
    void qcRetrySeed;
    if (!lesson.quickCheck) return null;
    return shuffleQuestionOptions({
      id: lesson.id,
      dayId: lesson.dayId === 'preface' ? 'day1' : lesson.dayId,
      question: lesson.quickCheck.question,
      options: lesson.quickCheck.options,
      correctIndex: lesson.quickCheck.correctIndex,
      explanation: lesson.quickCheck.explanation,
      conceptRef: lesson.title,
    });
  }, [lesson, qcRetrySeed]);

  const dayMeta = book.days.find((d) => d.id === lesson.dayId) ?? book.days[0];
  const currentView: ActiveView = { type: 'lesson', lessonId: lesson.id };
  const prevStep = getBookPrevStep(book, currentView);
  const nextStep = getBookNextStep(book, currentView);

  // Show the day's dilemma card on the final lesson of each day (where dayRecap lives)
  const dayDilemma = lesson.dayRecap ? getBookDilemmaByDay(book, lesson.dayId) : undefined;
  const activeSpineNode = lesson.spineStep
    ? book.storyline.find((n) => n.step === lesson.spineStep)
    : book.storyline.find((n) => n.dayId === lesson.dayId);

  // Step mode structure: [0: intro] + [1..blocks.length: each block] + [last: takeaway + recap + dilemma + quickCheck]
  const totalSteps = lesson.blocks.length + 2;
  const isFirstStep = stepIdx === 0;
  const isLastStep = stepIdx === totalSteps - 1;

  // Keyboard arrow navigation in Step mode
  useEffect(() => {
    if (readingMode !== 'steps') return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (e.key === 'ArrowRight' && stepIdx < totalSteps - 1) {
        setStepIdx((s) => s + 1);
        document.documentElement.scrollTop = 0;
      } else if (e.key === 'ArrowLeft' && stepIdx > 0) {
        setStepIdx((s) => s - 1);
        document.documentElement.scrollTop = 0;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [readingMode, stepIdx, totalSteps]);

  const goStep = (next: number) => {
    setStepIdx(next);
    document.documentElement.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handleSubmitQuickCheck = () => {
    if (selectedOption === null || !shuffledQuickCheck) return;
    setSubmittedCheck(true);
    if (selectedOption === shuffledQuickCheck.correctIndex) {
      onQuickCheckSolved();
    }
  };

  const renderBlock = (block: LessonBlock, idx: number) => {
    const isRevealed = Boolean(revealedBoxes[idx]);
    return (
      <section key={block.heading} className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif-tc text-xl font-bold text-[var(--ink-primary)]">{block.heading}</h2>
          {block.englishRef && (
            <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">{block.englishRef}</span>
          )}
        </div>

        {block.handoutTag && (
          <div className="inline-flex items-center gap-1.5 rounded border border-[var(--accent-brass)]/35 bg-[var(--accent-brass-soft)] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[var(--accent-brass)]">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            重點整理：{block.handoutTag}
          </div>
        )}

        <div className="space-y-3 text-[15px] leading-[1.85] text-[var(--ink-primary)]">
          {block.paragraphs.map((p, pIdx) => (
            <p key={pIdx}>
              <RichTermText text={p} />
            </p>
          ))}
        </div>

        {block.keyPoints && block.keyPoints.length > 0 && (
          <ul className="space-y-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5">
            {block.keyPoints.map((kp, kpIdx) => (
              <li key={kpIdx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-brass)]" />
                <span>
                  <RichTermText text={kp} />
                </span>
              </li>
            ))}
          </ul>
        )}

        {block.comparison && (
          <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-subtle)]">
                  <th className="px-4 py-2.5 font-semibold text-[var(--ink-secondary)]">對照重點</th>
                  <th className="px-4 py-2.5 font-semibold text-[var(--accent-primary)]">
                    {block.comparison.leftHeader}
                  </th>
                  <th className="px-4 py-2.5 font-semibold text-[var(--accent-brass)]">
                    {block.comparison.rightHeader}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                {block.comparison.rows.map((row) => (
                  <tr key={row.dimension}>
                    <td className="px-4 py-3 font-semibold text-[var(--ink-primary)]">{row.dimension}</td>
                    <td className="px-4 py-3 leading-relaxed text-[var(--ink-secondary)]">{row.left}</td>
                    <td className="px-4 py-3 leading-relaxed text-[var(--ink-secondary)]">{row.right}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {block.thoughtExperiment && (
          <div className="rounded-lg border border-[var(--accent-brass)]/40 bg-[var(--bg-subtle)] p-4 sm:p-5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--accent-brass)]">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {block.thoughtExperiment.title}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-primary)]">
              <RichTermText text={block.thoughtExperiment.prompt} />
            </p>
            <button
              type="button"
              onClick={() => setRevealedBoxes((prev) => ({ ...prev, [idx]: !prev[idx] }))}
              aria-expanded={isRevealed}
              className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-brass)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-brass)] transition hover:bg-[var(--accent-brass-soft)]"
            >
              {isRevealed ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  收起來
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  想好了，看作者怎麼拆解
                </>
              )}
            </button>
            {isRevealed && (
              <div className="mt-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]">
                <div className="font-bold text-[var(--accent-primary)]">{block.thoughtExperiment.revealTitle}</div>
                <p className="mt-1 text-[var(--ink-secondary)]">
                  <RichTermText text={block.thoughtExperiment.revealBody} />
                </p>
              </div>
            )}
          </div>
        )}
      </section>
    );
  };

  const renderOutroSection = () => (
    <div className="space-y-6">
      <section className="rounded-lg border border-[var(--accent-sage)]/35 bg-[var(--accent-sage-soft)] p-5">
        <div className="text-xs font-bold tracking-wider text-[var(--accent-sage)]">這一節只要記住這句話</div>
        <p className="font-serif-tc mt-1.5 text-base font-semibold leading-relaxed text-[var(--ink-primary)]">
          <RichTermText text={lesson.takeaway} />
        </p>
      </section>

      {lesson.dayRecap && lesson.dayRecap.length > 0 && (
        <section className="rounded-lg border-2 border-[var(--accent-primary)]/40 bg-[var(--bg-surface)] p-5">
          <div className="text-xs font-bold tracking-wide text-[var(--accent-primary)]">
            讀完{dayMeta.weekdayZh}，你只需要帶走這 3 件事
          </div>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">一句話總結：{dayMeta.bottomLine}</p>
          <ul className="mt-3 space-y-2.5">
            {lesson.dayRecap.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]" aria-hidden="true" />
                <span>
                  <RichTermText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {dayDilemma && (
        <DilemmaCard
          dilemma={dayDilemma}
          selectedOptionId={dilemmaChoices[dayDilemma.id]}
          onSelect={(optId) => onSelectDilemma(dayDilemma.id, optId)}
          onOpenProfile={onNavigate}
        />
      )}

      {shuffledQuickCheck && (
        <section className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
              先停一下，考考你有沒有看懂
            </span>
            {quickCheckSolved && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-sage)]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                已答對過
              </span>
            )}
          </div>
          <h3 className="font-serif-tc mt-2 text-base font-bold leading-relaxed text-[var(--ink-primary)]">
            {shuffledQuickCheck.original.question}
          </h3>

          <div className="mt-4 space-y-2" role="radiogroup" aria-label="即時概念小測驗選項">
            {shuffledQuickCheck.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === shuffledQuickCheck.correctIndex;
              let style = 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-primary)]';
              if (submittedCheck) {
                if (isCorrect) style = 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] font-semibold';
                else if (isSelected && !isCorrect)
                  style = 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]';
              } else if (isSelected) {
                style = 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] font-semibold';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => {
                    if (!submittedCheck) setSelectedOption(idx);
                  }}
                  className={`flex w-full items-start gap-3 rounded-md border p-3 text-left text-sm transition ${style}`}
                >
                  <span className="font-mono-tech mt-0.5 text-xs font-bold text-[var(--ink-muted)]">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="leading-relaxed text-[var(--ink-primary)]">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            {!submittedCheck ? (
              <button
                type="button"
                disabled={selectedOption === null}
                onClick={handleSubmitQuickCheck}
                className="rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[var(--accent-primary-hover)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                檢查答案
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setSubmittedCheck(false);
                  setSelectedOption(null);
                  setQcRetrySeed((s) => s + 1);
                }}
                className="rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                洗牌再答一次
              </button>
            )}
          </div>

          {submittedCheck && (
            <div
              className={`mt-4 rounded-md border-l-4 p-3.5 text-sm leading-relaxed ${
                selectedOption === shuffledQuickCheck.correctIndex
                  ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]'
                  : 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--ink-primary)]'
              }`}
            >
              <strong>{selectedOption === shuffledQuickCheck.correctIndex ? '答對了！' : '差一點！'}</strong>
              {shuffledQuickCheck.original.explanation}
            </div>
          )}
        </section>
      )}

      {lesson.bridgeTo && (
        <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-3.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
          <span className="font-bold text-[var(--accent-brass)]">接著要往哪裡走？</span>
          {lesson.bridgeTo}
        </div>
      )}
    </div>
  );

  const renderIntroHeaderContent = () => (
    <div className="space-y-4">
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
        <div className="text-[11px] font-bold tracking-wide text-[var(--accent-brass)]">
          {dayMeta.weekdayZh}整天在問的大問題：{dayMeta.bigQuestion}
        </div>
        <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
          {dayMeta.logicChain.map((stepText, idx) => {
            const isCurrent =
              (lesson.dayId === 'preface' && idx === 0) ||
              (lesson.dayId !== 'preface' && idx === lesson.order - 1);
            return (
              <div key={stepText} className="flex items-center gap-1.5">
                <span
                  className={`rounded px-2 py-1 leading-snug ${
                    isCurrent
                      ? 'bg-[var(--accent-primary)] font-bold text-white'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {stepText}
                </span>
                {idx < dayMeta.logicChain.length - 1 && (
                  <span className="font-mono-tech text-[var(--ink-muted)]" aria-hidden="true">
                    →
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {lesson.bridgeFrom && (
        <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
          <span className="font-bold text-[var(--ink-primary)]">先接上脈絡：</span>
          <RichTermText text={lesson.bridgeFrom} />
        </div>
      )}

      <div className="rounded-md border-l-4 border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] p-4">
        <div className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-[var(--accent-primary)]">
          <Lightbulb className="h-4 w-4" aria-hidden="true" />
          這一節要搞懂的問題
        </div>
        <p className="font-serif-tc mt-1 text-base font-semibold leading-relaxed text-[var(--ink-primary)]">
          {lesson.coreQuestion}
        </p>
      </div>

      <p className="text-[11px] text-[var(--ink-muted)]">
        小提示：課文裡有「虛線底線」的詞都可以直接點開看白話解釋，不用離開這頁！
      </p>
    </div>
  );

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-8">
      {/* Permanent Main Spine Breadcrumb Bar */}
      {book.storyline.length > 0 && (
        <div className="mb-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3.5 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-semibold text-[var(--ink-secondary)]">
              全書大問題：{book.coreBookQuestion}
            </span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {book.storyline.map((node) => {
              const isCurrent = activeSpineNode?.step === node.step;
              return (
                <span
                  key={node.step}
                  className={`rounded px-2 py-0.5 font-mono-tech text-[10px] font-semibold ${
                    isCurrent
                      ? 'bg-[var(--accent-primary)] text-white'
                      : 'bg-[var(--bg-surface)] text-[var(--ink-muted)]'
                  }`}
                >
                  {node.label}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Compact Top Meta + Reading Mode Switch */}
      <header className="border-b border-[var(--border-subtle)] pb-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span
              className="rounded px-2 py-0.5 font-mono-tech font-bold text-white"
              style={{ backgroundColor: dayMeta.themeColor }}
            >
              {dayMeta.weekdayZh}
            </span>
            {lesson.tier === 'spine' && (
              <span className="rounded bg-[var(--accent-primary-soft)] px-2 py-0.5 font-semibold text-[var(--accent-primary)]">
                主線推進
              </span>
            )}
            {lesson.tier === 'deep' && (
              <span className="rounded bg-[var(--accent-brass-soft)] px-2 py-0.5 font-semibold text-[var(--accent-brass)]">
                深度拆解
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              約 {lesson.estimatedMinutes} 分鐘
            </span>
            {lesson.handoutBadges?.map((badge) => (
              <span
                key={badge}
                className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-2 py-0.5 font-mono-tech text-[11px] font-medium text-[var(--ink-primary)]"
              >
                <FileText className="h-3 w-3" aria-hidden="true" />
                {badge}
              </span>
            ))}
            {isCompleted && (
              <span className="inline-flex items-center gap-1 rounded bg-[var(--accent-sage-soft)] px-2 py-0.5 font-semibold text-[var(--accent-sage)]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                已讀完
              </span>
            )}
          </div>

          {/* Mode Toggle: Step Cards vs Full Page */}
          <div
            className="inline-flex rounded-md border border-[var(--border-strong)] bg-[var(--bg-subtle)] p-0.5 text-xs"
            role="group"
            aria-label="切換閱讀模式"
          >
            <button
              type="button"
              onClick={() => onChangeReadingMode('steps')}
              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-semibold transition ${
                readingMode === 'steps'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              步驟卡片
            </button>
            <button
              type="button"
              onClick={() => onChangeReadingMode('full')}
              className={`inline-flex items-center gap-1 rounded px-2.5 py-1 font-semibold transition ${
                readingMode === 'full'
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              全文模式
            </button>
          </div>
        </div>

        <h1 className="font-serif-tc text-2xl font-bold leading-snug text-[var(--ink-primary)] sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">{lesson.subtitle}</p>
      </header>

      {/* BODY: Step-by-Step Interactive Mode OR Full Mode */}
      {readingMode === 'steps' ? (
        <div className="mt-6">
          {/* Interactive Step Progress Dots */}
          <div className="mb-5 flex items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="本節步驟導覽">
              {Array.from({ length: totalSteps }).map((_, i) => {
                const label =
                  i === 0
                    ? '導讀'
                    : i === totalSteps - 1
                    ? '重點與測驗'
                    : `重點 ${i}`;
                return (
                  <button
                    key={i}
                    type="button"
                    role="tab"
                    aria-selected={stepIdx === i}
                    onClick={() => goStep(i)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                      stepIdx === i
                        ? 'bg-[var(--accent-primary)] text-white'
                        : i < stepIdx
                        ? 'bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                        : 'bg-[var(--bg-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <span className="shrink-0 font-mono-tech text-xs text-[var(--ink-muted)]">
              {stepIdx + 1} / {totalSteps}
            </span>
          </div>

          {/* Active Step Card */}
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xs sm:p-7">
            {stepIdx === 0 && renderIntroHeaderContent()}
            {stepIdx > 0 && stepIdx <= lesson.blocks.length && renderBlock(lesson.blocks[stepIdx - 1], stepIdx - 1)}
            {stepIdx === totalSteps - 1 && renderOutroSection()}
          </div>

          {/* Step Footer Controls */}
          <footer className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {!isFirstStep ? (
                <button
                  type="button"
                  onClick={() => goStep(stepIdx - 1)}
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition hover:bg-[var(--bg-subtle)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  上一步
                </button>
              ) : (
                prevStep && (
                  <button
                    type="button"
                    onClick={() => onNavigate(prevStep.view)}
                    className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition hover:bg-[var(--bg-subtle)]"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    回上一節
                  </button>
                )
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!isLastStep ? (
                <button
                  type="button"
                  onClick={() => goStep(stepIdx + 1)}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-hover)]"
                >
                  繼續下一步（鍵盤 →）
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <>
                  {!isCompleted && (
                    <button
                      type="button"
                      onClick={onMarkComplete}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-sage)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-sage)] transition hover:bg-[var(--accent-sage-soft)]"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      標記已讀完
                    </button>
                  )}
                  {nextStep && (
                    <button
                      type="button"
                      onClick={() => {
                        if (!isCompleted) onMarkComplete();
                        onNavigate(nextStep.view);
                      }}
                      className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-hover)]"
                    >
                      <span>完成並前往：{nextStep.label}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </>
              )}
            </div>
          </footer>
        </div>
      ) : (
        /* Full Reading Mode */
        <>
          <div className="mt-6">{renderIntroHeaderContent()}</div>
          <div className="mt-8 space-y-9">{lesson.blocks.map((block, idx) => renderBlock(block, idx))}</div>
          <div className="mt-10">{renderOutroSection()}</div>

          <footer className="mt-10 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              {prevStep && (
                <button
                  type="button"
                  onClick={() => onNavigate(prevStep.view)}
                  className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition hover:bg-[var(--bg-subtle)]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  上一節
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!isCompleted && (
                <button
                  type="button"
                  onClick={onMarkComplete}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-sage)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--accent-sage)] transition hover:bg-[var(--accent-sage-soft)]"
                >
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  標記已讀完
                </button>
              )}
              {nextStep && (
                <button
                  type="button"
                  onClick={() => {
                    if (!isCompleted) onMarkComplete();
                    onNavigate(nextStep.view);
                  }}
                  className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-hover)]"
                >
                  <span>完成並前往：{nextStep.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </footer>
        </>
      )}
    </article>
  );
}
