import { BookPackage } from '../../types/book';
import { RIEMANN_PARTS } from './partsMeta';
import { RIEMANN_ALL_CHAPTERS } from './components/RiemannWebBook';

export { RIEMANN_PARTS, RIEMANN_ALL_CHAPTERS };
export { RiemannWebBook } from './components/RiemannWebBook';

/**
 * Registry entry for Book #3: Interactive Math Web Book on the Riemann Hypothesis.
 * When selected in App.tsx, it renders inside the dedicated minimalist dark-mode
 * academic shell (`RiemannWebBook`), while keeping seamless switching to all other books.
 */
export const RIEMANN_HYPOTHESIS_BOOK: BookPackage = {
  id: 'riemann-hypothesis',
  title: '黎曼猜想導讀：從解析數論到 2026 形式化證明',
  subtitle: 'INTERACTIVE WEB TEXTBOOK · RIEMANN HYPOTHESIS',
  author: '大學部互動數學專書',
  year: 2026,
  tagline: '三階段、九章節極簡深色互動數學教科書，整合 KaTeX 公式、複數平面臨界帶、質數階梯波模擬與 Lean 4 驗證導讀。',
  coreBookQuestion:
    '複變函數 ζ(s) 的非平凡零點為何精準掌控質數分布的誤差界？從 1859 年原著到 2026 年形式化證明之間跨越了哪些核心工具？',
  storyline: [
    {
      step: 1,
      label: '階段一・直覺與全景',
      question: '質數階梯怎麼跟複變函數 ζ(s) 連上線？',
      answer: '靠歐拉乘積把質數翻譯成無窮乘積，再以解析延拓打開臨界帶。',
      dayId: 'part-1',
    },
    {
      step: 2,
      label: '階段二・解析數論核心',
      question: '如何嚴格證明函數方程式與質數定理？',
      answer: '透過 Dirichlet 卷積、Mellin 變換與 3-4-1 不等式排除邊界零點。',
      dayId: 'part-2',
    },
    {
      step: 3,
      label: '階段三・原著與 2026 前沿',
      question: '零點如何化成波？2026 年證明與 Lean 4 怎麼驗證它？',
      answer: '由顯式公式、串聯 Theta 提升與 Lean 4 依賴型別核心層層銜接。',
      dayId: 'part-3',
    },
    {
      step: 4,
      label: '研究所銜接・代數與自守',
      question: '讀完大學部基礎後往哪裡深化？',
      answer: '沿著代數幾何（上同調）與自守形式（Theta 對應）兩條主線前進。',
      dayId: 'part-3',
    },
  ],
  days: RIEMANN_PARTS.map((p, idx) => ({
    id: p.id,
    dayNumber: idx + 1,
    weekdayZh: p.label,
    weekdayEn: `PART ${p.roman}`,
    title: p.title,
    subtitle: p.subtitle,
    bigQuestion: p.milestone,
    bottomLine: p.milestone,
    logicChain: RIEMANN_ALL_CHAPTERS.filter((c) => c.partId === p.id).map((c) => c.title),
    themeColor: '#08070b',
  })),
  lessons: [],
  quizzes: [],
  fables: [],
  glossary: [],
  dilemmas: [],
  inlineTerms: [],
  labs: {},
  storageKey: 'book-web-progress:riemann-hypothesis',
};
