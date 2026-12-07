import { BookPackage } from '../../types/book';
import { SISYPHUS_DAYS_META } from './daysMeta';
import { SISYPHUS_LESSONS_PART_1 } from './lessonsPart1';
import { SISYPHUS_LESSONS_PART_2 } from './lessonsPart2';
import { SISYPHUS_LESSONS_PART_3 } from './lessonsPart3';
import { SISYPHUS_QUIZ_QUESTIONS } from './quizzes';
import { SISYPHUS_GLOSSARY, SISYPHUS_INLINE_TERMS } from './glossary';
import { SISYPHUS_DILEMMAS, computeCamusProfile } from './dilemmas';
import { Lab1CliffCourt } from './labs/Lab1CliffCourt';
import { Lab2CounterintuitiveBet } from './labs/Lab2CounterintuitiveBet';
import { Lab3PaintedScreens } from './labs/Lab3PaintedScreens';
import { Lab4HopeDetective } from './labs/Lab4HopeDetective';
import { Lab5SisyphusSlope } from './labs/Lab5SisyphusSlope';
import { Lab6TwoCords } from './labs/Lab6TwoCords';

export const SISYPHUS_ALL_LESSONS = [
  ...SISYPHUS_LESSONS_PART_1,
  ...SISYPHUS_LESSONS_PART_2,
  ...SISYPHUS_LESSONS_PART_3,
];

export const MYTH_OF_SISYPHUS_BOOK: BookPackage = {
  id: 'myth-of-sisyphus',
  title: '薛西弗斯神話與其他散文',
  subtitle: 'ALBERT CAMUS · THE MYTH OF SISYPHUS (1942 / 1955)',
  author: 'Albert Camus',
  year: 1942,
  tagline: '從 1940 年代戰爭廢墟出發，完整拆解卡繆全書四部曲、卡夫卡附錄與五篇北非散文，用 26 堂細顆粒課文與 6 場反常識遊戲讀透荒謬哲學。',
  coreBookQuestion: '當世界沒有預設意義、也不靠上帝或來世兜底時，人該去死，還是該怎麼清醒地活下去？',
  storyline: [
    {
      step: 1,
      label: '第一步・遇見裂縫',
      question: '荒謬感在哪一瞬間冒出來？理性與科學為什麼解不開？',
      answer: '週一到週六的機械慣性突然斷線，渴望明晰的人心撞上沉默的世界。',
      dayId: 'ms-unit1',
    },
    {
      step: 2,
      label: '第二步・拒絕逃跑',
      question: '跳進宗教信仰、永恆理性或直接自殺，為什麼都被判作弊？',
      answer: '消滅衝突任何一端都是逃兵；留在懸崖頂端，才能推出反抗、當下自由與熱情。',
      dayId: 'ms-unit2',
    },
    {
      step: 3,
      label: '第三步・活成樣子',
      question: '撤掉遮住現實的彩繪屏風後，活人與創作者怎麼過每一天？',
      answer: '唐璜、演員、征服者耗盡眼前的量；荒謬創作只忠實描述，拒絕對未來偷渡希望。',
      dayId: 'ms-unit3',
    },
    {
      step: 4,
      label: '第四步・下山勝利',
      question: '永遠推石頭上山又看著它滾落，憑什麼說薛西弗斯是幸福的？',
      answer: '空手走下山的清醒停頓裡，他把神明趕出這座山，掙扎本身就填滿人心。',
      dayId: 'ms-unit5',
    },
    {
      step: 5,
      label: '第五步・雙繩前行',
      question: '走過戰爭與極權後，卡繆怎樣走出純粹的荒漠？',
      answer: '在五篇散文裡拉緊「美與陽光」和「苦難與正義」兩股繩索，守住隆冬裡的夏天。',
      dayId: 'ms-unit6',
    },
  ],
  days: SISYPHUS_DAYS_META,
  lessons: SISYPHUS_ALL_LESSONS,
  quizzes: SISYPHUS_QUIZ_QUESTIONS,
  fables: [],
  glossary: SISYPHUS_GLOSSARY,
  dilemmas: SISYPHUS_DILEMMAS,
  inlineTerms: SISYPHUS_INLINE_TERMS,
  labs: {
    'ms-lab-cliff-court': Lab1CliffCourt,
    'ms-lab-counterintuitive-bet': Lab2CounterintuitiveBet,
    'ms-lab-painted-screens': Lab3PaintedScreens,
    'ms-lab-hope-detective': Lab4HopeDetective,
    'ms-lab-sisyphus-slope': Lab5SisyphusSlope,
    'ms-lab-two-cords': Lab6TwoCords,
  },
  profileConfig: {
    navLabel: '我的荒謬座標檔案',
    pageTitle: '你的卡繆存在光譜檔案',
    pageSubtitle:
      '面對無解的世界，每個人拉緊繩索的方式都不同。這裡會即時整理你在六大單元「哲學兩難」的真實直覺，畫出屬於你的四軸座標與書中人物對照。',
    twinLabel: '你的卡繆書中人物對照',
    computeProfile: computeCamusProfile,
  },
  roadmapHeading: '七大單元完整路線（26 堂細顆粒課文＋6 場反常識遊戲）',
  roadmapSubheading:
    '從序言與日常裂縫出發（單元 0–2）→ 活成沒有屏風的人與創作者（單元 3–4）→ 薛西弗斯下山時刻與五篇散文雙繩張力（單元 5–6）',
  storageKey: 'book-web-progress:myth-of-sisyphus',
};
