export type RiemannPartId = 'part-1' | 'part-2' | 'part-3';

export type RiemannInteractiveId =
  | 'complex-plane'
  | 'prime-staircase'
  | 'dependency-roadmap';

export interface WhyAnnotation {
  title: string;
  body: string;
}

export interface TheoremBox {
  kind: 'definition' | 'theorem' | 'lemma' | 'proposition' | 'remark';
  label: string;
  title: string;
  statement: string;
  equation?: string;
  why?: WhyAnnotation;
}

export interface DerivationStep {
  stepNumber: number;
  title: string;
  explanation: string;
  equation: string;
  why: string;
}

export interface CodeShowcaseBlock {
  language: string;
  filename: string;
  caption: string;
  code: string;
  annotations: { lineLabel: string; explanation: string }[];
}

export interface DataTableBlock {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ChapterSection {
  id: string;
  heading: string;
  englishSubtitle?: string;
  paragraphs: string[];
  table?: DataTableBlock;
  displayEquation?: string;
  theorem?: TheoremBox;
  derivation?: DerivationStep[];
  whyNote?: WhyAnnotation;
  codeBlock?: CodeShowcaseBlock;
  interactiveId?: RiemannInteractiveId;
}

export interface ChapterCheckpoint {
  id: string;
  difficulty: '概念檢核' | '推導練習' | '進階思考';
  prompt: string;
  hint: string;
  solution: string;
}

export interface RiemannChapter {
  id: string;
  number: number;
  partId: RiemannPartId;
  title: string;
  subtitle: string;
  estimatedMinutes: number;
  prerequisites: string[];
  leadSummary: string;
  sections: ChapterSection[];
  checkpoints: ChapterCheckpoint[];
}

export interface ReadingResource {
  title: string;
  author: string;
  kind: '經典專書' | '大學部教科書' | '影音導讀' | '開源形式化教材';
  focusChapters: string;
  whyRead: string;
}

export interface RiemannPart {
  id: RiemannPartId;
  roman: 'I' | 'II' | 'III';
  label: string;
  title: string;
  subtitle: string;
  milestone: string;
  resources: ReadingResource[];
}
