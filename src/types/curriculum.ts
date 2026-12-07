export type DayId = string;

export type LabId = string;

export type UtopiaAxisKey = string;

export interface DilemmaOption {
  id: string;
  label: string;
  desc: string;
  /** Axis score shifts (-2 to +2). Positive = right pole, Negative = left pole */
  scores: Record<string, number>;
  reaction: string;
}

export interface DilemmaItem {
  id: string;
  dayId: DayId;
  prompt: string;
  context: string;
  options: [DilemmaOption, DilemmaOption];
}

export interface ThoughtExperiment {
  title: string;
  prompt: string;
  revealTitle: string;
  revealBody: string;
}

export interface ComparisonRow {
  dimension: string;
  left: string;
  right: string;
}

export interface LessonBlock {
  heading: string;
  englishRef?: string;
  paragraphs: string[];
  keyPoints?: string[];
  handoutTag?: string;
  thoughtExperiment?: ThoughtExperiment;
  comparison?: {
    leftHeader: string;
    rightHeader: string;
    rows: ComparisonRow[];
  };
}

export interface QuickCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonUnit {
  id: string;
  dayId: DayId;
  order: number;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  /** Optional pedagogy tier: 'spine' pushes the main storyline; 'deep' is a deep dive / philosophical confrontation */
  tier?: 'spine' | 'deep';
  /** Which 1-indexed storyline step this lesson belongs to */
  spineStep?: number;
  handoutBadges?: string[];
  bridgeFrom?: string;
  bridgeTo?: string;
  flowStepLabel: string;
  coreQuestion: string;
  takeaway: string;
  dayRecap?: string[];
  blocks: LessonBlock[];
  quickCheck?: QuickCheck;
}

export interface QuizQuestion {
  id: string;
  dayId: DayId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  conceptRef: string;
}

export interface FableEpisode {
  id: string;
  series: string;
  dayId: DayId;
  epistleLabel: string;
  title: string;
  summary: string;
  philosophicalMirror: string;
  keyTakeaways: string[];
}

export interface GlossaryItem {
  id: string;
  termEn: string;
  termZh: string;
  dayId: DayId;
  category: string;
  definition: string;
}

export interface DayMeta {
  id: DayId;
  dayNumber: number;
  weekdayZh: string;
  weekdayEn: string;
  title: string;
  subtitle: string;
  bigQuestion: string;
  bottomLine: string;
  logicChain: string[];
  themeColor: string;
  labId?: LabId;
  labTitle?: string;
  labSubtitle?: string;
  handoutRange?: string;
}

export type ActiveView =
  | { type: 'roadmap' }
  | { type: 'lesson'; lessonId: string }
  | { type: 'lab'; dayId: DayId; labId: LabId }
  | { type: 'quiz'; dayId: DayId }
  | { type: 'fable-day'; dayId: DayId }
  | { type: 'glossary' }
  | { type: 'fables' }
  | { type: 'profile' }
  | { type: 'capstone' };

export interface LearningProgress {
  completedLessons: string[];
  completedLabs: string[];
  completedFableDays: string[];
  quizBestScores: Record<string, number>;
  quickChecksSolved: string[];
  wrongQuestionIds: string[];
  dilemmaChoices: Record<string, string>;
  readingMode: 'steps' | 'full';
  capstoneBestScore: number | null;
}
