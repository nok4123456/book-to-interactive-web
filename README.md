# Book-to-Interactive-Web

把任意一本非虛構書籍（特別是哲學、經濟、科普、歷史等厚書）做成「不用翻原書也能從頭學懂」的互動式學習網站模板與製作手冊。

目前內建第一本範例課程為 Nick Bostrom《Deep Utopia》（繁體中文版），同時提供多書註冊表（`src/books/`）、新書範本骨架（`src/books/_template/`），以及一份從實際踩坑提煉出來的通用轉書教學手冊。

## 文件導覽

- 通用轉書標準流程與 AI 提示詞：[docs/BOOK-TO-WEB-PLAYBOOK.md](./docs/BOOK-TO-WEB-PLAYBOOK.md)
- 第一版開發流程與教學體驗檢討：[BOOK-TO-WEB-PROCESS-AND-POSTMORTEM.md](./BOOK-TO-WEB-PROCESS-AND-POSTMORTEM.md)

## 本機啟動

```bash
npm install
npm run dev
```

執行測試與正式建置：

```bash
npm test
npm run build
```

## 怎麼拿這個專案做下一本不同的書？

整體設計採插件式書庫架構，每本書各自管理自己的進度（獨立 `localStorage` key）：

1. **先畫出主線骨架與精細全本課綱**
   先讀 [docs/BOOK-TO-WEB-PLAYBOOK.md](./docs/BOOK-TO-WEB-PLAYBOOK.md)，定出 1 個核心大問題與清楚的主線階梯，保留全書細節但拆成足夠細的單一觀念教學小節，避免寫成濃縮摘要。
2. **複製新書範本**
   把 `src/books/_template/bookTemplate.ts` 複製到 `src/books/<your-book-slug>/index.ts`，填入 `BookPackage` 欄位（`coreBookQuestion`、`storyline`、`days`、`lessons`、`quizzes`、`labs` 等）。
3. **掛進書庫註冊表**
   在 `src/books/registry.ts` 的 `BOOKS` 陣列加上新書物件。書庫超過一本時，側邊欄頂端會自動出現換書選單。

## 目錄結構

```text
├── docs/
│   └── BOOK-TO-WEB-PLAYBOOK.md          # 任意書籍轉互動網站的通用 SOP 與提示詞
├── BOOK-TO-WEB-PROCESS-AND-POSTMORTEM.md # Deep Utopia 實作過程與教學檢討
├── src/
│   ├── books/
│   │   ├── registry.ts                  # 多書註冊表（新增書籍入口）
│   │   ├── deepUtopia.ts                # 範例書 #1：Deep Utopia
│   │   └── _template/
│   │       └── bookTemplate.ts          # 新書範本骨架
│   ├── components/                      # 步驟卡片教室、互動實驗室、測驗、價值光譜、名詞彈窗
│   ├── hooks/useProgress.ts             # 依書本隔離的 localStorage 學習進度
│   ├── lib/                             # 模擬模型、行內名詞分詞、選項隨機洗牌與 Vitest 測試
│   └── types/                           # BookPackage 與課程資料型別
```

## 技術棧

- React 19 + TypeScript + Vite 6
- Tailwind CSS v4
- Vitest（含模擬公式與測驗防猜題單元測試）

## 版權提醒

本專案只收錄原創教學改寫與互動模型，不包含原書 PDF 或受版權保護的長篇原文節錄。`.gitignore` 已預設排除 `*.pdf`，避免誤上傳原書檔案。
