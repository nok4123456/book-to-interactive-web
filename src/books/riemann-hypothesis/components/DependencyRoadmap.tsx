import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface RoadmapNode {
  id: string;
  partLabel: string;
  title: string;
  chapterId?: string;
  role: string;
  prereqs: string[];
  unlocks: string[];
  keyTools: string[];
}

const NODES: RoadmapNode[] = [
  {
    id: 'n-euler',
    partLabel: '階段一 · 第 1–2 章',
    title: '質數階梯與歐拉乘積',
    chapterId: 'ch-2',
    role: '將算術基本定理翻譯為絕對收斂的無窮乘積，建立數論與解析函數的第一道橋樑。',
    prereqs: [],
    unlocks: ['n-cont', 'n-dirichlet'],
    keyTools: ['π(x) 與 Li(x)', '歐拉乘積', 'Re(s) > 1 無零點'],
  },
  {
    id: 'n-cont',
    partLabel: '階段一 · 第 3 章',
    title: '複數平面與解析延拓',
    chapterId: 'ch-3',
    role: '透過唯一性定理與交錯 η 函數跨過 Re(s)=1 邊界，定義臨界帶與臨界線。',
    prereqs: ['n-euler'],
    unlocks: ['n-gamma', 'n-pnt'],
    keyTools: ['唯一性定理', 'Dirichlet η(s)', '臨界帶 0 < Re(s) < 1'],
  },
  {
    id: 'n-dirichlet',
    partLabel: '階段二 · 第 4 章',
    title: '算術函數與 Dirichlet 級數',
    chapterId: 'ch-4',
    role: '建立 Dirichlet 卷積代數，導出 −ζ\'(s)/ζ(s) = Σ Λ(n)n⁻ˢ，把零點轉成留數。',
    prereqs: ['n-euler'],
    unlocks: ['n-pnt', 'n-explicit'],
    keyTools: ['Möbius μ(n)', 'von Mangoldt Λ(n)', '對數導數留數'],
  },
  {
    id: 'n-gamma',
    partLabel: '階段二 · 第 5 章',
    title: 'Gamma 函數與函數方程式',
    chapterId: 'ch-5',
    role: '以 Mellin 變換與 Poisson 求和推導 ξ(s) = ξ(1−s)，完成全平面延拓並定位平凡零點。',
    prereqs: ['n-cont'],
    unlocks: ['n-explicit', 'n-automorphic'],
    keyTools: ['Mellin 變換', 'Jacobi θ(t) 模變換', '完備函數 ξ(s)'],
  },
  {
    id: 'n-pnt',
    partLabel: '階段二 · 第 6 章',
    title: '質數定理的複變分析證明',
    chapterId: 'ch-6',
    role: '用 3-4-1 不等式排除 Re(s)=1 零點，再由 Newman 輪廓積分推得 ψ(x) ~ x。',
    prereqs: ['n-cont', 'n-dirichlet'],
    unlocks: ['n-explicit'],
    keyTools: ['3-4-1 三角不等式', 'Newman 解析定理', 'ζ(1+it) ≠ 0'],
  },
  {
    id: 'n-explicit',
    partLabel: '階段三 · 第 7 章',
    title: '黎曼 1859 原著與顯式公式',
    chapterId: 'ch-7',
    role: '將每個非平凡零點 ρ 轉為精準修正質數分布的波，建立零點實部與誤差階的嚴格對應。',
    prereqs: ['n-dirichlet', 'n-gamma', 'n-pnt'],
    unlocks: ['n-weil', 'n-lean'],
    keyTools: ['Hadamard 乘積', 'J(x) 顯式公式', '零點計數 N(T)'],
  },
  {
    id: 'n-weil',
    partLabel: '階段三 · 第 8 章',
    title: '韋伊猜想與 2026 年新證明',
    chapterId: 'ch-8',
    role: '沿 Stepanov 有限體高重數方法出發，藉串聯 √X 個 Theta 提升把幾何論證帶回整數域。',
    prereqs: ['n-explicit', 'n-automorphic'],
    unlocks: ['n-lean'],
    keyTools: ['有限體曲線與 Frobenius', 'Stepanov 重數法', 'Theta 提升（2026）'],
  },
  {
    id: 'n-automorphic',
    partLabel: '研究所銜接地圖',
    title: '代數幾何與自守形式（進階）',
    chapterId: 'ch-8',
    role: '通往現代數論研究的核心先備：從橢圓曲線、上同調到 Langlands 綱領與自守 L-函數。',
    prereqs: ['n-gamma'],
    unlocks: ['n-weil'],
    keyTools: ['代數曲線與 étale 上同調', '模形式與 Hecke 算子', '自守表示與 Theta 對應'],
  },
  {
    id: 'n-lean',
    partLabel: '階段三 · 第 9 章',
    title: 'Lean 4 形式化驗證機制',
    chapterId: 'ch-9',
    role: '以依賴型別論將黎曼猜想寫成 Mathlib 命題，交由極小驗證核心逐行把關無漏洞。',
    prereqs: ['n-explicit', 'n-weil'],
    unlocks: [],
    keyTools: ['Curry–Howard 對應', 'Mathlib RiemannHypothesis', '獨立核心驗證'],
  },
];

export function DependencyRoadmap({
  onJumpToChapter,
}: {
  onJumpToChapter?: (chapterId: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>('n-weil');
  const selected = NODES.find((n) => n.id === selectedId) ?? NODES[0];

  const getRelation = (id: string): 'selected' | 'prereq' | 'unlock' | 'neutral' => {
    if (id === selected.id) return 'selected';
    if (selected.prereqs.includes(id)) return 'prereq';
    if (selected.unlocks.includes(id)) return 'unlock';
    return 'neutral';
  };

  const columns = [
    { heading: '階段一・直覺', ids: ['n-euler', 'n-cont'] },
    { heading: '階段二・核心工具', ids: ['n-dirichlet', 'n-gamma', 'n-pnt'] },
    { heading: '階段三・原著與前沿', ids: ['n-explicit', 'n-automorphic', 'n-weil', 'n-lean'] },
  ];

  return (
    <div className="my-6 rounded-lg border border-[#1f1f27] bg-[#0d0c12] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1b1b22] pb-3.5">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8f9ba8]">
            INTERACTIVE 03 · PREREQUISITE DEPENDENCY MAP
          </span>
          <h4 className="mt-1 text-base font-semibold text-[#f2f2f2]">
            三階段知識依賴與研究所進階路線圖（點選任意節點檢視上下游依賴）
          </h4>
        </div>
        <div className="flex flex-wrap gap-3 text-[11px] text-[#8f9ba8]">
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[#f2f2f2]" />
            當前選取
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[#eab308]" />
            直接先備知識
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2 w-2 rounded-full bg-[#a3e635]" />
            解鎖的進階主題
          </span>
        </div>
      </div>

      {/* Interactive 3-Column Dependency Grid */}
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
        {columns.map((col) => (
          <div key={col.heading} className="space-y-2">
            <div className="font-mono text-[11px] font-medium text-[#71717a]">{col.heading}</div>
            {col.ids.map((id) => {
              const node = NODES.find((n) => n.id === id)!;
              const rel = getRelation(id);
              const style =
                rel === 'selected'
                  ? 'border-[#f2f2f2] bg-[#181720] text-[#f2f2f2]'
                  : rel === 'prereq'
                    ? 'border-[#eab308]/70 bg-[#17150e] text-[#fef08a]'
                    : rel === 'unlock'
                      ? 'border-[#a3e635]/70 bg-[#10170f] text-[#d9f99d]'
                      : 'border-[#1f1f27] bg-[#08070b] text-[#8f9ba8] hover:border-[#343444] hover:text-[#d4d4d8]';

              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSelectedId(id)}
                  className={`block w-full rounded-md border p-3 text-left transition ${style}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] opacity-75">{node.partLabel}</span>
                    {rel === 'prereq' && (
                      <span className="font-mono text-[10px] text-[#eab308]">先備</span>
                    )}
                    {rel === 'unlock' && (
                      <span className="font-mono text-[10px] text-[#a3e635]">解鎖</span>
                    )}
                  </div>
                  <div className="mt-1 text-xs font-semibold sm:text-sm">{node.title}</div>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Selected Node Detail Card */}
      <div className="mt-4 rounded-md border border-[#242430] bg-[#08070b] p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[11px] text-[#8f9ba8]">{selected.partLabel}</span>
            <h5 className="mt-0.5 text-sm font-semibold text-[#f2f2f2]">{selected.title}</h5>
          </div>
          {selected.chapterId && onJumpToChapter && (
            <button
              type="button"
              onClick={() => onJumpToChapter(selected.chapterId!)}
              className="inline-flex items-center gap-1.5 rounded border border-[#2f2f3c] bg-[#13121a] px-3 py-1.5 text-xs font-medium text-[#f2f2f2] transition hover:border-[#e4e4e7]"
            >
              前往對應章節
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#d4d4d8]">{selected.role}</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {selected.keyTools.map((tool) => (
            <span
              key={tool}
              className="rounded border border-[#23232e] bg-[#100f16] px-2 py-0.5 font-mono text-[11px] text-[#a1a1aa]"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
