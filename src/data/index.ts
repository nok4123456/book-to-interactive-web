import { DAYS_META } from './daysMeta';
import { LESSONS_PART_1 } from './lessonsPart1';
import { LESSONS_PART_2 } from './lessonsPart2';
import { LESSONS_PART_3 } from './lessonsPart3';
import { QUIZ_QUESTIONS } from './quizzes';
import { FABLE_EPISODES } from './fables';
import { GLOSSARY_ITEMS } from './glossary';
import { DILEMMAS, computeUtopiaProfile } from './dilemmas';
import { ActiveView, DayId, FableEpisode, LessonUnit } from '../types/curriculum';

export { DAYS_META, QUIZ_QUESTIONS, FABLE_EPISODES, GLOSSARY_ITEMS, DILEMMAS, computeUtopiaProfile };

export const ALL_LESSONS: LessonUnit[] = [
  ...LESSONS_PART_1,
  ...LESSONS_PART_2,
  ...LESSONS_PART_3,
];

export function getLessonsByDay(dayId: DayId): LessonUnit[] {
  return ALL_LESSONS.filter((l) => l.dayId === dayId).sort((a, b) => a.order - b.order);
}

export function getLessonById(lessonId: string): LessonUnit | undefined {
  return ALL_LESSONS.find((l) => l.id === lessonId);
}

export function getQuizzesByDay(dayId: Exclude<DayId, 'preface'>) {
  return QUIZ_QUESTIONS.filter((q) => q.dayId === dayId);
}

export function getFablesByDay(dayId: Exclude<DayId, 'preface'>): FableEpisode[] {
  return FABLE_EPISODES.filter((f) => f.dayId === dayId);
}

export function getDilemmaByDay(dayId: DayId) {
  if (dayId === 'preface') return undefined;
  return DILEMMAS.find((d) => d.dayId === dayId);
}

// Build linear ordered learning path: for each day -> lessons -> lab -> quiz -> daily fable (Days 1-5)
export interface LinearStep {
  label: string;
  view: ActiveView;
}

export function getOrderedLearningPath(): LinearStep[] {
  const steps: LinearStep[] = [];
  for (const day of DAYS_META) {
    const lessons = getLessonsByDay(day.id);
    for (const lesson of lessons) {
      steps.push({ label: `${day.weekdayZh}・${lesson.title}`, view: { type: 'lesson', lessonId: lesson.id } });
    }
    if (day.id !== 'preface' && day.labId) {
      steps.push({
        label: day.labTitle ?? `${day.weekdayZh} 互動實驗室`,
        view: { type: 'lab', dayId: day.id, labId: day.labId },
      });
    }
    if (day.id !== 'preface') {
      steps.push({
        label: `${day.weekdayZh} 隨堂測驗`,
        view: { type: 'quiz', dayId: day.id },
      });
      const fables = getFablesByDay(day.id);
      if (fables.length > 0) {
        const storyName = fables[0].series === 'feodor' ? '小狐狸睡前故事' : '電暖器壓軸寓言';
        steps.push({
          label: `${day.weekdayZh} 故事彩蛋：${storyName}`,
          view: { type: 'fable-day', dayId: day.id },
        });
      }
    }
  }
  steps.push({ label: '我的烏托邦價值檔案', view: { type: 'profile' } });
  steps.push({ label: '結業終極總測驗', view: { type: 'capstone' } });
  return steps;
}

export function viewsEqual(a: ActiveView, b: ActiveView): boolean {
  if (a.type !== b.type) return false;
  if (a.type === 'lesson' && b.type === 'lesson') return a.lessonId === b.lessonId;
  if (a.type === 'lab' && b.type === 'lab') return a.labId === b.labId;
  if (a.type === 'quiz' && b.type === 'quiz') return a.dayId === b.dayId;
  if (a.type === 'fable-day' && b.type === 'fable-day') return a.dayId === b.dayId;
  return true;
}

export function getNextStep(current: ActiveView): LinearStep | null {
  const path = getOrderedLearningPath();
  const idx = path.findIndex((s) => viewsEqual(s.view, current));
  if (idx === -1 || idx >= path.length - 1) return null;
  return path[idx + 1];
}

export function getPrevStep(current: ActiveView): LinearStep | null {
  const path = getOrderedLearningPath();
  const idx = path.findIndex((s) => viewsEqual(s.view, current));
  if (idx <= 0) return null;
  return path[idx - 1];
}
