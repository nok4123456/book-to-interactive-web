import { useState } from 'react';
import { MathText } from './MathText';

interface PlaneFeature {
  id: string;
  kind: 'region' | 'pole' | 'trivial' | 'nontrivial' | 'line';
  title: string;
  coordLabel: string;
  summary: string;
  detail: string;
}

const NONTRIVIAL_GAMMAS = [
  14.134725,
  21.02204,
  25.010858,
  30.424876,
  32.935062,
  37.586178,
  40.918719,
  43.327073,
];

const TRIVIAL_ZEROS = [-2, -4, -6, -8];

const REGION_INFO: Record<string, PlaneFeature> = {
  'convergence-zone': {
    id: 'convergence-zone',
    kind: 'region',
    title: '絕對收斂半平面（Half-Plane of Convergence）',
    coordLabel: '$\\operatorname{Re}(s) > 1$',
    summary: '級數 $\\sum n^{-s}$ 與歐拉乘積 $\\prod_p (1-p^{-s})^{-1}$ 雙雙絕對收斂，且此區內完全沒有零點。',
    detail:
      '由於歐拉乘積絕對收斂且每個因子 $(1-p^{-s})^{-1} \\neq 0$，這裡不會出現任何 $\\zeta(s)=0$ 的解。這就是把零點往左限制的第一道高牆。',
  },
  'critical-strip': {
    id: 'critical-strip',
    kind: 'region',
    title: '臨界帶（Critical Strip）',
    coordLabel: '$0 < \\operatorname{Re}(s) < 1$',
    summary: '所有非平凡零點（Nontrivial Zeros）的居住範圍，左右以 $\\operatorname{Re}(s)=0$ 與 $\\operatorname{Re}(s)=1$ 為界。',
    detail:
      '第六章會證明 $\\zeta(1+it) \\neq 0$，搭配函數方程式的對稱性立即排除 $\\operatorname{Re}(s)=0$，因此全部非平凡零點嚴格落在開帶狀區 $0 < \\operatorname{Re}(s) < 1$ 內。',
  },
  'critical-line': {
    id: 'critical-line',
    kind: 'line',
    title: '臨界線（Critical Line）',
    coordLabel: '$\\operatorname{Re}(s) = \\frac{1}{2}$',
    summary: '函數方程式 $\\xi(s) = \\xi(1-s)$ 的對稱軸；黎曼猜想宣稱所有非平凡零點全落在此線上。',
    detail:
      '若非平凡零點全在此線上，則顯式公式裡每一道波的振幅都被鎖在 $x^{1/2} = \\sqrt{x}$，對應質數誤差的最佳平方根對消界 $O(\\sqrt{x}\\ln x)$。',
  },
  'pole-1': {
    id: 'pole-1',
    kind: 'pole',
    title: '唯一奇點：一階極點（Simple Pole）',
    coordLabel: '$s = 1$',
    summary: '$\\zeta(s)$ 在整個複平面上唯一的極點，留數 $\\operatorname{Res}_{s=1}\\zeta(s) = 1$。',
    detail:
      '此極點正是質數定理主項的來源！在輪廓積分裡，$-\\frac{\\zeta\'(s)}{\\zeta(s)}\\frac{x^s}{s}$ 在 $s=1$ 處的留數恰好等於 $x$，直接產出 $\\psi(x) \\sim x$（亦即 $\\pi(x) \\sim \\operatorname{Li}(x)$）。',
  },
  'left-plane': {
    id: 'left-plane',
    kind: 'region',
    title: '左半解析延拓區（Trivial Zero Region）',
    coordLabel: '$\\operatorname{Re}(s) < 0$',
    summary: '僅在負偶數 $s = -2, -4, -6, \\dots$ 存在平凡零點，其餘點皆非零。',
    detail:
      '由函數方程式 $\\zeta(s) = 2^s\\pi^{s-1}\\sin(\\frac{\\pi s}{2})\\Gamma(1-s)\\zeta(1-s)$ 可知，當 $s$ 為負偶數時 $\\sin(\\pi s/2)=0$，使 $\\zeta(-2k)=0$。',
  },
};

export function ComplexPlaneVisualizer() {
  const [selected, setSelected] = useState<PlaneFeature>(REGION_INFO['critical-line']);
  const [showSymmetryHint, setShowSymmetryHint] = useState(false);

  // SVG coordinate mapping: Re(s) in [-9.5, 4.5], Im(s) in [-48, 48]
  const width = 640;
  const height = 360;
  const xMin = -9.5;
  const xMax = 4.5;
  const yMax = 48;

  const toX = (re: number) => ((re - xMin) / (xMax - xMin)) * width;
  const toY = (im: number) => ((yMax - im) / (2 * yMax)) * height;

  const xZero = toX(0);
  const xHalf = toX(0.5);
  const xOne = toX(1);
  const yZero = toY(0);

  return (
    <div className="my-6 rounded-lg border border-[#1f1f27] bg-[#0d0c12] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1b1b22] pb-3.5">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#8f9ba8]">
            INTERACTIVE 01 · COMPLEX s-PLANE
          </span>
          <h4 className="mt-1 text-base font-semibold text-[#f2f2f2]">
            複數平面臨界帶互動圖示
          </h4>
        </div>
        <button
          type="button"
          onClick={() => setShowSymmetryHint((v) => !v)}
          className={`rounded border px-3 py-1.5 text-xs transition ${
            showSymmetryHint
              ? 'border-[#e4e4e7] bg-[#1c1b24] text-[#f2f2f2]'
              : 'border-[#272732] bg-[#08070b] text-[#a1a1aa] hover:border-[#3f3f4e] hover:text-[#f2f2f2]'
          }`}
        >
          {showSymmetryHint ? '隱藏：反設偏離臨界線的四點對稱' : '檢視：若零點偏離臨界線的對稱群'}
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* SVG Complex Plane */}
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-md border border-[#1c1c24] bg-[#08070b]">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="h-auto w-full select-none"
              role="img"
              aria-label="黎曼 Zeta 函數複數平面收斂區、臨界帶、臨界線、極點與零點互動圖"
            >
              {/* Left plane clickable area */}
              <rect
                x={0}
                y={0}
                width={xZero}
                height={height}
                fill="#08070b"
                className="cursor-pointer"
                onMouseEnter={() => setSelected(REGION_INFO['left-plane'])}
                onClick={() => setSelected(REGION_INFO['left-plane'])}
              />

              {/* Critical Strip 0 < Re(s) < 1 */}
              <rect
                x={xZero}
                y={0}
                width={xOne - xZero}
                height={height}
                fill={selected.id === 'critical-strip' ? '#1c1b28' : '#14131c'}
                className="cursor-pointer transition-colors"
                onMouseEnter={() => setSelected(REGION_INFO['critical-strip'])}
                onClick={() => setSelected(REGION_INFO['critical-strip'])}
              />

              {/* Convergence region Re(s) > 1 */}
              <rect
                x={xOne}
                y={0}
                width={width - xOne}
                height={height}
                fill={selected.id === 'convergence-zone' ? '#171d1b' : '#101413'}
                className="cursor-pointer transition-colors"
                onMouseEnter={() => setSelected(REGION_INFO['convergence-zone'])}
                onClick={() => setSelected(REGION_INFO['convergence-zone'])}
              />

              {/* Grid lines */}
              {[-8, -6, -4, -2, 2, 4].map((re) => (
                <line
                  key={`gx-${re}`}
                  x1={toX(re)}
                  y1={0}
                  x2={toX(re)}
                  y2={height}
                  stroke="#17171f"
                  strokeWidth="1"
                />
              ))}
              {[-30, -15, 15, 30].map((im) => (
                <line
                  key={`gy-${im}`}
                  x1={0}
                  y1={toY(im)}
                  x2={width}
                  y2={toY(im)}
                  stroke="#17171f"
                  strokeWidth="1"
                />
              ))}

              {/* Real axis and Imaginary axis */}
              <line x1={0} y1={yZero} x2={width} y2={yZero} stroke="#363645" strokeWidth="1.2" />
              <line x1={xZero} y1={0} x2={xZero} y2={height} stroke="#363645" strokeWidth="1.2" />
              {/* Re(s) = 1 boundary */}
              <line
                x1={xOne}
                y1={0}
                x2={xOne}
                y2={height}
                stroke="#4b5563"
                strokeWidth="1"
                strokeDasharray="4 4"
              />

              {/* Critical line Re(s) = 1/2 */}
              <line
                x1={xHalf}
                y1={0}
                x2={xHalf}
                y2={height}
                stroke="#e4e4e7"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
              {/* Wide invisible hit target for Critical Line */}
              <rect
                x={xHalf - 7}
                y={0}
                width={14}
                height={height}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setSelected(REGION_INFO['critical-line'])}
                onClick={() => setSelected(REGION_INFO['critical-line'])}
              />

              {/* Optional hypothetical off-line symmetry quartet */}
              {showSymmetryHint && (
                <g>
                  <rect
                    x={toX(0.22)}
                    y={toY(27)}
                    width={toX(0.78) - toX(0.22)}
                    height={toY(-27) - toY(27)}
                    fill="none"
                    stroke="#eab308"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  {[
                    [0.78, 27],
                    [0.78, -27],
                    [0.22, 27],
                    [0.22, -27],
                  ].map(([re, im], idx) => (
                    <circle
                      key={`hyp-${idx}`}
                      cx={toX(re)}
                      cy={toY(im)}
                      r="4"
                      fill="#08070b"
                      stroke="#eab308"
                      strokeWidth="1.6"
                    />
                  ))}
                  <text x={toX(1.15)} y={toY(27) + 3} fontSize="10" fill="#eab308">
                    假設偏離點形成四點矩形
                  </text>
                </g>
              )}

              {/* Trivial Zeros s = -2, -4, -6, -8 */}
              {TRIVIAL_ZEROS.map((z) => {
                const feat: PlaneFeature = {
                  id: `trivial-${z}`,
                  kind: 'trivial',
                  title: `平凡零點（Trivial Zero）s = ${z}`,
                  coordLabel: `$s = ${z} + 0i$`,
                  summary: `位於負實軸上的平凡零點，源自函數方程式中 $\\sin(\\pi s/2) = 0$（或 $\\Gamma(s/2)$ 的一階極點）。`,
                  detail:
                    '因為它們的位置完全由 Gamma 函數決定、與質數分布的細微震盪幾乎無關（僅在顯式公式貢獻平滑尾項），故稱為「平凡」零點。',
                };
                const active = selected.id === feat.id;
                return (
                  <g
                    key={feat.id}
                    className="cursor-pointer"
                    onMouseEnter={() => setSelected(feat)}
                    onClick={() => setSelected(feat)}
                  >
                    <circle cx={toX(z)} cy={yZero} r={10} fill="transparent" />
                    <circle
                      cx={toX(z)}
                      cy={yZero}
                      r={active ? 5.5 : 4}
                      fill={active ? '#f2f2f2' : '#71717a'}
                      stroke="#08070b"
                      strokeWidth="1.5"
                    />
                    <text
                      x={toX(z)}
                      y={yZero + 17}
                      textAnchor="middle"
                      fontSize="10"
                      fill="#71717a"
                    >
                      {z}
                    </text>
                  </g>
                );
              })}

              {/* Simple Pole at s = 1 */}
              <g
                className="cursor-pointer"
                onMouseEnter={() => setSelected(REGION_INFO['pole-1'])}
                onClick={() => setSelected(REGION_INFO['pole-1'])}
              >
                <circle cx={xOne} cy={yZero} r={12} fill="transparent" />
                <circle
                  cx={xOne}
                  cy={yZero}
                  r={selected.id === 'pole-1' ? 6.5 : 5}
                  fill="#08070b"
                  stroke="#ef4444"
                  strokeWidth="2"
                />
                <line x1={xOne - 3.5} y1={yZero - 3.5} x2={xOne + 3.5} y2={yZero + 3.5} stroke="#ef4444" strokeWidth="1.5" />
                <line x1={xOne + 3.5} y1={yZero - 3.5} x2={xOne - 3.5} y2={yZero + 3.5} stroke="#ef4444" strokeWidth="1.5" />
                <text x={xOne + 8} y={yZero + 16} fontSize="10" fill="#ef4444" fontWeight="600">
                  s=1 (極點)
                </text>
              </g>

              {/* Nontrivial Zeros 1/2 ± i*gamma_k */}
              {NONTRIVIAL_GAMMAS.map((gamma, idx) =>
                [1, -1].map((sign) => {
                  const im = sign * gamma;
                  const id = `nt-${idx + 1}-${sign > 0 ? 'p' : 'm'}`;
                  const feat: PlaneFeature = {
                    id,
                    kind: 'nontrivial',
                    title: `第 ${idx + 1} 對非平凡零點（${sign > 0 ? '上半平面' : '共軛點'}）`,
                    coordLabel: `$\\rho_{${idx + 1}} = \\frac{1}{2} ${sign > 0 ? '+' : '-'} ${gamma.toFixed(6)}i$`,
                    summary: `在顯式公式中貢獻頻率 $\\gamma_{${idx + 1}} \\approx ${gamma.toFixed(2)}$、振幅 $\\sim x^{1/2}$ 的質數修正波。`,
                    detail:
                      '每對共軛零點 $\\frac{1}{2} \\pm i\\gamma_k$ 合併後產生實值餘弦震盪，對質數階梯曲線做高頻微調。',
                  };
                  const active = selected.id === id;
                  return (
                    <g
                      key={id}
                      className="cursor-pointer"
                      onMouseEnter={() => setSelected(feat)}
                      onClick={() => setSelected(feat)}
                    >
                      <circle cx={xHalf} cy={toY(im)} r={9} fill="transparent" />
                      <circle
                        cx={xHalf}
                        cy={toY(im)}
                        r={active ? 5.5 : 3.5}
                        fill={active ? '#a3e635' : '#e4e4e7'}
                        stroke="#08070b"
                        strokeWidth="1.2"
                      />
                    </g>
                  );
                }),
              )}

              {/* Axis & Zone Annotations */}
              <text x={width - 10} y={yZero - 8} textAnchor="end" fontSize="10" fill="#71717a">
                Re(s)
              </text>
              <text x={xZero - 8} y={14} textAnchor="end" fontSize="10" fill="#71717a">
                Im(s)
              </text>
              <text x={toX(2.75)} y={24} textAnchor="middle" fontSize="10" fill="#86efac">
                收斂區 Re(s) &gt; 1
              </text>
              <text x={xHalf} y={height - 10} textAnchor="middle" fontSize="10" fill="#e4e4e7">
                臨界線 Re(s)=1/2
              </text>
              <text x={toX(-5)} y={24} textAnchor="middle" fontSize="10" fill="#71717a">
                左半平面（平凡零點 s = -2k）
              </text>
            </svg>
          </div>

          <div className="mt-2.5 flex flex-wrap gap-4 text-[11px] text-[#8f9ba8]">
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#e4e4e7]" />
              非平凡零點（共 8 對）
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#71717a]" />
              平凡零點（−2, −4, −6, −8）
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full border border-[#ef4444]" />
              一階極點（s = 1）
            </span>
          </div>
        </div>

        {/* Inspector Panel */}
        <div className="flex flex-col justify-between rounded-md border border-[#1f1f27] bg-[#08070b] p-4 lg:col-span-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#71717a]">
              INSPECTOR · HOVER OR CLICK
            </span>
            <h5 className="mt-1.5 text-sm font-semibold text-[#f2f2f2]">{selected.title}</h5>
            <div className="mt-2 inline-block rounded border border-[#272732] bg-[#111017] px-2.5 py-1 text-xs text-[#f2f2f2]">
              <MathText text={selected.coordLabel} />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#d4d4d8]">
              <MathText text={selected.summary} />
            </p>
            <p className="mt-2.5 border-t border-[#1b1b22] pt-2.5 text-xs leading-relaxed text-[#8f9ba8]">
              <MathText text={selected.detail} />
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#1b1b22] pt-3">
            {(['convergence-zone', 'critical-strip', 'critical-line', 'pole-1'] as const).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setSelected(REGION_INFO[k])}
                className={`rounded border px-2 py-1 text-[11px] transition ${
                  selected.id === k
                    ? 'border-[#e4e4e7] bg-[#1a1922] text-[#f2f2f2]'
                    : 'border-[#23232e] text-[#8f9ba8] hover:text-[#f2f2f2]'
                }`}
              >
                {k === 'convergence-zone'
                  ? '收斂區'
                  : k === 'critical-strip'
                    ? '臨界帶'
                    : k === 'critical-line'
                      ? '臨界線'
                      : '極點 s=1'}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
