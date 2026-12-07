import { useState, useEffect } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  Download,
  FlaskConical,
  HelpCircle,
  Library,
  Sparkles,
  Trophy,
  UserCheck,
  X,
} from 'lucide-react';
import { ActiveView, LearningProgress } from '../../types/curriculum';
import { BookPackage } from '../../types/book';
import {
  getBookFablesByDay,
  getBookLessonsByDay,
  getBookQuizzesByDay,
  viewsEqual,
} from '../../context/BookContext';
import { usePwaInstall } from '../../hooks/usePwaInstall';

interface SidebarProps {
  books: BookPackage[];
  activeBook: BookPackage;
  onSelectBook: (bookId: string) => void;
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  progress: LearningProgress;
  overallPercent: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({
  books,
  activeBook,
  onSelectBook,
  activeView,
  onNavigate,
  progress,
  overallPercent,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const buildInitialExpanded = (book: BookPackage) => {
    const map: Record<string, boolean> = {};
    book.days.forEach((d, idx) => {
      map[d.id] = idx < 3;
    });
    return map;
  };

  const [expandedDays, setExpandedDays] = useState<Record<string, boolean>>(() =>
    buildInitialExpanded(activeBook)
  );
  const { canInstall, isIos, promptInstall } = usePwaInstall();

  useEffect(() => {
    setExpandedDays(buildInitialExpanded(activeBook));
  }, [activeBook.id]);

  const toggleDay = (id: string) => {
    setExpandedDays((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelect = (view: ActiveView) => {
    onNavigate(view);
    onCloseMobile();
  };

  const navContent = (
    <div className="flex h-full flex-col bg-[var(--bg-subtle)] text-[var(--ink-primary)]">
      {/* Brand Header + Book Switcher */}
      <div className="border-b border-[var(--border-subtle)] px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => handleSelect({ type: 'roadmap' })}
            className="text-left focus:outline-none"
          >
            <div className="font-mono-tech text-[10px] font-semibold tracking-widest text-[var(--accent-brass)] uppercase">
              BOOK TO INTERACTIVE WEB
            </div>
            <div className="font-serif-tc text-base font-bold text-[var(--ink-primary)]">
              {activeBook.title.split('：')[0]}
            </div>
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="關閉導覽選單"
            className="rounded p-1.5 text-[var(--ink-secondary)] hover:bg-[var(--bg-inset)] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {books.length > 1 && (
          <div className="mt-2.5">
            <label htmlFor="book-switcher" className="sr-only">
              切換書籍
            </label>
            <select
              id="book-switcher"
              value={activeBook.id}
              onChange={(e) => {
                onSelectBook(e.target.value);
                onCloseMobile();
              }}
              className="w-full rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)]"
            >
              {books.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.title.split('：')[0]}（{b.author}）
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Mastery Bar */}
      <div className="border-b border-[var(--border-subtle)] px-5 py-3.5">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-semibold text-[var(--ink-secondary)]">課程進度</span>
          <span className="font-mono-tech font-bold text-[var(--accent-primary)]">{overallPercent}%</span>
        </div>
        <div
          className="h-2 w-full overflow-hidden rounded-full bg-[var(--border-subtle)]"
          role="progressbar"
          aria-valuenow={overallPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="課程學習進度"
        >
          <div
            className="h-full bg-[var(--accent-primary)] transition-all duration-300"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
      </div>

      {/* Global Navigation Links */}
      <div className="grid grid-cols-2 gap-1.5 border-b border-[var(--border-subtle)] px-3 py-3">
        {(
          [
            { view: { type: 'roadmap' } as ActiveView, label: '學習地圖', icon: Compass, show: true },
            {
              view: { type: 'profile' } as ActiveView,
              label: '我的立場',
              icon: UserCheck,
              show: Boolean(activeBook.profileConfig && activeBook.dilemmas.length > 0),
            },
            {
              view: { type: 'fables' } as ActiveView,
              label: '寓言全集',
              icon: Sparkles,
              show: activeBook.fables.length > 0,
            },
            {
              view: { type: 'glossary' } as ActiveView,
              label: '白話名詞',
              icon: Library,
              show: activeBook.glossary.length > 0,
            },
          ] as const
        )
          .filter((item) => item.show)
          .map((item) => {
            const Icon = item.icon;
            const active = viewsEqual(activeView, item.view);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleSelect(item.view)}
                className={`flex items-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[var(--accent-primary)] text-white'
                    : 'bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-inset)]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        {activeBook.quizzes.length > 0 && (
          <button
            type="button"
            onClick={() => handleSelect({ type: 'capstone' })}
            className={`col-span-2 flex items-center justify-center gap-1.5 rounded-md px-2.5 py-2 text-xs font-semibold transition ${
              activeView.type === 'capstone'
                ? 'bg-[var(--accent-brass)] text-white'
                : 'border border-[var(--accent-brass)]/35 bg-[var(--bg-surface)] text-[var(--accent-brass)] hover:bg-[var(--accent-brass-soft)]'
            }`}
          >
            <Trophy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>結業終極總測驗</span>
            {progress.wrongQuestionIds.length > 0 && (
              <span className="rounded-full bg-[var(--accent-crimson-soft)] px-1.5 py-0.5 font-mono-tech text-[10px] font-bold text-[var(--accent-crimson)]">
                錯題 {progress.wrongQuestionIds.length}
              </span>
            )}
          </button>
        )}
      </div>

      {/* Day-by-Day Curriculum Tree */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3" aria-label="課程章節目錄">
        {activeBook.days.map((day) => {
          const lessons = getBookLessonsByDay(activeBook, day.id);
          const isOpen = expandedDays[day.id] ?? false;
          const doneLessons = lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
          const labId = day.labId && activeBook.labs[day.labId] ? day.labId : undefined;
          const labDone = labId ? progress.completedLabs.includes(labId) : false;
          const hasQuiz = getBookQuizzesByDay(activeBook, day.id).length > 0;
          const hasFable = getBookFablesByDay(activeBook, day.id).length > 0;
          const fableDone = hasFable ? progress.completedFableDays.includes(day.id) : false;
          const quizScore = hasQuiz ? progress.quizBestScores[day.id] : undefined;
          const quizPassed = quizScore !== undefined && quizScore >= 60;

          const dayTotal = lessons.length + (labId ? 1 : 0) + (hasQuiz ? 1 : 0) + (hasFable ? 1 : 0);
          const dayDone = doneLessons + (labDone ? 1 : 0) + (quizPassed ? 1 : 0) + (fableDone ? 1 : 0);

          return (
            <div key={day.id} className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <button
                type="button"
                onClick={() => toggleDay(day.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between px-3 py-2.5 text-left transition hover:bg-[var(--bg-canvas)]"
              >
                <div className="min-w-0 pr-2">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono-tech text-[10px] font-bold text-[var(--accent-brass)]">
                      {day.weekdayEn}
                    </span>
                    <span className="text-xs font-bold text-[var(--ink-primary)]">{day.weekdayZh}</span>
                  </div>
                  <div className="truncate text-[11px] text-[var(--ink-secondary)]">{day.title}</div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="font-mono-tech text-[10px] font-semibold text-[var(--ink-muted)]">
                    {dayDone}/{dayTotal}
                  </span>
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4 text-[var(--ink-muted)]" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-[var(--ink-muted)]" />
                  )}
                </div>
              </button>

              {isOpen && (
                <ul className="space-y-0.5 border-t border-[var(--border-subtle)] px-2 py-1.5">
                  {lessons.map((lesson) => {
                    const view: ActiveView = { type: 'lesson', lessonId: lesson.id };
                    const active = viewsEqual(activeView, view);
                    const done = progress.completedLessons.includes(lesson.id);
                    return (
                      <li key={lesson.id}>
                        <button
                          type="button"
                          onClick={() => handleSelect(view)}
                          className={`flex w-full items-start gap-2 rounded px-2 py-1.5 text-left text-xs transition ${
                            active
                              ? 'bg-[var(--accent-primary-soft)] font-semibold text-[var(--accent-primary)]'
                              : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)]'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]" />
                          ) : (
                            <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                          )}
                          <span className="leading-snug">{lesson.title}</span>
                        </button>
                      </li>
                    );
                  })}

                  {labId && (
                    <li>
                      <button
                        type="button"
                        onClick={() => handleSelect({ type: 'lab', dayId: day.id, labId })}
                        className={`flex w-full items-start gap-2 rounded px-2 py-1.5 text-left text-xs transition ${
                          activeView.type === 'lab' && activeView.labId === labId
                            ? 'bg-[var(--accent-brass-soft)] font-semibold text-[var(--accent-brass)]'
                            : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)]'
                        }`}
                      >
                        {labDone ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]" />
                        ) : (
                          <FlaskConical className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-brass)]" />
                        )}
                        <span className="leading-snug">{day.labTitle ? day.labTitle.split('：')[0] : '互動關卡'}</span>
                      </button>
                    </li>
                  )}

                  {hasQuiz && (
                    <li>
                      <button
                        type="button"
                        onClick={() => handleSelect({ type: 'quiz', dayId: day.id })}
                        className={`flex w-full items-center justify-between gap-2 rounded px-2 py-1.5 text-left text-xs transition ${
                          activeView.type === 'quiz' && activeView.dayId === day.id
                            ? 'bg-[var(--accent-primary-soft)] font-semibold text-[var(--accent-primary)]'
                            : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)]'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {quizPassed ? (
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]" />
                          ) : (
                            <HelpCircle className="h-3.5 w-3.5 shrink-0 text-[var(--ink-muted)]" />
                          )}
                          <span>隨堂測驗</span>
                        </span>
                        {quizScore !== undefined && (
                          <span className="font-mono-tech text-[10px] font-bold text-[var(--accent-sage)]">
                            {quizScore}%
                          </span>
                        )}
                      </button>
                    </li>
                  )}

                  {hasFable && (
                    <li>
                      <button
                        type="button"
                        onClick={() => handleSelect({ type: 'fable-day', dayId: day.id })}
                        className={`flex w-full items-start gap-2 rounded px-2 py-1.5 text-left text-xs transition ${
                          activeView.type === 'fable-day' && activeView.dayId === day.id
                            ? 'bg-[var(--accent-brass-soft)] font-semibold text-[var(--accent-brass)]'
                            : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)]'
                        }`}
                      >
                        {fableDone ? (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-sage)]" />
                        ) : (
                          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-brass)]" />
                        )}
                        <span className="leading-snug">
                          {day.id === 'day5' ? '故事彩蛋：電暖器寓言' : '故事彩蛋：小狐狸來信'}
                        </span>
                      </button>
                    </li>
                  )}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      {(canInstall || isIos) && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          {canInstall && (
            <button
              type="button"
              onClick={promptInstall}
              className="flex w-full items-center justify-center gap-1.5 rounded-md border border-[var(--accent-primary)] bg-[var(--accent-primary)] px-3 py-2 text-xs font-semibold text-white transition hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              安裝至手機主畫面（PWA）
            </button>
          )}
          {isIos && (
            <p className="text-[11px] leading-relaxed text-[var(--ink-secondary)]">
              iPhone / iPad：點選 Safari 下方「分享」→「加入主畫面」即可離線閱讀。
            </p>
          )}
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside className="hidden w-72 shrink-0 border-r border-[var(--border-subtle)] lg:block xl:w-80">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="行動版課程目錄">
          <div className="fixed inset-0 bg-black/40" onClick={onCloseMobile} />
          <div className="relative z-10 h-full w-80 max-w-[85vw] shadow-xl">{navContent}</div>
        </div>
      )}
    </>
  );
}
