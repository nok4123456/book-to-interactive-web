import { useState, useLayoutEffect, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { ActiveView } from './types/curriculum';
import { BOOKS, DEFAULT_BOOK_ID, getBookById } from './books/registry';
import { BookProvider } from './context/BookContext';
import { useProgress } from './hooks/useProgress';
import { Sidebar } from './components/Layout/Sidebar';
import { RoadmapView } from './components/RoadmapView';
import { LessonView } from './components/LessonView';
import { QuizView } from './components/QuizView';
import { GlossaryView } from './components/GlossaryView';
import { FablesView } from './components/FablesView';
import { FableEpisodeView } from './components/FableEpisodeView';
import { ProfileView } from './components/ProfileView';
import { LabContainer } from './components/Labs/LabContainer';
import { RiemannWebBook } from './books/riemann-hypothesis';

export default function App() {
  const [activeBookId, setActiveBookId] = useState<string>(DEFAULT_BOOK_ID);
  const [activeView, setActiveView] = useState<ActiveView>({ type: 'roadmap' });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const activeBook = getBookById(activeBookId);

  const handleSelectBook = (bookId: string) => {
    setActiveBookId(bookId);
    setActiveView({ type: 'roadmap' });
  };

  useLayoutEffect(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeView, activeBookId]);

  // Keep mobile status-bar theme-color & document title synced to active book
  useEffect(() => {
    document.title = `${activeBook.title}｜互動書庫`;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        activeBook.id === 'riemann-hypothesis' ? '#08070b' : '#faf8f4',
      );
    }
  }, [activeBook]);

  const {
    progress,
    markLessonComplete,
    markLabComplete,
    markFableDayComplete,
    recordQuizScore,
    updateWrongQuestions,
    setDilemmaChoice,
    setReadingMode,
    markQuickCheckSolved,
    recordCapstoneScore,
    resetProgress,
    stats,
  } = useProgress(activeBook);

  // Dedicated minimalist dark-mode interactive math textbook shell
  if (activeBook.id === 'riemann-hypothesis') {
    return (
      <RiemannWebBook
        books={BOOKS}
        activeBook={activeBook}
        onSelectBook={handleSelectBook}
      />
    );
  }

  const renderLabBody = (labId: string) => {
    const LabComponent = activeBook.labs[labId];
    if (!LabComponent) return null;
    return <LabComponent onAllMissionsComplete={() => markLabComplete(labId)} />;
  };

  const renderMain = () => {
    if (activeView.type === 'roadmap') {
      return (
        <RoadmapView
          book={activeBook}
          progress={progress}
          stats={stats}
          onNavigate={setActiveView}
          onResetProgress={resetProgress}
        />
      );
    }

    if (activeView.type === 'lesson') {
      const lesson = activeBook.lessons.find((l) => l.id === activeView.lessonId);
      if (!lesson) {
        return (
          <div className="p-8 text-center text-sm text-[var(--ink-secondary)]">
            找不到指定課程單元。
          </div>
        );
      }
      return (
        <LessonView
          lesson={lesson}
          isCompleted={progress.completedLessons.includes(lesson.id)}
          quickCheckSolved={progress.quickChecksSolved.includes(lesson.id)}
          readingMode={progress.readingMode}
          dilemmaChoices={progress.dilemmaChoices}
          onChangeReadingMode={setReadingMode}
          onSelectDilemma={setDilemmaChoice}
          onMarkComplete={() => markLessonComplete(lesson.id)}
          onQuickCheckSolved={() => markQuickCheckSolved(lesson.id)}
          onNavigate={setActiveView}
        />
      );
    }

    if (activeView.type === 'lab') {
      const day = activeBook.days.find((d) => d.id === activeView.dayId)!;
      return (
        <LabContainer
          day={day}
          labId={activeView.labId}
          title={day.labTitle ?? '動手實驗室'}
          subtitle={day.labSubtitle ?? ''}
          isCompleted={progress.completedLabs.includes(activeView.labId)}
          onComplete={() => markLabComplete(activeView.labId)}
          currentView={activeView}
          onNavigate={setActiveView}
        >
          {renderLabBody(activeView.labId)}
        </LabContainer>
      );
    }

    if (activeView.type === 'quiz') {
      return (
        <QuizView
          mode="day"
          dayId={activeView.dayId}
          bestScore={progress.quizBestScores[activeView.dayId]}
          wrongQuestionIds={progress.wrongQuestionIds}
          onRecordScore={(sc) => recordQuizScore(activeView.dayId, sc)}
          onUpdateWrongQuestions={updateWrongQuestions}
          onNavigate={setActiveView}
        />
      );
    }

    if (activeView.type === 'fable-day') {
      return (
        <FableEpisodeView
          dayId={activeView.dayId}
          isCompleted={progress.completedFableDays.includes(activeView.dayId)}
          onMarkComplete={() => markFableDayComplete(activeView.dayId)}
          onNavigate={setActiveView}
        />
      );
    }

    if (activeView.type === 'capstone') {
      return (
        <QuizView
          mode="capstone"
          bestScore={progress.capstoneBestScore}
          wrongQuestionIds={progress.wrongQuestionIds}
          onRecordScore={recordCapstoneScore}
          onUpdateWrongQuestions={updateWrongQuestions}
          onNavigate={setActiveView}
        />
      );
    }

    if (activeView.type === 'profile') {
      return (
        <ProfileView
          dilemmaChoices={progress.dilemmaChoices}
          onSelectDilemma={setDilemmaChoice}
          onNavigate={setActiveView}
        />
      );
    }

    if (activeView.type === 'glossary') {
      return <GlossaryView />;
    }

    if (activeView.type === 'fables') {
      return <FablesView />;
    }

    return null;
  };

  return (
    <BookProvider book={activeBook}>
      <div className="flex min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
        <Sidebar
          books={BOOKS}
          activeBook={activeBook}
          onSelectBook={handleSelectBook}
          activeView={activeView}
          onNavigate={setActiveView}
          progress={progress}
          overallPercent={stats.overallPercent}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Mobile Top Bar */}
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="開啟課程導覽目錄"
              className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)]"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              目錄
            </button>
            <button
              type="button"
              onClick={() => setActiveView({ type: 'roadmap' })}
              className="font-serif-tc truncate max-w-[190px] text-sm font-bold text-[var(--ink-primary)]"
            >
              {activeBook.title}
            </button>
            <span className="font-mono-tech rounded bg-[var(--accent-primary-soft)] px-2 py-0.5 text-xs font-bold text-[var(--accent-primary)]">
              {stats.overallPercent}%
            </span>
          </header>

          <main className="flex-1 pb-16">{renderMain()}</main>
        </div>
      </div>
    </BookProvider>
  );
}
