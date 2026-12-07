/**
 * Starter template for adding a new book to this interactive learning web app.
 *
 * Workflow (see docs/BOOK-TO-WEB-PLAYBOOK.md):
 * 1. Copy this folder to `src/books/<your-book-slug>/`.
 * 2. Define 1 `coreBookQuestion` and a clear main `storyline` (preserve full book depth via fine-grained lessons).
 * 3. Teach 1 idea thoroughly per lesson (concrete story & step-by-step derivation before naming terms).
 * 4. Build predict-then-reveal interactive decision games (not just slider dashboards) under `labs`.
 * 5. Register the exported `BookPackage` in `src/books/registry.ts`.
 */
import { BookPackage } from '../../types/book';

export const NEW_BOOK_TEMPLATE: BookPackage = {
  id: 'your-book-slug',
  title: '書名（繁體中文）',
  subtitle: 'AUTHOR · ORIGINAL TITLE (YEAR)',
  author: 'Author Name',
  year: 2025,
  tagline: '一句話說明這門互動課要帶你解開什麼問題。',
  coreBookQuestion: '整本書從頭到尾只回答的那唯一一個大問題是什麼？',
  storyline: [
    {
      step: 1,
      label: '第一關・打破直覺',
      question: '大家平常怎麼誤解這個問題？',
      answer: '用一個生活案例推翻直覺。',
      dayId: 'day1',
    },
    {
      step: 2,
      label: '第二關・核心機制',
      question: '背後真正運作的規律是什麼？',
      answer: '一句話講清底層機制。',
      dayId: 'day2',
    },
  ],
  days: [
    {
      id: 'day1',
      dayNumber: 1,
      weekdayZh: '第一單元',
      weekdayEn: 'CHAPTER 1',
      title: '單元標題（聚焦單一核心觀念）',
      subtitle: '副標題',
      bigQuestion: '這一單元要回答的唯一問題',
      bottomLine: '讀完這一單元你該能用自己的話講出這句結論。',
      logicChain: ['1. 日常現象開場', '2. 預測被打臉', '3. 拆解背後原因'],
      themeColor: '#1b4d5c',
    },
  ],
  lessons: [
    {
      id: 'ch1-lesson1',
      dayId: 'day1',
      order: 1,
      flowStepLabel: '步驟 1｜日常現象',
      title: '從一個身邊的故事開始',
      subtitle: '第一單元・第一節',
      estimatedMinutes: 4,
      coreQuestion: '為什麼我們常常做出跟預期相反的決定？',
      takeaway: '先讓學生對現象有感，最後才替它命名。',
      blocks: [
        {
          heading: '先看一個具體場景',
          paragraphs: [
            '把故事講完整，避免寫成三行壓縮摘要。每頁只處理一個核心觀念，讓沒看過原書的人也能跟上推理。',
          ],
        },
      ],
    },
  ],
  quizzes: [],
  fables: [],
  glossary: [],
  dilemmas: [],
  inlineTerms: [],
  labs: {},
  storageKey: 'book-web-progress:your-book-slug',
};
