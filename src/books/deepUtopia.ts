import { BookPackage } from '../types/book';
import {
  ALL_LESSONS,
  DAYS_META,
  DILEMMAS,
  FABLE_EPISODES,
  GLOSSARY_ITEMS,
  QUIZ_QUESTIONS,
  computeUtopiaProfile,
} from '../data';
import { INLINE_TERMS } from '../lib/textHelpers';
import { LabDay1Automation } from '../components/Labs/LabDay1Automation';
import { LabDay2Cosmic } from '../components/Labs/LabDay2Cosmic';
import { LabDay3FiveRings } from '../components/Labs/LabDay3FiveRings';
import { LabDay4Timesuits } from '../components/Labs/LabDay4Timesuits';
import { LabDay5ThermoRex } from '../components/Labs/LabDay5ThermoRex';
import { LabDay6Meaning } from '../components/Labs/LabDay6Meaning';

export const DEEP_UTOPIA_BOOK: BookPackage = {
  id: 'deep-utopia',
  title: '深度烏托邦：已解決世界中的生命與意義',
  subtitle: 'NICK BOSTROM · DEEP UTOPIA (2024)',
  author: 'Nick Bostrom',
  year: 2024,
  tagline: '把 Nick Bostrom《Deep Utopia》的核心論證排成六天路線，搭配模擬實驗室、測驗與兩篇寓言。',
  coreBookQuestion: '當 AI 把工作、疾病、貧窮全解決後，人類還會過得好嗎？人生還剩下什麼意義？',
  storyline: [
    {
      step: 1,
      label: '第一關・現實條件',
      question: '科技變富、AI 接管工作，天堂會自動出現嗎？',
      answer: '不會。卡在愛比較心態、人口失控與人性本身的六道天花板。',
      dayId: 'day1',
    },
    {
      step: 2,
      label: '第二關・深層危機',
      question: '資源跟人口都擺平了，還有什麼會毀掉好日子？',
      answer: 'AI 連逛街、健身、學習、育兒都比你強，抽乾日常奮鬥理由。',
      dayId: 'day3',
    },
    {
      step: 3,
      label: '第三關・心理與長生',
      question: '心想事成又活幾十萬年，不會無聊到發瘋或迷失自己嗎？',
      answer: '調高感受力、穿時間防護服慢慢升級，就能保住自己又越活越精彩。',
      dayId: 'day4',
    },
    {
      step: 4,
      label: '第四關・終極答案',
      question: '沒人逼你生存以後，快樂、目標跟生命意義從哪來？',
      answer: '快樂本身就是主菜；意義來自夠大、夠強且超出日常吃喝的投入。',
      dayId: 'day6',
    },
  ],
  days: DAYS_META,
  lessons: ALL_LESSONS,
  quizzes: QUIZ_QUESTIONS,
  fables: FABLE_EPISODES,
  glossary: GLOSSARY_ITEMS,
  dilemmas: DILEMMAS,
  inlineTerms: INLINE_TERMS,
  labs: {
    'lab-day1-automation': LabDay1Automation,
    'lab-day2-cosmic': LabDay2Cosmic,
    'lab-day3-fiverings': LabDay3FiveRings,
    'lab-day4-timesuits': LabDay4Timesuits,
    'lab-day5-thermorex': LabDay5ThermoRex,
    'lab-day6-meaning': LabDay6Meaning,
  },
  profileConfig: {
    navLabel: '我的烏托邦價值檔案',
    pageTitle: '你的深度烏托邦價值檔案',
    pageSubtitle: '討論完美未來最有趣的地方，就是很多大問題根本沒有標準答案。這裡會即時整理你在六天裡表態過的立場，畫出屬於你的價值光譜。',
    twinLabel: '你的故事靈魂搭檔',
    computeProfile: computeUtopiaProfile,
  },
  roadmapHeading: '六天學習路線圖（每天都有清楚主線）',
  roadmapSubheading: '先看錢與科技上限（週一、二）→ 再看不用上班與會不會無聊（週三、四）→ 最後直指快樂、目標與人生意義（週五、六）',
  storageKey: 'deep-utopia-academy-progress-v1',
};
