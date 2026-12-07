import React, { createContext, useContext } from 'react';
import { BookPackage } from '../types/book';
import { ActiveView, DayId, DilemmaItem, FableEpisode, LessonUnit, QuizQuestion } from '../types/curriculum';
import { DEEP_UTOPIA_BOOK } from '../books/deepUtopia';

export interface LinearStep {
  label: string;
  view: ActiveView;
}

export function viewsEqual(a: ActiveView, b: ActiveView): boolean {
  if (a.type !== b.type) return false;
  if (a.type === 'lesson' && b.type === 'lesson') return a.lessonId === b.lessonId;
  if (a.type === 'lab' && b.type === 'lab') return a.labId === b.labId;
  if (a.type === 'quiz' && b.type === 'quiz') return a.dayId === b.dayId;
  if (a.type === 'fable-day' && b.type === 'fable-day') return a.dayId === b.dayId;
  return true;
}

export function getBookLessonsByDay(book: BookPackage, dayId: DayId): LessonUnit[] {
  return book.lessons.filter((l) => l.dayId === dayId).sort((a, b) => a.order - b.order);
}

export function getBookQuizzesByDay(book: BookPackage, dayId: DayId): QuizQuestion[] {
  return book.quizzes.filter((q) => q.dayId === dayId);
}

export function getBookFablesByDay(book: BookPackage, dayId: DayId): FableEpisode[] {
  return book.fables.filter((f) => f.dayId === dayId);
}

export function getBookDilemmaByDay(book: BookPackage, dayId: DayId): DilemmaItem | undefined {
  return book.dilemmas.find((d) => d.dayId === dayId);
}

export function getBookOrderedPath(book: BookPackage): LinearStep[] {
  const steps: LinearStep[] = [];
  for (const day of book.days) {
    const lessons = getBookLessonsByDay(book, day.id);
    for (const lesson of lessons) {
      steps.push({ label: `${day.weekdayZh}・${lesson.title}`, view: { type: 'lesson', lessonId: lesson.id } });
    }
    if (day.labId && book.labs[day.labId]) {
      steps.push({
        label: day.labTitle ?? `${day.weekdayZh} 互動關卡`,
        view: { type: 'lab', dayId: day.id, labId: day.labId },
      });
    }
    const dayQuizzes = getBookQuizzesByDay(book, day.id);
    if (dayQuizzes.length > 0) {
      steps.push({
        label: `${day.weekdayZh} 隨堂測驗`,
        view: { type: 'quiz', dayId: day.id },
      });
    }
    const fables = getBookFablesByDay(book, day.id);
    if (fables.length > 0) {
      const storyName = fables[0].series === 'feodor' ? '小狐狸睡前故事' : '電暖器壓軸寓言';
      steps.push({
        label: `${day.weekdayZh} 故事彩蛋：${storyName}`,
        view: { type: 'fable-day', dayId: day.id },
      });
    }
  }
  if (book.profileConfig && book.dilemmas.length > 0) {
    steps.push({ label: book.profileConfig.navLabel, view: { type: 'profile' } });
  }
  if (book.quizzes.length > 0) {
    steps.push({ label: '結業終極總測驗', view: { type: 'capstone' } });
  }
  return steps;
}

export function getBookNextStep(book: BookPackage, current: ActiveView): LinearStep | null {
  const path = getBookOrderedPath(book);
  const idx = path.findIndex((s) => viewsEqual(s.view, current));
  if (idx === -1 || idx >= path.length - 1) return null;
  return path[idx + 1];
}

export function getBookPrevStep(book: BookPackage, current: ActiveView): LinearStep | null {
  const path = getBookOrderedPath(book);
  const idx = path.findIndex((s) => viewsEqual(s.view, current));
  if (idx <= 0) return null;
  return path[idx - 1];
}

const BookContext = createContext<BookPackage>(DEEP_UTOPIA_BOOK);

export function BookProvider({ book, children }: { book: BookPackage; children: React.ReactNode }) {
  return <BookContext.Provider value={book}>{children}</BookContext.Provider>;
}

export function useActiveBook(): BookPackage {
  return useContext(BookContext);
}
