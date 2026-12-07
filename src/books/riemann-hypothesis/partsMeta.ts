import { RiemannPart } from './types';

export const RIEMANN_PARTS: RiemannPart[] = [
  {
    id: 'part-1',
    roman: 'I',
    label: '階段一',
    title: '建立直覺與全景視野',
    subtitle: '從離散質數階梯走向連續複變函數，看懂零點如何化為控制質數誤差的波',
    milestone:
      '理解歐拉乘積（Euler Product）如何連結質數與 $\\zeta(s)$，並掌握「零點實部控制質數分布誤差階數」的幾何直覺。',
    resources: [
      {
        title: 'Prime Obsession: Bernhard Riemann and the Greatest Unsolved Problem in Mathematics（中譯：《質數的奧秘》）',
        author: 'John Derbyshire',
        kind: '經典專書',
        focusChapters: '第 1–14 章（偶數章講歷史，奇數章講數學）',
        whyRead:
          '本書用極低門檻的代數與微積分一路推進到黎曼顯式公式，特別適合在進入嚴格複變分析之前建立「為何零點與質數互為對偶」的全局畫面。',
      },
      {
        title: 'Visualizing the Riemann zeta function and analytic continuation',
        author: '3Blue1Brown（Grant Sanderson）',
        kind: '影音導讀',
        focusChapters: '22 分鐘完整動畫（著重複平面網格保角變換段落）',
        whyRead:
          '透過複平面網格形變直觀展示 $\\text{Re}(s) > 1$ 的收斂區如何憑藉保角性（Conformality）唯一延拓到整個複平面，能迅速修正「$\\sum n = -1/12$ 是直接相加」的常見誤解。',
      },
    ],
  },
  {
    id: 'part-2',
    roman: 'II',
    label: '階段二',
    title: '大學部核心先備知識',
    subtitle: '以複變分析與解析數論工具重建解析延拓、函數方程式與質數定理證明骨架',
    milestone:
      '能獨立完成 $\\zeta(s)$ 的解析延拓、透過 Mellin 變換與 Poisson 求和推導對稱的函數方程式（Functional Equation），並看懂質數定理的複變分析證明。',
    resources: [
      {
        title: 'Complex Analysis（Princeton Lectures in Analysis II）',
        author: 'Elias M. Stein & Rami Shakarchi',
        kind: '大學部教科書',
        focusChapters: '第 6 章（Gamma 與 Zeta 函數）與第 7 章（質數定理的證明）',
        whyRead:
          '最乾淨的大學部解析延拓與質數定理教材。第 6 章用 Jacobi theta 函數一步到位推導函數方程式；第 7 章用極簡化的 Newman 路線避開繁瑣估算，直接呈現 $\\zeta(1+it) \\neq 0$ 的核心力量。',
      },
      {
        title: 'Introduction to Analytic Number Theory',
        author: 'Tom M. Apostol',
        kind: '大學部教科書',
        focusChapters: '第 2 章（算術函數與 Dirichlet 卷積）、第 11–13 章（Dirichlet 級數與質數定理）',
        whyRead:
          '提供最完整的算術函數代數結構（$\\mu(n)$、$\\Lambda(n)$ 與反演公式）及大量分級習題，適合把 Dirichlet 級數操作練到直覺化。',
      },
    ],
  },
  {
    id: 'part-3',
    roman: 'III',
    label: '階段三',
    title: '直面原著與現代證明背景',
    subtitle: '逐段解讀 1859 年 8 頁原著，銜接韋伊猜想、2026 年形式化證明與 Lean 4 驗證機制',
    milestone:
      '讀懂黎曼 1859 年經典論文架構與顯式公式，並理解 2026 年 Alpöge 形式化證明所涉及的自守形式、Theta 提升與 Lean 4 驗證邏輯。',
    resources: [
      {
        title: "Riemann's Zeta Function",
        author: 'H. M. Edwards',
        kind: '經典專書',
        focusChapters: '第 1–3 章（逐行拆解 1859 年原著）與附錄（論文英譯全文）',
        whyRead:
          '書末直接收錄黎曼 1859 年論文完整英譯，正文則逐段補齊當年黎曼省略的積分輪廓與估算細節，是直面原著最可靠的伴讀指南。',
      },
      {
        title: 'Mathematics in Lean（Mathlib 官方開源互動教材）',
        author: 'Jeremy Avigad & Patrick Massot',
        kind: '開源形式化教材',
        focusChapters: '第 1–4 章（基本策略與邏輯）、第 8–10 章（代數結構與拓樸分析）',
        whyRead:
          '手把手示範如何把大學部微積分、線性代數與數論命題轉寫成 Lean 4 的依賴型別（Dependent Types），能讓你實際讀懂 Mathlib 裡的 `RiemannHypothesis` 定義與編譯器檢核邏輯。',
      },
    ],
  },
];
