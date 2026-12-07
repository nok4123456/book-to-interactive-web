import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Sparkles,
  Library,
  RotateCcw,
  UserCheck,
} from 'lucide-react';
import { ActiveView, LearningProgress } from '../types/curriculum';
import { BookPackage } from '../types/book';
import {
  getBookFablesByDay,
  getBookLessonsByDay,
  getBookOrderedPath,
  getBookQuizzesByDay,
} from '../context/BookContext';

interface RoadmapViewProps {
  book: BookPackage;
  progress: LearningProgress;
  stats: {
    totalLessons: number;
    totalLabs: number;
    totalQuizzes: number;
    completedLessonsCount: number;
    completedLabsCount: number;
    completedQuizzesCount: number;
    overallPercent: number;
  };
  onNavigate: (view: ActiveView) => void;
  onResetProgress: () => void;
}

export function RoadmapView({ book, progress, stats, onNavigate, onResetProgress }: RoadmapViewProps) {
  // Determine next unfinished step for primary CTA
  const ordered = getBookOrderedPath(book);
  const nextUnfinished = ordered.find((step) => {
    if (step.view.type === 'lesson') return !progress.completedLessons.includes(step.view.lessonId);
    if (step.view.type === 'lab') return !progress.completedLabs.includes(step.view.labId);
    if (step.view.type === 'fable-day') return !progress.completedFableDays.includes(step.view.dayId);
    if (step.view.type === 'quiz') {
      const sc = progress.quizBestScores[step.view.dayId];
      return sc === undefined || sc < 60;
    }
    return true;
  }) ?? ordered[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-8">
      {/* Editorial Header Banner */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-observatory)] p-6 text-[var(--ink-inverse)] sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="font-mono-tech text-xs font-semibold tracking-widest text-amber-300 uppercase">
              {book.subtitle} · INTERACTIVE COURSE
            </div>
            <h1 className="font-serif-tc mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
              {book.title}
            </h1>
            <p className="mt-3 rounded-md border border-amber-400/25 bg-white/5 px-3.5 py-2.5 text-sm leading-relaxed text-amber-100">
              <strong className="text-amber-300">這門課要解的唯一大問題：</strong>
              {book.coreBookQuestion}
            </p>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
              {book.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate(nextUnfinished.view)}
                className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-amber-400"
              >
                {stats.overallPercent === 0 ? '開始第一節課程' : `繼續學習：${nextUnfinished.label}`}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {book.profileConfig && book.dilemmas.length > 0 && (
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'profile' })}
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  <UserCheck className="h-4 w-4 text-amber-300" aria-hidden="true" />
                  我的立場光譜（{Object.keys(progress.dilemmaChoices).length}/{book.dilemmas.length}）
                </button>
              )}
              {book.glossary.length > 0 && (
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'glossary' })}
                  className="inline-flex items-center gap-2 rounded-md border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
                >
                  <Library className="h-4 w-4 text-teal-300" aria-hidden="true" />
                  查白話名詞表
                </button>
              )}
            </div>
          </div>

          {/* Progress Telemetry Box */}
          <div className="min-w-[230px] rounded-md border border-white/15 bg-[var(--bg-observatory-elevated)] p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-slate-300">課程總完成率</span>
              <span className="font-mono-tech text-2xl font-bold text-amber-300">{stats.overallPercent}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-700">
              <div
                className="h-full bg-amber-400 transition-all duration-300"
                style={{ width: `${stats.overallPercent}%` }}
              />
            </div>
            <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center">
              <div>
                <dt className="text-[10px] text-slate-400">課程章節</dt>
                <dd className="font-mono-tech text-sm font-bold text-white">
                  {stats.completedLessonsCount}/{stats.totalLessons}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] text-slate-400">互動實驗</dt>
                <dd className="font-mono-tech text-sm font-bold text-teal-300">
                  {stats.completedLabsCount}/{stats.totalLabs}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] text-slate-400">通過測驗</dt>
                <dd className="font-mono-tech text-sm font-bold text-emerald-300">
                  {stats.completedQuizzesCount}/{stats.totalQuizzes}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Main Storyline Arc */}
      {book.storyline.length > 0 && (
        <section className="mt-6 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div className="mb-3">
            <h2 className="font-serif-tc text-base font-bold text-[var(--ink-primary)]">
              全書主線階梯（先看懂這張骨架，讀每一節才不會迷路）
            </h2>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
              點任一關卡直接跳到該階段第一節
            </p>
          </div>
          <div className={`grid grid-cols-1 gap-3 sm:grid-cols-2 ${book.storyline.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
            {book.storyline.map((node) => {
              const firstLesson = getBookLessonsByDay(book, node.dayId)[0];
              return (
                <button
                  key={node.step}
                  type="button"
                  onClick={() => firstLesson && onNavigate({ type: 'lesson', lessonId: firstLesson.id })}
                  className="flex flex-col justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-left transition hover:border-[var(--accent-primary)] hover:bg-[var(--bg-subtle)]"
                >
                  <div>
                    <div className="font-mono-tech text-[11px] font-bold text-[var(--accent-brass)]">
                      {node.label}
                    </div>
                    <div className="mt-1 text-xs font-bold leading-snug text-[var(--ink-primary)]">
                      {node.question}
                    </div>
                  </div>
                  <p className="mt-2 border-t border-[var(--border-subtle)] pt-2 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                    {node.answer}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Six-Day Learning Path Grid */}
      <section className="mt-8">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-serif-tc text-xl font-bold text-[var(--ink-primary)]">
              {book.roadmapHeading ?? '完整課程路線圖'}
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              {book.roadmapSubheading ?? book.tagline}
            </p>
          </div>
          {stats.overallPercent > 0 && (
            <button
              type="button"
              onClick={onResetProgress}
              className="inline-flex items-center gap-1.5 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs text-[var(--ink-muted)] transition hover:border-[var(--accent-crimson)] hover:text-[var(--accent-crimson)]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              重設進度
            </button>
          )}
        </div>

        <div className="space-y-4">
          {book.days.map((day) => {
            const lessons = getBookLessonsByDay(book, day.id);
            const labId = day.labId && book.labs[day.labId] ? day.labId : undefined;
            const labDone = labId ? progress.completedLabs.includes(labId) : false;
            const hasQuiz = getBookQuizzesByDay(book, day.id).length > 0;
            const quizScore = hasQuiz ? progress.quizBestScores[day.id] : undefined;
            const hasFable = getBookFablesByDay(book, day.id).length > 0;

            return (
              <div
                key={day.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition hover:border-[var(--border-strong)]"
              >
                <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="rounded px-2 py-0.5 font-mono-tech text-[11px] font-bold text-white"
                        style={{ backgroundColor: day.themeColor }}
                      >
                        {day.weekdayEn} · {day.weekdayZh}
                      </span>
                      {day.handoutRange && (
                        <span className="font-mono-tech text-[11px] text-[var(--ink-muted)]">{day.handoutRange}</span>
                      )}
                    </div>
                    <h3 className="font-serif-tc mt-1.5 text-lg font-bold text-[var(--ink-primary)]">{day.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                      <strong className="text-[var(--accent-primary)]">讀完你會懂：</strong>
                      {day.bottomLine}
                    </p>
                  </div>

                  {(labId || hasQuiz || hasFable) && (
                    <div className="flex shrink-0 flex-wrap gap-2">
                      {labId && (
                        <button
                          type="button"
                          onClick={() => onNavigate({ type: 'lab', dayId: day.id, labId })}
                          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                            labDone
                              ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                              : 'border-[var(--accent-brass)]/40 bg-[var(--accent-brass-soft)] text-[var(--accent-brass)] hover:opacity-90'
                          }`}
                        >
                          <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                          {labDone ? '互動關卡已完成' : '進入互動關卡'}
                        </button>
                      )}
                      {hasQuiz && (
                        <button
                          type="button"
                          onClick={() => onNavigate({ type: 'quiz', dayId: day.id })}
                          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition hover:bg-[var(--bg-subtle)]"
                        >
                          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          {quizScore !== undefined ? `測驗最高 ${quizScore}%` : '隨堂測驗'}
                        </button>
                      )}
                      {hasFable && (
                        <button
                          type="button"
                          onClick={() => onNavigate({ type: 'fable-day', dayId: day.id })}
                          className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                            progress.completedFableDays.includes(day.id)
                              ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                              : 'border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                          }`}
                        >
                          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                          {day.id === 'day5' ? '電暖器故事' : '小狐狸故事'}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Lessons inside this day */}
                <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {lessons.map((lesson) => {
                    const done = progress.completedLessons.includes(lesson.id);
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => onNavigate({ type: 'lesson', lessonId: lesson.id })}
                        className="group flex flex-col justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5 text-left transition hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface)]"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded bg-[var(--accent-primary-soft)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--accent-primary)]">
                                {lesson.flowStepLabel}
                              </span>
                              {lesson.tier === 'deep' && (
                                <span className="rounded bg-[var(--accent-brass-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-brass)]">
                                  深度拆解
                                </span>
                              )}
                            </div>
                            {done ? (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-sage)]" aria-label="已完成" />
                            ) : (
                              <BookOpen className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent-primary)]" />
                            )}
                          </div>
                          <div className="mt-1.5 text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-primary)]">
                            {lesson.title}
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {lesson.coreQuestion}
                          </p>
                        </div>
                        {lesson.handoutBadges && lesson.handoutBadges.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1">
                            {lesson.handoutBadges.map((b) => (
                              <span
                                key={b}
                                className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--ink-secondary)]"
                              >
                                {b}
                              </span>
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
