import { useState } from 'react';
import { simulateAutomationMalthus, AutomationMalthusInput } from '../../lib/simulations';
import { LabMissionChecklist } from './LabMissionChecklist';

interface LabProps {
  onAllMissionsComplete?: () => void;
}

const PRESETS: { label: string; desc: string; state: AutomationMalthusInput }[] = [
  {
    label: '古代起點（沒糧倉、常打仗）',
    desc: '看看沒蓋糧倉前的原始狀態',
    state: {
      automationRate: 10,
      demandElasticity: 35,
      populationCapped: false,
      volatilitySmoothing: 15,
      inequality: 45,
      timescale: 'medium',
    },
  },
  {
    label: '不完美自動化：兩小時高薪奇景',
    desc: '90% 給 AI 做＋大家瘋搶真人服務',
    state: {
      automationRate: 90,
      demandElasticity: 95,
      populationCapped: true,
      volatilitySmoothing: 75,
      inequality: 25,
      timescale: 'long',
    },
  },
  {
    label: '全自動化＋全球控人口',
    desc: '100% 零工時，大家靠收租過爽日子',
    state: {
      automationRate: 100,
      demandElasticity: 50,
      populationCapped: true,
      volatilitySmoothing: 90,
      inequality: 20,
      timescale: 'deep',
    },
  },
  {
    label: '不管人口的未來（摔回窮日子）',
    desc: '100% 自動化卻放任人口／數位人暴增',
    state: {
      automationRate: 100,
      demandElasticity: 50,
      populationCapped: false,
      volatilitySmoothing: 80,
      inequality: 65,
      timescale: 'deep',
    },
  },
];

export function LabDay1Automation({ onAllMissionsComplete }: LabProps) {
  const [input, setInput] = useState<AutomationMalthusInput>(PRESETS[0].state);
  const res = simulateAutomationMalthus(input);

  const missions = [
    {
      id: 'd1-m1',
      title: '調出「糧倉悖論」：蓋糧倉止戰爭，結果平均生活反而掉到 25 分以下',
      hint: '保持「控住人口」關閉、時間選「中期（一兩百年）」，把「防災與和平（蓋糧倉）」拉高到 80% 以上！',
      isMetNow:
        !input.populationCapped &&
        input.timescale === 'medium' &&
        input.volatilitySmoothing >= 80 &&
        res.avgWelfare <= 25,
    },
    {
      id: 'd1-m2',
      title: '調出「不完美自動化高薪奇景」：AI 搶走 85%～96% 工作，人類時薪反而衝破 110',
      hint: '把 AI 替代率調在 85%–96% 之間，同時把「大家搶買真人服務的程度」拉高到 85% 以上！',
      isMetNow:
        input.automationRate >= 85 &&
        input.automationRate <= 96 &&
        res.humanWageIndex >= 110,
    },
  ];

  return (
    <div className="space-y-6">
      <LabMissionChecklist missions={missions} onAllComplete={onAllMissionsComplete} />

      {/* Preset Bar */}
      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
        <p className="mb-2.5 text-xs font-semibold text-[var(--ink-secondary)]">
          懶人情境按鈕（也可以自己拉下面的滑桿慢慢玩）
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {PRESETS.map((preset) => (
            <button
              key={preset.label}
              type="button"
              onClick={() => setInput(preset.state)}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-left transition hover:border-[var(--accent-primary)]"
            >
              <div className="text-xs font-bold text-[var(--ink-primary)]">{preset.label}</div>
              <div className="mt-1 text-[11px] text-[var(--ink-muted)]">{preset.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls */}
        <section className="space-y-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-5">
          <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">動手調調看</h2>

          <div>
            <div className="mb-1 flex justify-between text-xs font-medium">
              <label htmlFor="auto-rate">AI 跟機器人搶走多少工作？</label>
              <span className="font-mono-tech font-semibold text-[var(--accent-primary)]">{input.automationRate}%</span>
            </div>
            <input
              id="auto-rate"
              type="range"
              min={0}
              max={100}
              value={input.automationRate}
              onChange={(e) => setInput({ ...input, automationRate: Number(e.target.value) })}
              className="lab-slider w-full"
            />
            <p className="mt-1 text-[11px] text-[var(--ink-muted)]">100%＝全給 AI 做、人人零工時；85–96% 看看薪水怎麼拉扯。</p>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-medium">
              <label htmlFor="demand-elast">有錢後大家多搶著買「真人專屬服務」？</label>
              <span className="font-mono-tech font-semibold text-[var(--accent-primary)]">{input.demandElasticity}%</span>
            </div>
            <input
              id="demand-elast"
              type="range"
              min={0}
              max={100}
              value={input.demandElasticity}
              onChange={(e) => setInput({ ...input, demandElasticity: Number(e.target.value) })}
              className="lab-slider w-full"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-medium">
              <label htmlFor="smooth-vol">防災與和平程度（蓋糧倉、救濟、少打仗）</label>
              <span className="font-mono-tech font-semibold text-[var(--accent-brass)]">{input.volatilitySmoothing}%</span>
            </div>
            <input
              id="smooth-vol"
              type="range"
              min={0}
              max={100}
              value={input.volatilitySmoothing}
              onChange={(e) => setInput({ ...input, volatilitySmoothing: Number(e.target.value) })}
              className="lab-slider w-full"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-medium">
              <label htmlFor="ineq-slider">貧富差距大小（薄冰大家都平 ↔ 冰山少數超富）</label>
              <span className="font-mono-tech font-semibold text-[var(--ink-primary)]">{input.inequality}%</span>
            </div>
            <input
              id="ineq-slider"
              type="range"
              min={0}
              max={100}
              value={input.inequality}
              onChange={(e) => setInput({ ...input, inequality: Number(e.target.value) })}
              className="lab-slider w-full"
            />
          </div>

          <div className="flex items-center justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3">
            <div>
              <div className="text-xs font-semibold text-[var(--ink-primary)]">全球一起控住人口（不放任暴增）</div>
              <div className="text-[11px] text-[var(--ink-muted)]">關掉就能親眼看見馬爾薩斯陷阱</div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={input.populationCapped}
              onClick={() => setInput({ ...input, populationCapped: !input.populationCapped })}
              className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                input.populationCapped ? 'bg-[var(--accent-sage)]' : 'bg-[var(--border-strong)]'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                  input.populationCapped ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold text-[var(--ink-secondary)]">把時間快轉到多久以後看？</span>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  ['short', '短期（幾十年內）'],
                  ['medium', '中期（一兩百年）'],
                  ['long', '長期（千年工業）'],
                  ['deep', '深遠未來（太空）'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setInput({ ...input, timescale: key })}
                  className={`rounded border px-3 py-2 text-xs font-medium transition ${
                    input.timescale === key
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Live Telemetry & Visualizations */}
        <section className="space-y-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">跑出來的世界結果</h2>
            <span className="rounded bg-[var(--accent-brass-soft)] px-2.5 py-1 text-xs font-semibold text-[var(--accent-brass)]">
              {res.regimeLabel}
            </span>
          </div>

          {/* 3-Factor Share Bar */}
          <div>
            <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[var(--ink-secondary)]">
              <span>錢最後分給了誰？（人力薪水 / 機器資本 / 土地資源）</span>
              <span className="font-mono-tech">
                人力 {res.laborShare}% · 資本 {res.capitalShare}% · 土地 {res.landShare}%
              </span>
            </div>
            <div className="flex h-7 w-full overflow-hidden rounded-md border border-[var(--border-subtle)] font-mono-tech text-[11px] font-semibold text-white">
              {res.laborShare > 0 && (
                <div
                  style={{ width: `${res.laborShare}%` }}
                  className="flex items-center justify-center bg-[var(--accent-primary)] transition-all duration-300"
                >
                  {res.laborShare >= 12 ? `人力 ${res.laborShare}%` : ''}
                </div>
              )}
              {res.capitalShare > 0 && (
                <div
                  style={{ width: `${res.capitalShare}%` }}
                  className="flex items-center justify-center bg-[var(--accent-brass)] transition-all duration-300"
                >
                  {res.capitalShare >= 12 ? `資本 ${res.capitalShare}%` : ''}
                </div>
              )}
              {res.landShare > 0 && (
                <div
                  style={{ width: `${res.landShare}%` }}
                  className="flex items-center justify-center bg-[var(--accent-sage)] transition-all duration-300"
                >
                  {res.landShare >= 12 ? `土地 ${res.landShare}%` : ''}
                </div>
              )}
            </div>
          </div>

          {/* Key KPI cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <div className="text-[11px] text-[var(--ink-muted)]">人類時薪指數</div>
              <div className="mt-1 font-mono-tech text-2xl font-bold text-[var(--accent-primary)]">
                {res.humanWageIndex}
              </div>
              <div className="text-[10px] text-[var(--ink-muted)]">現在水準＝100</div>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <div className="text-[11px] text-[var(--ink-muted)]">大家平均過得好嗎</div>
              <div
                className={`mt-1 font-mono-tech text-2xl font-bold ${
                  res.avgWelfare < 35 ? 'text-[var(--accent-crimson)]' : 'text-[var(--accent-sage)]'
                }`}
              >
                {res.avgWelfare} / 100
              </div>
              <div className="text-[10px] text-[var(--ink-muted)]">勉強糊口線＝25</div>
            </div>
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <div className="text-[11px] text-[var(--ink-muted)]">總人口膨脹倍數</div>
              <div className="mt-1 font-mono-tech text-2xl font-bold text-[var(--ink-primary)]">
                {res.populationIndex}×
              </div>
              <div className="text-[10px] text-[var(--ink-muted)]">相對於原本人口</div>
            </div>
          </div>

          {/* Iceberg Model SVG Visualization */}
          <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[var(--ink-secondary)]">
              <span>冰山貧富分布圖（虛線＝勉強糊口線 25 分）</span>
              <span className="font-mono-tech text-[11px]">
                頂層 {res.eliteWelfare} · 平均 {res.avgWelfare} · 底層 {res.bottomWelfare}
              </span>
            </div>
            <svg viewBox="0 0 440 160" className="w-full" role="img" aria-label="冰山生活水準分布圖">
              <line x1="12" y1="111" x2="428" y2="111" stroke="#9b2c2c" strokeDasharray="5 4" strokeWidth="1.5" />
              <rect x="12" y="94" width="112" height="15" rx="3" fill="#faf8f4" fillOpacity="0.9" />
              <text x="16" y="105" textAnchor="start" fontSize="10" fontWeight="600" fill="#9b2c2c">
                勉強糊口線 (25)
              </text>

              {[
                { label: '頂層菁英', val: res.eliteWelfare, x: 145, color: '#b45309' },
                { label: '社會平均', val: res.avgWelfare, x: 245, color: '#1b4d5c' },
                { label: '底層族群', val: res.bottomWelfare, x: 345, color: res.bottomWelfare < 25 ? '#9b2c2c' : '#25644a' },
              ].map((bar) => {
                const h = Math.max(6, (bar.val / 100) * 115);
                const y = 140 - h;
                return (
                  <g key={bar.label}>
                    <rect x={bar.x} y={y} width="54" height={h} rx="4" fill={bar.color} opacity="0.9" />
                    <text x={bar.x + 27} y={y - 6} textAnchor="middle" fontSize="11" fontWeight="700" fill="#18212c">
                      {bar.val}
                    </text>
                    <text x={bar.x + 27} y="154" textAnchor="middle" fontSize="11" fill="#4a5568">
                      {bar.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="rounded-md border-l-4 border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]">
            <strong className="font-semibold">白話解讀：</strong>
            {res.insight}
          </div>
        </section>
      </div>
    </div>
  );
}
