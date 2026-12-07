import { useState, useEffect, useCallback } from 'react';
import { LearningProgress } from '../types/curriculum';
import { BookPackage } from '../types/book';
import { DEEP_UTOPIA_BOOK } from '../books/deepUtopia';

const DEFAULT_PROGRESS: LearningProgress = {
  completedLessons: [],
  completedLabs: [],
  completedFableDays: [],
  quizBestScores: {},
  quickChecksSolved: [],
  wrongQuestionIds: [],
  dilemmaChoices: {},
  readingMode: 'steps',
  capstoneBestScore: null,
};

function loadProgress(storageKey: string): LearningProgress {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<LearningProgress>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      completedLabs: Array.isArray(parsed.completedLabs) ? parsed.completedLabs : [],
      completedFableDays: Array.isArray(parsed.completedFableDays) ? parsed.completedFableDays : [],
      quizBestScores: parsed.quizBestScores && typeof parsed.quizBestScores === 'object' ? parsed.quizBestScores : {},
      quickChecksSolved: Array.isArray(parsed.quickChecksSolved) ? parsed.quickChecksSolved : [],
      wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
      dilemmaChoices: parsed.dilemmaChoices && typeof parsed.dilemmaChoices === 'object' ? parsed.dilemmaChoices : {},
      readingMode: parsed.readingMode === 'full' ? 'full' : 'steps',
      capstoneBestScore: typeof parsed.capstoneBestScore === 'number' ? parsed.capstoneBestScore : null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function useProgress(book: BookPackage = DEEP_UTOPIA_BOOK) {
  const [progress, setProgress] = useState<LearningProgress>(() => loadProgress(book.storageKey));

  useEffect(() => {
    setProgress(loadProgress(book.storageKey));
  }, [book.storageKey]);

  useEffect(() => {
    try {
      window.localStorage.setItem(book.storageKey, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors in private mode
    }
  }, [book.storageKey, progress]);

  const markLessonComplete = useCallback((lessonId: string) => {
    setProgress((prev) =>
      prev.completedLessons.includes(lessonId)
        ? prev
        : { ...prev, completedLessons: [...prev.completedLessons, lessonId] }
    );
  }, []);

  const markLabComplete = useCallback((labId: string) => {
    setProgress((prev) =>
      prev.completedLabs.includes(labId)
        ? prev
        : { ...prev, completedLabs: [...prev.completedLabs, labId] }
    );
  }, []);

  const markFableDayComplete = useCallback((dayId: string) => {
    setProgress((prev) =>
      prev.completedFableDays.includes(dayId)
        ? prev
        : { ...prev, completedFableDays: [...prev.completedFableDays, dayId] }
    );
  }, []);

  const recordQuizScore = useCallback((dayId: string, score: number) => {
    setProgress((prev) => {
      const currentBest = prev.quizBestScores[dayId] ?? -1;
      if (score <= currentBest) return prev;
      return {
        ...prev,
        quizBestScores: { ...prev.quizBestScores, [dayId]: score },
      };
    });
  }, []);

  const updateWrongQuestions = useCallback((wrongIds: string[], rightIds: string[]) => {
    setProgress((prev) => {
      const nextSet = new Set(prev.wrongQuestionIds);
      for (const id of wrongIds) nextSet.add(id);
      for (const id of rightIds) nextSet.delete(id);
      return { ...prev, wrongQuestionIds: Array.from(nextSet) };
    });
  }, []);

  const setDilemmaChoice = useCallback((dilemmaId: string, optionId: string) => {
    setProgress((prev) => ({
      ...prev,
      dilemmaChoices: { ...prev.dilemmaChoices, [dilemmaId]: optionId },
    }));
  }, []);

  const setReadingMode = useCallback((mode: 'steps' | 'full') => {
    setProgress((prev) => (prev.readingMode === mode ? prev : { ...prev, readingMode: mode }));
  }, []);

  const markQuickCheckSolved = useCallback((lessonId: string) => {
    setProgress((prev) =>
      prev.quickChecksSolved.includes(lessonId)
        ? prev
        : { ...prev, quickChecksSolved: [...prev.quickChecksSolved, lessonId] }
    );
  }, []);

  const recordCapstoneScore = useCallback((score: number) => {
    setProgress((prev) => {
      const best = prev.capstoneBestScore ?? -1;
      if (score <= best) return prev;
      return { ...prev, capstoneBestScore: score };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  const totalLessons = book.lessons.length;
  const totalLabs = book.days.filter((d) => Boolean(d.labId && book.labs[d.labId])).length;
  const totalQuizzes = book.days.filter((d) => book.quizzes.some((q) => q.dayId === d.id)).length;
  const totalFableDays = book.days.filter((d) => book.fables.some((f) => f.dayId === d.id)).length;
  const totalUnits = totalLessons + totalLabs + totalQuizzes + totalFableDays;

  const completedQuizzesCount = Object.values(progress.quizBestScores).filter((s) => s >= 60).length;
  const completedUnits =
    progress.completedLessons.length +
    progress.completedLabs.length +
    completedQuizzesCount +
    progress.completedFableDays.length;
  const overallPercent = totalUnits === 0 ? 0 : Math.min(100, Math.round((completedUnits / totalUnits) * 100));

  return {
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
    stats: {
      totalLessons,
      totalLabs,
      totalQuizzes,
      totalFableDays,
      completedLessonsCount: progress.completedLessons.length,
      completedLabsCount: progress.completedLabs.length,
      completedQuizzesCount,
      completedFableDaysCount: progress.completedFableDays.length,
      overallPercent,
    },
  };
}
