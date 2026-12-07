import { useState } from 'react';
import { simulateSolburgLunaburg, simulateTimesuits, TimesuitsInput } from '../../lib/simulations';
import { LabMissionChecklist } from './LabMissionChecklist';

interface LabProps {
  onAllMissionsComplete?: () => void;
}

export function LabDay4Timesuits({ onAllMissionsComplete }: LabProps) {
  const [tab, setTab] = useState<'scale' | 'timesuits'>('timesuits');

  // Tab B: Solburg & Lunaburg
  const [bridgeMix, setBridgeMix] = useState(0);
  const [otherCountriesMixed, setOtherCountriesMixed] = useState(true);
  const scaleRes = simulateSolburgLunaburg(bridgeMix, otherCountriesMixed);

  // Tab A: Handout 15 Timesuits
  const [tsInput, setTsInput] = useState<TimesuitsInput>({
    transitionYears: 15,
    posthumanMultiplier: 18,
    memoryUpgrade: false,
    lowerDiscounting: false,
    selfAuthoring: false,
    reciprocalSympathy: false,
    outridersEnabled: false,
  });
  const [frozenDemo, setFrozenDemo] = useState(false);
  const tsRes = simulateTimesuits(tsInput);

  const equippedCount = [
    tsInput.memoryUpgrade,
    tsInput.lowerDiscounting,
    tsInput.selfAuthoring,
    tsInput.reciprocalSympathy,
  ].filter(Boolean).length;

  const missions = [
    {
      id: 'd4-m1',
      title: '調出最佳升級甜蜜點：穿好時間防護服＋派 AI 先遣隊，讓「綜合長遠價值」突破 40 且自我保留度超過 75%',
      hint: '在模式 A 勾選 3 項以上時間防護服＋開啟 AI 先遣隊，再把升級年數拉到 40–100 年之間！',
      isMetNow:
        equippedCount >= 3 &&
        tsInput.outridersEnabled &&
        tsRes.currentValue >= 40 &&
        tsRes.currentSurvival >= 75,
    },
    {
      id: 'd4-m2',
      title: '親眼見證四尺度大反轉：切到模式 B，把橋蓋通，看到「城市跟國家變多元，區域跟世界卻變單調」',
      hint: '切到模式 B，保持勾選「其他國家早有三種城」，把兩城混合程度拉到 80% 以上！',
      isMetNow: tab === 'scale' && otherCountriesMixed && bridgeMix >= 80,
    },
  ];

  // Build SVG polyline for prudential value curve
  const maxVal = Math.max(100, ...tsRes.points.map((p) => p.prudentialValue));
  const toX = (years: number) => 40 + (years / 400) * 350;
  const toY = (val: number) => 155 - (val / maxVal) * 125;
  const polyPoints = tsRes.points.map((p) => `${toX(p.years)},${toY(p.prudentialValue)}`).join(' ');

  return (
    <div className="space-y-6">
      <LabMissionChecklist missions={missions} onAllComplete={onAllMissionsComplete} />

      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-3">
        <button
          type="button"
          onClick={() => setTab('timesuits')}
          className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
            tab === 'timesuits'
              ? 'bg-[var(--accent-primary)] text-white'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
          }`}
        >
          模式 A：時間防護服與升級節奏曲線
        </button>
        <button
          type="button"
          onClick={() => setTab('scale')}
          className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
            tab === 'scale'
              ? 'bg-[var(--accent-primary)] text-white'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
          }`}
        >
          模式 B：早起城與夜貓城建橋實驗
        </button>
      </div>

      {tab === 'timesuits' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-5">
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
              升級節奏模型：花幾年升級最不傷「自己」？
            </h2>

            <div>
              <div className="mb-1 flex justify-between text-xs font-medium">
                <label htmlFor="trans-years">打算花幾年慢慢升級成後人類？</label>
                <span className="font-mono-tech font-bold text-[var(--accent-primary)]">
                  {tsInput.transitionYears} 年
                </span>
              </div>
              <input
                id="trans-years"
                type="range"
                min={1}
                max={400}
                value={tsInput.transitionYears}
                onChange={(e) => setTsInput({ ...tsInput, transitionYears: Number(e.target.value) })}
                className="lab-slider w-full"
              />
              <div className="mt-1 flex justify-between text-[10px] text-[var(--ink-muted)]">
                <span>1 年（一夜長大）</span>
                <span>建議中速平順</span>
                <span>400 年（拖太慢忘光）</span>
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs font-medium">
                <label htmlFor="ph-mult">升級後日子比現在爽幾倍？</label>
                <span className="font-mono-tech font-bold text-[var(--accent-brass)]">{tsInput.posthumanMultiplier}×</span>
              </div>
              <input
                id="ph-mult"
                type="range"
                min={2}
                max={50}
                value={tsInput.posthumanMultiplier}
                onChange={(e) => setTsInput({ ...tsInput, posthumanMultiplier: Number(e.target.value) })}
                className="lab-slider w-full"
              />
            </div>

            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
              <div className="text-xs font-semibold text-[var(--ink-secondary)]">
                先穿上「時間防護服（Timesuits）」＋先遣隊
              </div>
              {(
                [
                  ['memoryUpgrade', '強化記憶（不讓歲月把昨天的你洗掉）'],
                  ['lowerDiscounting', '減少短視近利（願意多想想未來的自己）'],
                  ['selfAuthoring', '親手寫劇本（照自己意願變，不被推著走）'],
                  ['reciprocalSympathy', '跨期互相疼愛（未來的你也感恩現在的你）'],
                  ['outridersEnabled', '派 AI 先遣隊提前拆雷（但不劇透風景）'],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  className="flex cursor-pointer items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs"
                >
                  <span className="text-[var(--ink-primary)]">{label}</span>
                  <input
                    type="checkbox"
                    checked={tsInput[key]}
                    onChange={(e) => setTsInput({ ...tsInput, [key]: e.target.checked })}
                    className="h-4 w-4 accent-[var(--accent-primary)]"
                  />
                </label>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setFrozenDemo((v) => !v)}
              className="w-full rounded-md border border-[var(--accent-primary)]/40 bg-[var(--accent-primary-soft)] px-3 py-2 text-xs font-semibold text-[var(--accent-primary)] transition hover:opacity-90"
            >
              {frozenDemo ? '解凍全地球' : '試玩《凍結實驗》：把全地球冰凍 1,000 年！'}
            </button>
            {frozenDemo && (
              <p className="rounded bg-[var(--bg-subtle)] p-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                <strong>實驗結果：</strong>日曆往後跳了 1,000 年，但右邊「還保有多少原本的你」跟「長遠價值」<strong>一點都沒掉（0% 損失）</strong>！證明真正把自我磨掉的是「變化與遺忘」，不是時間數字本身。
              </p>
            )}
          </section>

          <section className="space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-7">
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
              升級快慢 vs. 綜合長遠價值曲線
            </h2>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                <div className="text-[11px] text-[var(--ink-muted)]">還保有多少原本的你</div>
                <div className="mt-1 font-mono-tech text-2xl font-bold text-[var(--accent-primary)]">
                  {tsRes.currentSurvival}%
                </div>
              </div>
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                <div className="text-[11px] text-[var(--ink-muted)]">綜合長遠價值分數</div>
                <div className="mt-1 font-mono-tech text-2xl font-bold text-[var(--accent-sage)]">
                  {tsRes.currentValue}
                </div>
              </div>
              <div className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                <div className="text-[11px] text-[var(--ink-muted)]">最剛好的升級時長</div>
                <div className="mt-1 font-mono-tech text-2xl font-bold text-[var(--accent-brass)]">
                  約 {tsRes.optimalYears} 年
                </div>
              </div>
            </div>

            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
              <svg viewBox="0 0 420 185" className="w-full" role="img" aria-label="升級時長與長遠價值曲線圖">
                <line x1="40" y1="155" x2="395" y2="155" stroke="#c8bca8" strokeWidth="1.5" />
                <line x1="40" y1="20" x2="40" y2="155" stroke="#c8bca8" strokeWidth="1.5" />
                <line
                  x1={toX(230)}
                  y1="25"
                  x2={toX(230)}
                  y2="155"
                  stroke="#9b2c2c"
                  strokeDasharray="4 4"
                  strokeWidth="1.2"
                />
                <text x={toX(230)} y="20" textAnchor="middle" fontSize="9.5" fill="#9b2c2c">
                  拖過 230 年自然遺忘界線
                </text>

                <polyline fill="none" stroke="#1b4d5c" strokeWidth="3" points={polyPoints} />

                <circle cx={toX(tsRes.optimalYears)} cy={toY(tsRes.optimalValue)} r="5.5" fill="#b45309" />
                <circle
                  cx={toX(tsInput.transitionYears)}
                  cy={toY(tsRes.currentValue)}
                  r="6.5"
                  fill="#25644a"
                  stroke="#ffffff"
                  strokeWidth="2"
                />

                {[0, 100, 200, 300, 400].map((yr) => (
                  <text key={yr} x={toX(yr)} y="172" textAnchor="middle" fontSize="10" fill="#4a5568">
                    {yr}年
                  </text>
                ))}
              </svg>
            </div>

            <div className="rounded-md border-l-4 border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]">
              <strong>目前節奏評語：</strong>
              {tsRes.diagnosis}
            </div>
          </section>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="space-y-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-5">
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
              早起城（Solburg）× 夜貓城（Lunaburg）
            </h2>
            <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
              海峽兩岸原本一邊全住早起鳥、一邊全住夜貓子。拉動下面滑桿把跨海大橋蓋起來通婚搬家，看看從四個不同高度往下看，多樣性怎麼同時往上又往下！
            </p>

            <div>
              <div className="mb-1 flex justify-between text-xs font-medium">
                <label htmlFor="bridge-mix">蓋橋後兩城人口混合多少？</label>
                <span className="font-mono-tech font-bold text-[var(--accent-primary)]">
                  {bridgeMix === 0 ? '還沒蓋橋 (各自純粹)' : `${bridgeMix}% 混合`}
                </span>
              </div>
              <input
                id="bridge-mix"
                type="range"
                min={0}
                max={100}
                value={bridgeMix}
                onChange={(e) => setBridgeMix(Number(e.target.value))}
                className="lab-slider w-full"
              />
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs">
              <span>假設世界其他國家早就同時有早起、夜貓跟混合三種城</span>
              <input
                type="checkbox"
                checked={otherCountriesMixed}
                onChange={(e) => setOtherCountriesMixed(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent-primary)]"
              />
            </label>
          </section>

          <section className="space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-7">
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">四個高度看到的結果</h2>
            <div className="space-y-3">
              {[
                { label: '1. 看單一城市（每座城裡有幾種人）', val: scaleRes.cityDiversity, color: '#25644a' },
                { label: '2. 看海峽區域（兩岸兩城還像不像雙胞胎）', val: scaleRes.regionDiversity, color: '#9b2c2c' },
                { label: '3. 看整個國家（國內有幾種城市型態）', val: scaleRes.countryDiversity, color: '#1b4d5c' },
                { label: '4. 看全世界（本國是不是全球唯一怪咖）', val: scaleRes.worldDiversity, color: '#b45309' },
              ].map((row) => (
                <div key={row.label}>
                  <div className="mb-1 flex justify-between text-xs font-medium">
                    <span>{row.label}</span>
                    <span className="font-mono-tech font-bold">{row.val} / 100</span>
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded bg-[var(--border-subtle)]">
                    <div
                      className="h-full transition-all duration-300"
                      style={{ width: `${row.val}%`, backgroundColor: row.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-md border-l-4 border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]">
              <strong>為什麼會這樣？</strong>
              {scaleRes.summary}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
