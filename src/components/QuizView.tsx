import { useState, useEffect, useMemo } from 'react';
import { ArrowRight, Award, CheckCircle2, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import { ActiveView, DayId, QuizQuestion } from '../types/curriculum';
import { getBookNextStep, getBookQuizzesByDay, useActiveBook } from '../context/BookContext';
import { shuffleQuestionOptions, ShuffledQuestion } from '../lib/textHelpers';

interface QuizViewProps {
  mode: 'day' | 'capstone';
  dayId?: DayId;
  bestScore?: number | null;
  wrongQuestionIds: string[];
  onRecordScore: (score: number) => void;
  onUpdateWrongQuestions: (wrongIds: string[], rightIds: string[]) => void;
  onNavigate: (view: ActiveView) => void;
}

export function QuizView({
  mode,
  dayId,
  bestScore,
  wrongQuestionIds,
  onRecordScore,
  onUpdateWrongQuestions,
  onNavigate,
}: QuizViewProps) {
  const book = useActiveBook();
  const [wrongOnlyMode, setWrongOnlyMode] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const baseQuestions: QuizQuestion[] = useMemo(() => {
    if (mode === 'day' && dayId) return getBookQuizzesByDay(book, dayId);
    const quizDayIds = Array.from(new Set(book.quizzes.map((q) => q.dayId)));
    return quizDayIds.flatMap((d) => book.quizzes.filter((q) => q.dayId === d).slice(0, 2));
  }, [book, mode, dayId]);

  const relevantWrongIds = useMemo(() => {
    const scopeIds = new Set(baseQuestions.map((q) => q.id));
    return wrongQuestionIds.filter((id) => scopeIds.has(id));
  }, [baseQuestions, wrongQuestionIds]);

  const activeRawQuestions = useMemo(() => {
    if (wrongOnlyMode && relevantWrongIds.length > 0) {
      return baseQuestions.filter((q) => relevantWrongIds.includes(q.id));
    }
    return baseQuestions;
  }, [baseQuestions, wrongOnlyMode, relevantWrongIds]);

  // Shuffle options every attempt so users can never memorize A/B/C/D positions
  const questions: ShuffledQuestion[] = useMemo(() => {
    // shuffleSeed intentionally forces a fresh option shuffle on retry
    void shuffleSeed;
    return activeRawQuestions.map((q) => shuffleQuestionOptions(q));
  }, [activeRawQuestions, shuffleSeed]);

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setWrongOnlyMode(false);
    setShuffleSeed((s) => s + 1);
  }, [mode, dayId]);

  const dayMeta = dayId ? book.days.find((d) => d.id === dayId) : null;
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.filter((q) => answers[q.original.id] === q.correctIndex).length;
  const scorePercent = questions.length === 0 ? 0 : Math.round((correctCount / questions.length) * 100);

  const handleSubmit = () => {
    setSubmitted(true);
    const wrongIds: string[] = [];
    const rightIds: string[] = [];
    for (const q of questions) {
      if (answers[q.original.id] === q.correctIndex) rightIds.push(q.original.id);
      else wrongIds.push(q.original.id);
    }
    onUpdateWrongQuestions(wrongIds, rightIds);
    if (!wrongOnlyMode) {
      onRecordScore(scorePercent);
    }
    document.documentElement.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handleRetry = (onlyWrong = false) => {
    setWrongOnlyMode(onlyWrong);
    setAnswers({});
    setSubmitted(false);
    setShuffleSeed((s) => s + 1);
    document.documentElement.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const nextStep = mode === 'day' && dayId ? getBookNextStep(book, { type: 'quiz', dayId }) : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-8">
      <header className="mb-6 border-b border-[var(--border-subtle)] pb-6">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
          <span className="rounded bg-[var(--accent-primary)] px-2.5 py-0.5 font-mono-tech font-bold text-white">
            {mode === 'capstone' ? '結業總考' : `${dayMeta?.weekdayZh}測驗`}
          </span>
          <span className="inline-flex items-center gap-1 rounded bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]">
            <Shuffle className="h-3 w-3" aria-hidden="true" />
            選項每次隨機洗牌
          </span>
          {bestScore !== undefined && bestScore !== null && (
            <span className="rounded bg-[var(--accent-sage-soft)] px-2.5 py-0.5 font-mono-tech font-semibold text-[var(--accent-sage)]">
              最高分：{bestScore}%
            </span>
          )}
        </div>
        <h1 className="font-serif-tc text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl">
          {mode === 'capstone'
            ? '結業終極總測驗'
            : `${dayMeta?.weekdayZh}隨堂測驗：${dayMeta?.title}`}
        </h1>
        <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
          共 {questions.length} 題單選（60% 過關），選項順序每次重開都會重新洗牌，考你真的懂不懂。
        </p>

        {/* Wrong-question drill switcher */}
        {relevantWrongIds.length > 0 && !submitted && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleRetry(!wrongOnlyMode)}
              className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                wrongOnlyMode
                  ? 'border-[var(--accent-brass)] bg-[var(--accent-brass)] text-white'
                  : 'border-[var(--accent-brass)]/50 bg-[var(--accent-brass-soft)] text-[var(--accent-brass)] hover:opacity-90'
              }`}
            >
              {wrongOnlyMode
                ? `目前：只重練錯題（${relevantWrongIds.length} 題）· 點此切回全部題目`
                : `只重練之前答錯的題目（${relevantWrongIds.length} 題）`}
            </button>
          </div>
        )}
      </header>

      {submitted && (
        <section
          className={`mb-8 rounded-lg border p-5 ${
            scorePercent >= 60
              ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
              : 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)]'
          }`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Award
                className={`mt-0.5 h-8 w-8 shrink-0 ${
                  scorePercent >= 60 ? 'text-[var(--accent-sage)]' : 'text-[var(--accent-brass)]'
                }`}
              />
              <div>
                <div className="font-serif-tc text-xl font-bold text-[var(--ink-primary)]">
                  {wrongOnlyMode ? '錯題重練結果' : '這次得分'}：{scorePercent}%（答對 {correctCount} / {questions.length} 題）
                </div>
                <p className="mt-1 text-sm text-[var(--ink-secondary)]">
                  {scorePercent === 100
                    ? '全對！你真的把這章的關鍵邏輯都吃透了。'
                    : scorePercent >= 60
                    ? '過關了！下面每題都有白話解析，答錯的題目系統也幫你收進錯題本了。'
                    : '還沒過 60%，先看一遍下面的白話解析，再按「只練錯題」或「洗牌重考」馬上把觀念補起來！'}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              {correctCount < questions.length && (
                <button
                  type="button"
                  onClick={() => handleRetry(true)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--accent-brass)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-brass)] hover:bg-[var(--accent-brass-soft)]"
                >
                  只練剛剛錯的（{questions.length - correctCount} 題）
                </button>
              )}
              <button
                type="button"
                onClick={() => handleRetry(false)}
                className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                洗牌重考全部
              </button>
              {nextStep && scorePercent >= 60 && (
                <button
                  type="button"
                  onClick={() => onNavigate(nextStep.view)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-primary-hover)]"
                >
                  前往：{nextStep.label}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      <div className="space-y-6">
        {questions.map((q, qIdx) => {
          const picked = answers[q.original.id];
          const isRight = picked === q.correctIndex;
          return (
            <section
              key={q.original.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                <span className="font-mono-tech font-bold text-[var(--accent-primary)]">
                  第 {qIdx + 1} 題 · {q.original.conceptRef}
                </span>
                {submitted &&
                  (isRight ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-sage)]">
                      <CheckCircle2 className="h-4 w-4" /> 答對了
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-crimson)]">
                      <XCircle className="h-4 w-4" /> 答錯了
                    </span>
                  ))}
              </div>
              <h2 className="font-serif-tc text-base font-bold leading-relaxed text-[var(--ink-primary)]">
                {q.original.question}
              </h2>

              <div className="mt-3.5 space-y-2" role="radiogroup" aria-label={`第 ${qIdx + 1} 題選項`}>
                {q.options.map((opt, oIdx) => {
                  const isPicked = picked === oIdx;
                  const isCorrectOpt = oIdx === q.correctIndex;
                  let cls = 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--accent-primary)]';
                  if (submitted) {
                    if (isCorrectOpt) cls = 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] font-semibold';
                    else if (isPicked && !isCorrectOpt)
                      cls = 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]';
                  } else if (isPicked) {
                    cls = 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] font-semibold';
                  }

                  return (
                    <button
                      key={oIdx}
                      type="button"
                      role="radio"
                      aria-checked={isPicked}
                      onClick={() => {
                        if (!submitted) setAnswers((prev) => ({ ...prev, [q.original.id]: oIdx }));
                      }}
                      className={`flex w-full items-start gap-3 rounded-md border p-3 text-left text-sm transition ${cls}`}
                    >
                      <span className="font-mono-tech mt-0.5 text-xs font-bold text-[var(--ink-muted)]">
                        {String.fromCharCode(65 + oIdx)}.
                      </span>
                      <span className="leading-relaxed text-[var(--ink-primary)]">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-3.5 rounded-md border-l-4 border-[var(--accent-primary)] bg-[var(--bg-subtle)] p-3.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">為什麼是這個答案：</strong>
                  {q.original.explanation}
                </div>
              )}
            </section>
          );
        })}
      </div>

      {!submitted && (
        <div className="mt-8 flex items-center justify-between border-t border-[var(--border-subtle)] pt-6">
          <span className="text-xs text-[var(--ink-secondary)]">
            已作答 <strong className="font-mono-tech">{answeredCount}</strong> / {questions.length} 題
          </span>
          <button
            type="button"
            disabled={answeredCount < questions.length}
            onClick={handleSubmit}
            className="rounded-md bg-[var(--accent-primary)] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-hover)] disabled:cursor-not-allowed disabled:opacity-45"
          >
            交卷看解析
          </button>
        </div>
      )}
    </article>
  );
}
