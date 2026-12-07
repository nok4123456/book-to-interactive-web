import { ComponentType } from 'react';
import {
  DayId,
  DayMeta,
  DilemmaItem,
  FableEpisode,
  GlossaryItem,
  LessonUnit,
  QuizQuestion,
} from './curriculum';
import { InlineTermEntry } from '../lib/textHelpers';

export interface AxisSummary {
  key: string;
  leftLabel: string;
  rightLabel: string;
  percent: number;
}

export interface BookProfileResult {
  answeredCount: number;
  totalCount: number;
  archetypeTitle: string;
  archetypeSummary: string;
  bookTwin: string;
  axes: AxisSummary[];
}

export interface BookProfileConfig {
  navLabel: string;
  pageTitle: string;
  pageSubtitle: string;
  twinLabel: string;
  computeProfile: (choices: Record<string, string>) => BookProfileResult;
}

export interface LabComponentProps {
  onAllMissionsComplete?: () => void;
}

export interface StorylineNode {
  step: number;
  label: string;
  question: string;
  answer: string;
  dayId: DayId;
}

/**
 * Self-contained book package interface.
 * To add any new book to this platform, create a folder under `src/books/<book-slug>/`
 * implementing `BookPackage` and register it in `src/books/registry.ts`.
 */
export interface BookPackage {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  year: number;
  tagline: string;
  /** The single overarching question the whole book sets out to answer */
  coreBookQuestion: string;
  /** 3–5 step main logic arc so learners never lose sight of the big picture */
  storyline: StorylineNode[];
  days: DayMeta[];
  lessons: LessonUnit[];
  quizzes: QuizQuestion[];
  fables: FableEpisode[];
  glossary: GlossaryItem[];
  dilemmas: DilemmaItem[];
  inlineTerms: InlineTermEntry[];
  labs: Record<string, ComponentType<LabComponentProps>>;
  profileConfig?: BookProfileConfig;
  /** Short roadmap section heading, e.g. '六天學習路線圖' or '七大單元完整路線' */
  roadmapHeading?: string;
  roadmapSubheading?: string;
  /** localStorage key isolating progress per book */
  storageKey: string;
}
