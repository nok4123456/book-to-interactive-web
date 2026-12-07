import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Compass,
  Download,
  HelpCircle,
  Lightbulb,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  X,
} from 'lucide-react';
import { BookPackage } from '../../../types/book';
import { RIEMANN_PARTS } from '../partsMeta';
import { RIEMANN_CHAPTERS_PART_1 } from '../chaptersPart1';
import { RIEMANN_CHAPTERS_PART_2 } from '../chaptersPart2';
import { RIEMANN_CHAPTERS_PART_3 } from '../chaptersPart3';
import {
  ChapterCheckpoint,
  CodeShowcaseBlock,
  DataTableBlock,
  DerivationStep,
  RiemannChapter,
  RiemannPart,
  TheoremBox,
  WhyAnnotation,
} from '../types';
import { MathDisplay, MathText } from './MathText';
import { ComplexPlaneVisualizer } from './ComplexPlaneVisualizer';
import { PrimeStaircaseSimulator } from './PrimeStaircaseSimulator';
import { DependencyRoadmap } from './DependencyRoadmap';
import { usePwaInstall } from '../../../hooks/usePwaInstall';

export const RIEMANN_ALL_CHAPTERS: RiemannChapter[] = [
  ...RIEMANN_CHAPTERS_PART_1,
  ...RIEMANN_CHAPTERS_PART_2,
  ...RIEMANN_CHAPTERS_PART_3,
];

const STORAGE_KEY = 'book-web-progress:riemann-hypothesis';

function loadCompleted(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function WhyDisclosure({ note, defaultOpen = false }: { note: WhyAnnotation; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="mt-3 rounded-md border border-[#22222c] bg-[#0b0a10]">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-medium text-[#d4d4d8] transition hover:text-[#f2f2f2]"
      >
        <span className="inline-flex items-center gap-2">
          <HelpCircle className="h-3.5 w-3.5 shrink-0 text-[#8f9ba8]" aria-hidden="true" />
          <span>
            為什麼這一步很關鍵？ <MathText text={note.title} className="text-[#8f9ba8]" />
          </span>
        </span>
        {open ? (
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#71717a]" aria-hidden="true" />
        ) : (
          <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#71717a]" aria-hidden="true" />
        )}
      </button>
      {open && (
        <div className="border-t border-[#1b1b22] px-4 py-3 text-xs leading-relaxed text-[#a1a1aa] sm:text-[13px]">
          <MathText text={note.body} />
        </div>
      )}
    </div>
  );
}

function FormalTheoremBox({ box }: { box: TheoremBox }) {
  const borderClass =
    box.kind === 'theorem'
      ? 'border-l-[#f2f2f2]'
      : box.kind === 'definition'
        ? 'border-l-[#8f9ba8]'
        : 'border-l-[#52525b]';

  return (
    <div className={`my-5 rounded-md border border-[#1f1f27] border-l-2 ${borderClass} bg-[#0d0c12] p-5`}>
      <div className="flex flex-wrap items-baseline gap-2">
        <span className="font-mono text-xs font-semibold text-[#f2f2f2]">{box.label}</span>
        <span className="text-sm font-semibold text-[#d4d4d8]">
          <MathText text={box.title} />
        </span>
      </div>
      <p className="mt-2.5 text-sm leading-relaxed text-[#d4d4d8]">
        <MathText text={box.statement} />
      </p>
      {box.equation && <MathDisplay tex={box.equation} className="!my-3 !bg-[#08070b]" />}
      {box.why && <WhyDisclosure note={box.why} />}
    </div>
  );
}

function DerivationList({ steps }: { steps: DerivationStep[] }) {
  return (
    <div className="my-5 space-y-3">
      {steps.map((st) => (
        <div
          key={st.stepNumber}
          className="rounded-md border border-[#1f1f27] bg-[#0d0c12] p-4 sm:p-5"
        >
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#2d2d3a] bg-[#08070b] font-mono text-[11px] font-semibold text-[#f2f2f2]">
              {st.stepNumber}
            </span>
            <h4 className="text-sm font-semibold text-[#f2f2f2]">
              <MathText text={st.title} />
            </h4>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed text-[#b4bac4]">
            <MathText text={st.explanation} />
          </p>
          <MathDisplay tex={st.equation} className="!my-3 !bg-[#08070b]" />
          <WhyDisclosure note={{ title: `步驟 ${st.stepNumber} 動機`, body: st.why }} />
        </div>
      ))}
    </div>
  );
}

function AcademicTable({ table }: { table: DataTableBlock }) {
  return (
    <div className="my-5 overflow-hidden rounded-md border border-[#1f1f27] bg-[#0b0a10]">
      <div className="border-b border-[#1b1b22] bg-[#0f0e15] px-4 py-2 font-mono text-[11px] text-[#8f9ba8]">
        <MathText text={table.caption} />
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-[#1c1c24] bg-[#0d0c12] text-[#a1a1aa]">
              {table.headers.map((h, i) => (
                <th key={i} className="whitespace-nowrap px-4 py-2.5 font-mono font-semibold">
                  <MathText text={h} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#171720] text-[#d4d4d8]">
            {table.rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-[#111018]">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="whitespace-nowrap px-4 py-2 font-mono">
                    <MathText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function LeanCodeBlock({ block }: { block: CodeShowcaseBlock }) {
  return (
    <div className="my-6 overflow-hidden rounded-lg border border-[#1f1f27] bg-[#0b0a10]">
      <div className="flex items-center justify-between border-b border-[#1b1b22] bg-[#0f0e15] px-4 py-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-[#d4d4d8]">
          <Code2 className="h-3.5 w-3.5 text-[#8f9ba8]" aria-hidden="true" />
          {block.filename}
        </span>
        <span className="font-mono text-[11px] uppercase text-[#71717a]">{block.language}</span>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-[#e4e4e7]">
        <code>{block.code}</code>
      </pre>
      <div className="border-t border-[#1b1b22] bg-[#0d0c12] p-4">
        <div className="font-mono text-[11px] text-[#8f9ba8]">{block.caption}</div>
        <div className="mt-3 space-y-2.5">
          {block.annotations.map((ann) => (
            <div key={ann.lineLabel} className="border-l border-[#2a2a36] pl-3 text-xs leading-relaxed">
              <div className="font-mono font-medium text-[#e4e4e7]">{ann.lineLabel}</div>
              <p className="mt-0.5 text-[#9ca3af]">
                <MathText text={ann.explanation} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CheckpointCard({ item, index }: { item: ChapterCheckpoint; index: number }) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  return (
    <div className="rounded-md border border-[#1f1f27] bg-[#0d0c12] p-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs font-semibold text-[#f2f2f2]">
          CHECKPOINT {String(index + 1).padStart(2, '0')}
        </span>
        <span className="rounded border border-[#272732] bg-[#08070b] px-2 py-0.5 text-[11px] text-[#8f9ba8]">
          {item.difficulty}
        </span>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[#e4e4e7]">
        <MathText text={item.prompt} />
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setShowHint((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs transition ${
            showHint
              ? 'border-[#e4e4e7] bg-[#181720] text-[#f2f2f2]'
              : 'border-[#262632] bg-[#08070b] text-[#a1a1aa] hover:border-[#3f3f4e] hover:text-[#f2f2f2]'
          }`}
        >
          <Lightbulb className="h-3.5 w-3.5" aria-hidden="true" />
          {showHint ? '收合提示' : '顯示提示（Hint）'}
        </button>
        <button
          type="button"
          onClick={() => setShowSolution((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs transition ${
            showSolution
              ? 'border-[#a3e635]/70 bg-[#111810] text-[#d9f99d]'
              : 'border-[#262632] bg-[#08070b] text-[#a1a1aa] hover:border-[#3f3f4e] hover:text-[#f2f2f2]'
          }`}
        >
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          {showSolution ? '收合解答' : '顯示完整解答（Solution）'}
        </button>
      </div>

      {showHint && (
        <div className="mt-3 rounded border border-[#23232e] bg-[#08070b] p-3.5 text-xs leading-relaxed text-[#b4bac4]">
          <span className="mr-1.5 font-mono font-semibold text-[#f2f2f2]">Hint:</span>
          <MathText text={item.hint} />
        </div>
      )}

      {showSolution && (
        <div className="mt-3 rounded border border-[#232e22] bg-[#0a0f0a] p-4 text-xs leading-relaxed text-[#d4d4d8] sm:text-[13px]">
          <div className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#a3e635]">
            Solution
          </div>
          <MathText text={item.solution} />
        </div>
      )}
    </div>
  );
}

function PartResourcesSection({ part }: { part: RiemannPart }) {
  return (
    <section className="mt-10 rounded-lg border border-[#1f1f27] bg-[#0d0c12] p-5 sm:p-6">
      <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[#8f9ba8]">
        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
        PART {part.roman} · 對應經典書單與延伸資源
      </div>
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
        {part.resources.map((res) => (
          <article
            key={res.title}
            className="flex flex-col justify-between rounded-md border border-[#1f1f27] bg-[#08070b] p-4"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded border border-[#272732] px-2 py-0.5 font-mono text-[10px] text-[#8f9ba8]">
                  {res.kind}
                </span>
                <span className="text-xs text-[#71717a]">{res.author}</span>
              </div>
              <h4 className="mt-2.5 text-sm font-semibold leading-snug text-[#f2f2f2]">
                {res.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#9ca3af]">
                <MathText text={res.whyRead} />
              </p>
            </div>
            <div className="mt-3 border-t border-[#181820] pt-2.5 font-mono text-[11px] text-[#71717a]">
              重點範圍：{res.focusChapters}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

interface RiemannWebBookProps {
  books: BookPackage[];
  activeBook: BookPackage;
  onSelectBook: (bookId: string) => void;
}

export function RiemannWebBook({ books, activeBook, onSelectBook }: RiemannWebBookProps) {
  const [activeChapterId, setActiveChapterId] = useState<string | 'overview'>('overview');
  const [completedIds, setCompletedIds] = useState<string[]>(loadCompleted);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { canInstall, isIos, promptInstall } = usePwaInstall();
  const [openParts, setOpenParts] = useState<Record<string, boolean>>({
    'part-1': true,
    'part-2': true,
    'part-3': true,
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // ignore storage quota errors
    }
  }, [completedIds]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activeChapterId]);

  const progressPct = Math.round((completedIds.length / RIEMANN_ALL_CHAPTERS.length) * 100);

  const toggleChapterComplete = (chapterId: string) => {
    setCompletedIds((prev) =>
      prev.includes(chapterId) ? prev.filter((id) => id !== chapterId) : [...prev, chapterId],
    );
  };

  const navigateTo = (target: string | 'overview') => {
    setActiveChapterId(target);
    setMobileMenuOpen(false);
  };

  const currentChapter =
    activeChapterId === 'overview'
      ? null
      : RIEMANN_ALL_CHAPTERS.find((c) => c.id === activeChapterId) ?? null;

  const currentPart = currentChapter
    ? RIEMANN_PARTS.find((p) => p.id === currentChapter.partId) ?? RIEMANN_PARTS[0]
    : null;

  const currentIndex = currentChapter
    ? RIEMANN_ALL_CHAPTERS.findIndex((c) => c.id === currentChapter.id)
    : -1;
  const prevChapter = currentIndex > 0 ? RIEMANN_ALL_CHAPTERS[currentIndex - 1] : null;
  const nextChapter =
    currentIndex >= 0 && currentIndex < RIEMANN_ALL_CHAPTERS.length - 1
      ? RIEMANN_ALL_CHAPTERS[currentIndex + 1]
      : null;

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#08070b] text-[#d4d4d8]">
      {/* Header + Book Switcher */}
      <div className="border-b border-[#1b1b22] px-4 py-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#71717a]">
            INTERACTIVE MONOGRAPH
          </span>
          <button
            type="button"
            onClick={() => setSidebarCollapsed(true)}
            title="收合側邊目錄"
            className="hidden rounded p-1 text-[#71717a] hover:bg-[#15141d] hover:text-[#f2f2f2] lg:inline-flex"
          >
            <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="關閉目錄"
            className="inline-flex rounded p-1 text-[#71717a] hover:text-[#f2f2f2] lg:hidden"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigateTo('overview')}
          className="mt-2 block text-left text-base font-semibold tracking-tight text-[#f2f2f2] hover:opacity-90"
        >
          黎曼猜想導讀
        </button>
        <p className="mt-0.5 text-[11px] text-[#71717a]">從解析數論到 2026 形式化證明</p>

        {/* Multi-book library switcher */}
        {books.length > 1 && (
          <div className="mt-3">
            <label htmlFor="rh-book-switcher" className="sr-only">
              切換書籍
            </label>
            <select
              id="rh-book-switcher"
              value={activeBook.id}
              onChange={(e) => onSelectBook(e.target.value)}
              className="w-full rounded border border-[#22222c] bg-[#0e0d14] px-2.5 py-1.5 text-xs text-[#d4d4d8] focus:border-[#52525b] focus:outline-none"
            >
              {books.map((b) => (
                <option key={b.id} value={b.id} className="bg-[#0e0d14] text-[#f2f2f2]">
                  {b.title}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#8f9ba8]">
            <span>閱讀進度</span>
            <span>
              {completedIds.length}/{RIEMANN_ALL_CHAPTERS.length} 章 · {progressPct}%
            </span>
          </div>
          <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-[#1a1a22]">
            <div
              className="h-full bg-[#f2f2f2] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Overview Shortcut */}
      <div className="border-b border-[#1b1b22] px-3 py-2.5">
        <button
          type="button"
          onClick={() => navigateTo('overview')}
          className={`flex w-full items-center gap-2 rounded px-2.5 py-2 text-xs font-medium transition ${
            activeChapterId === 'overview'
              ? 'bg-[#15141e] text-[#f2f2f2]'
              : 'text-[#8f9ba8] hover:bg-[#100f17] hover:text-[#e4e4e7]'
          }`}
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          全書總覽與三階段里程碑
        </button>
      </div>

      {/* Collapsible 3-Part TOC */}
      <nav aria-label="教科書章節目錄" className="flex-1 space-y-2 overflow-y-auto px-3 py-3">
        {RIEMANN_PARTS.map((part) => {
          const partChapters = RIEMANN_ALL_CHAPTERS.filter((c) => c.partId === part.id);
          const isOpen = openParts[part.id];
          const doneInPart = partChapters.filter((c) => completedIds.includes(c.id)).length;

          return (
            <div key={part.id} className="rounded border border-[#181820] bg-[#0a090f]">
              <button
                type="button"
                onClick={() => setOpenParts((p) => ({ ...p, [part.id]: !p[part.id] }))}
                className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-[#111018]"
              >
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
                    PART {part.roman} · {doneInPart}/{partChapters.length}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#e4e4e7]">{part.title}</div>
                </div>
                {isOpen ? (
                  <ChevronDown className="h-3.5 w-3.5 text-[#71717a]" aria-hidden="true" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5 text-[#71717a]" aria-hidden="true" />
                )}
              </button>

              {isOpen && (
                <div className="space-y-0.5 border-t border-[#16161e] p-1.5">
                  {partChapters.map((ch) => {
                    const isActive = activeChapterId === ch.id;
                    const isDone = completedIds.includes(ch.id);
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => navigateTo(ch.id)}
                        className={`flex w-full items-start gap-2 rounded px-2 py-2 text-left text-xs transition ${
                          isActive
                            ? 'bg-[#181722] font-medium text-[#f2f2f2]'
                            : 'text-[#8f9ba8] hover:bg-[#111018] hover:text-[#e4e4e7]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full border font-mono text-[9px] ${
                            isDone
                              ? 'border-[#a3e635] bg-[#a3e635]/15 text-[#a3e635]'
                              : 'border-[#2c2c38] text-[#71717a]'
                          }`}
                        >
                          {isDone ? <Check className="h-2.5 w-2.5" /> : ch.number}
                        </span>
                        <span className="leading-snug">
                          <MathText text={ch.title} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-[#1b1b22] px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        {canInstall && (
          <button
            type="button"
            onClick={promptInstall}
            className="flex w-full items-center justify-center gap-1.5 rounded border border-[#2f2f3d] bg-[#12111a] px-3 py-2 text-xs font-medium text-[#f2f2f2] transition hover:border-[#f2f2f2]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            安裝至手機主畫面（PWA）
          </button>
        )}
        {isIos && (
          <p className="rounded border border-[#1d1d26] bg-[#0c0b12] px-2.5 py-2 text-[11px] leading-relaxed text-[#8f9ba8]">
            iPhone / iPad：點選 Safari 下方「分享」→「加入主畫面」即可全螢幕離線閱讀。
          </p>
        )}
        {completedIds.length > 0 && (
          <button
            type="button"
            onClick={() => setCompletedIds([])}
            className="inline-flex items-center gap-1.5 text-[11px] text-[#71717a] hover:text-[#d4d4d8]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            重設閱讀紀錄
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="rh-shell flex min-h-screen">
      {/* Desktop Sidebar */}
      {!sidebarCollapsed ? (
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-[#1b1b22] lg:block">
          {sidebarContent}
        </aside>
      ) : (
        <div className="fixed left-4 top-4 z-30 hidden lg:block">
          <button
            type="button"
            onClick={() => setSidebarCollapsed(false)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#242430] bg-[#0e0d14] px-3 py-2 text-xs text-[#d4d4d8] hover:border-[#52525b] hover:text-[#f2f2f2]"
          >
            <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            展開目錄
          </button>
        </div>
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-72 border-r border-[#1b1b22] bg-[#08070b]">{sidebarContent}</div>
          <button
            type="button"
            aria-label="關閉目錄遮罩"
            onClick={() => setMobileMenuOpen(false)}
            className="flex-1 bg-black/70"
          />
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#1b1b22] bg-[#08070b]/95 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded border border-[#23232e] px-3 py-1.5 text-xs text-[#e4e4e7]"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
            目錄
          </button>
          <button
            type="button"
            onClick={() => navigateTo('overview')}
            className="truncate px-2 text-sm font-semibold text-[#f2f2f2]"
          >
            黎曼猜想導讀
          </button>
          <span className="font-mono text-xs text-[#8f9ba8]">{progressPct}%</span>
        </header>

        <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 sm:px-10 sm:py-14">
          {activeChapterId === 'overview' ? (
            <div className="space-y-12">
              {/* Minimalist Monograph Hero */}
              <header className="border-b border-[#1b1b22] pb-10">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#8f9ba8]">
                  INTERACTIVE WEB TEXTBOOK · ANALYTIC NUMBER THEORY
                </span>
                <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[#f2f2f2] sm:text-4xl">
                  黎曼猜想導讀
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#9ca3af]">
                  從離散質數階梯與歐拉乘積的幾何直覺出發，走完大學部複變分析、解析延拓與質數定理證明，直面 1859 年 8 頁原著，並銜接 2026 年 Alpöge 形式化證明與 Lean 4 核心驗證機制。
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('ch-1')}
                    className="inline-flex items-center gap-2 rounded-md border border-[#f2f2f2] bg-[#f2f2f2] px-4 py-2 text-xs font-semibold text-[#08070b] transition hover:bg-[#d4d4d8]"
                  >
                    從第 1 章開始閱讀
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('ch-7')}
                    className="inline-flex items-center gap-2 rounded-md border border-[#272732] bg-[#0e0d14] px-4 py-2 text-xs font-medium text-[#d4d4d8] transition hover:border-[#52525b] hover:text-[#f2f2f2]"
                  >
                    直達第 7 章：顯式公式模擬器
                  </button>
                  <span className="font-mono text-xs text-[#71717a]">
                    全書 3 階段 · 9 章節 · 3 個互動視覺化 · 18 道大學部練習
                  </span>
                </div>
              </header>

              {/* Interactive Dependency Roadmap */}
              <section>
                <DependencyRoadmap onJumpToChapter={(id) => navigateTo(id)} />
              </section>

              {/* 3 Parts with Milestones, Chapters, and Reading Cards */}
              <div className="space-y-12">
                {RIEMANN_PARTS.map((part) => {
                  const chapters = RIEMANN_ALL_CHAPTERS.filter((c) => c.partId === part.id);
                  return (
                    <section key={part.id} className="border-t border-[#1b1b22] pt-10">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <div>
                          <span className="font-mono text-xs uppercase tracking-widest text-[#71717a]">
                            PART {part.roman} · {part.label}
                          </span>
                          <h2 className="mt-1 text-2xl font-semibold text-[#f2f2f2]">
                            {part.title}
                          </h2>
                          <p className="mt-1 text-sm text-[#8f9ba8]">{part.subtitle}</p>
                        </div>
                      </div>

                      {/* Part Milestone Box */}
                      <div className="mt-5 rounded-md border border-[#23232f] bg-[#0d0c12] px-4 py-3.5">
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#8f9ba8]">
                          本階段里程碑 · MILESTONE
                        </span>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#e4e4e7]">
                          <MathText text={part.milestone} />
                        </p>
                      </div>

                      {/* Chapter List */}
                      <div className="mt-5 divide-y divide-[#181820] rounded-md border border-[#1f1f27] bg-[#0a090f]">
                        {chapters.map((ch) => {
                          const isDone = completedIds.includes(ch.id);
                          return (
                            <button
                              key={ch.id}
                              type="button"
                              onClick={() => navigateTo(ch.id)}
                              className="group flex w-full items-start justify-between gap-4 p-4 text-left transition hover:bg-[#111018]"
                            >
                              <div className="flex items-start gap-3.5">
                                <span
                                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border font-mono text-xs ${
                                    isDone
                                      ? 'border-[#a3e635] bg-[#a3e635]/15 text-[#a3e635]'
                                      : 'border-[#272732] text-[#8f9ba8]'
                                  }`}
                                >
                                  {isDone ? <Check className="h-3.5 w-3.5" /> : String(ch.number).padStart(2, '0')}
                                </span>
                                <div>
                                  <h3 className="text-sm font-semibold text-[#f2f2f2] group-hover:underline">
                                    第 {ch.number} 章：<MathText text={ch.title} />
                                  </h3>
                                  <p className="mt-1 text-xs leading-relaxed text-[#8f9ba8]">
                                    <MathText text={ch.subtitle} />
                                  </p>
                                </div>
                              </div>
                              <div className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-[#71717a]">
                                <span>{ch.estimatedMinutes}m</span>
                                <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:text-[#f2f2f2]" />
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Part Classic Resources */}
                      <PartResourcesSection part={part} />
                    </section>
                  );
                })}
              </div>
            </div>
          ) : (
            currentChapter &&
            currentPart && (
              <article>
                {/* Part Milestone Top Banner */}
                <div className="mb-8 rounded-md border border-[#1f1f27] bg-[#0d0c12] px-4 py-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#8f9ba8]">
                      PART {currentPart.roman} · {currentPart.title} · 本階段里程碑
                    </span>
                    <button
                      type="button"
                      onClick={() => navigateTo('overview')}
                      className="font-mono text-[11px] text-[#71717a] hover:text-[#f2f2f2]"
                    >
                      返回全書總覽
                    </button>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#d4d4d8]">
                    <MathText text={currentPart.milestone} />
                  </p>
                </div>

                {/* Chapter Header */}
                <header className="border-b border-[#1b1b22] pb-7">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-[#8f9ba8]">
                    <span>CHAPTER {String(currentChapter.number).padStart(2, '0')} / 09</span>
                    <span>·</span>
                    <span>約 {currentChapter.estimatedMinutes} 分鐘</span>
                    {completedIds.includes(currentChapter.id) && (
                      <span className="inline-flex items-center gap-1 rounded border border-[#a3e635]/50 bg-[#a3e635]/10 px-2 py-0.5 text-[11px] text-[#a3e635]">
                        <Check className="h-3 w-3" />
                        已讀完
                      </span>
                    )}
                  </div>
                  <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#f2f2f2] sm:text-3xl">
                    <MathText text={currentChapter.title} />
                  </h1>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9ca3af] sm:text-base">
                    <MathText text={currentChapter.subtitle} />
                  </p>

                  {/* Prerequisites */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-[11px]">
                    <span className="font-mono text-[#71717a]">先備知識：</span>
                    {currentChapter.prerequisites.map((pre) => (
                      <span
                        key={pre}
                        className="rounded border border-[#22222c] bg-[#0e0d14] px-2 py-0.5 text-[#a1a1aa]"
                      >
                        <MathText text={pre} />
                      </span>
                    ))}
                  </div>

                  <p className="mt-5 rounded-md border border-[#1c1c24] bg-[#0b0a10] p-4 text-sm leading-relaxed text-[#d4d4d8]">
                    <MathText text={currentChapter.leadSummary} />
                  </p>
                </header>

                {/* Sections */}
                <div className="mt-10 space-y-12">
                  {currentChapter.sections.map((sec) => (
                    <section key={sec.id}>
                      <div className="border-b border-[#181820] pb-2.5">
                        <h2 className="text-lg font-semibold text-[#f2f2f2] sm:text-xl">
                          <MathText text={sec.heading} />
                        </h2>
                        {sec.englishSubtitle && (
                          <div className="mt-0.5 font-mono text-[11px] text-[#71717a]">
                            {sec.englishSubtitle}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 space-y-4 text-sm leading-[1.9] text-[#d4d4d8] sm:text-[15px]">
                        {sec.paragraphs.map((p, idx) => (
                          <p key={idx}>
                            <MathText text={p} />
                          </p>
                        ))}
                      </div>

                      {sec.table && <AcademicTable table={sec.table} />}
                      {sec.displayEquation && <MathDisplay tex={sec.displayEquation} />}
                      {sec.theorem && <FormalTheoremBox box={sec.theorem} />}
                      {sec.derivation && <DerivationList steps={sec.derivation} />}
                      {sec.whyNote && <WhyDisclosure note={sec.whyNote} />}
                      {sec.codeBlock && <LeanCodeBlock block={sec.codeBlock} />}

                      {sec.interactiveId === 'complex-plane' && <ComplexPlaneVisualizer />}
                      {sec.interactiveId === 'prime-staircase' && <PrimeStaircaseSimulator />}
                      {sec.interactiveId === 'dependency-roadmap' && (
                        <DependencyRoadmap onJumpToChapter={(id) => navigateTo(id)} />
                      )}
                    </section>
                  ))}
                </div>

                {/* End-of-Chapter Graduated Checkpoints */}
                <section className="mt-14 border-t border-[#1b1b22] pt-10">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-[#8f9ba8]">
                    CHAPTER CHECKPOINTS · 大學部漸進式挑戰
                  </span>
                  <h2 className="mt-1 text-xl font-semibold text-[#f2f2f2]">
                    概念檢核與小型推導練習
                  </h2>
                  <p className="mt-1 text-xs text-[#8f9ba8]">
                    建議先用紙筆自行推導或整理思路，再依序展開提示（Hint）與完整解答核對。
                  </p>
                  <div className="mt-5 space-y-4">
                    {currentChapter.checkpoints.map((cp, idx) => (
                      <CheckpointCard key={cp.id} item={cp} index={idx} />
                    ))}
                  </div>
                </section>

                {/* Part Resources */}
                <PartResourcesSection part={currentPart} />

                {/* Bottom Navigation & Completion */}
                <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-[#1b1b22] pt-6">
                  {prevChapter ? (
                    <button
                      type="button"
                      onClick={() => navigateTo(prevChapter.id)}
                      className="inline-flex items-center gap-2 rounded-md border border-[#242430] bg-[#0e0d14] px-3.5 py-2 text-xs text-[#d4d4d8] hover:border-[#52525b] hover:text-[#f2f2f2]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      第 {prevChapter.number} 章：<MathText text={prevChapter.title} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => navigateTo('overview')}
                      className="inline-flex items-center gap-2 rounded-md border border-[#242430] bg-[#0e0d14] px-3.5 py-2 text-xs text-[#d4d4d8] hover:border-[#52525b] hover:text-[#f2f2f2]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      全書總覽
                    </button>
                  )}

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleChapterComplete(currentChapter.id)}
                      className={`inline-flex items-center gap-1.5 rounded-md border px-3.5 py-2 text-xs font-medium transition ${
                        completedIds.includes(currentChapter.id)
                          ? 'border-[#a3e635]/70 bg-[#a3e635]/10 text-[#a3e635]'
                          : 'border-[#2f2f3c] bg-[#12111a] text-[#e4e4e7] hover:border-[#e4e4e7]'
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      {completedIds.includes(currentChapter.id) ? '已完成本章' : '標記本章已讀完'}
                    </button>

                    {nextChapter && (
                      <button
                        type="button"
                        onClick={() => {
                          if (!completedIds.includes(currentChapter.id)) {
                            setCompletedIds((prev) => [...prev, currentChapter.id]);
                          }
                          navigateTo(nextChapter.id);
                        }}
                        className="inline-flex items-center gap-2 rounded-md border border-[#f2f2f2] bg-[#f2f2f2] px-4 py-2 text-xs font-semibold text-[#08070b] transition hover:bg-[#d4d4d8]"
                      >
                        下一章：第 {nextChapter.number} 章
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </footer>
              </article>
            )
          )}
        </main>
      </div>
    </div>
  );
}
