import { useState } from 'react';
import { simulateCosmicAxiology, CosmicAxiologyInput } from '../../lib/simulations';
import { LabMissionChecklist } from './LabMissionChecklist';

interface LabProps {
  onAllMissionsComplete?: () => void;
}

export function LabDay2Cosmic({ onAllMissionsComplete }: LabProps) {
  const [input, setInput] = useState<CosmicAxiologyInput>({
    probeSpeedC: 0.5,
    delayYears: 1000,
    habitatMode: 'planetary',
    positionalShare: 20,
    saturationLimit: 25,
  });

  const res = simulateCosmicAxiology(input);

  const missions = [
    {
      id: 'd2-m1',
      title: '釋放天文級宇宙家產：養出超過 10^57 條數位人類生命',
      hint: '把建築模式切換成「戴森球＋數位人生」，再把探測船速度拉高到 0.9c 以上！',
      isMetNow: res.livesSupportedExp >= 57,
    },
    {
      id: 'd2-m2',
      title: '親眼撞上人性天花板：明明物理資源滿檔，實際滿足分數卻被鎖死在 40 分以下',
      hint: '在戴森球開啟狀態下，把「大家多愛搶第一名（位置財）」拉高到 80% 以上！',
      isMetNow: res.physicalCapacityScore >= 85 && res.realizedWelfareScore <= 40,
    },
  ];

  return (
    <div className="space-y-6">
      <LabMissionChecklist missions={missions} onAllComplete={onAllMissionsComplete} />

      {/* Dark Observatory Readout Panel */}
      <section className="rounded-lg bg-[var(--bg-observatory)] p-6 text-[var(--ink-inverse)]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div>
            <span className="font-mono-tech text-xs font-semibold tracking-wider text-amber-300">
              COSMIC ENDOWMENT · 宇宙家產計算機
            </span>
            <h2 className="font-serif-tc mt-1 text-xl font-bold">我們到底能開發出多少生命與算力？</h2>
          </div>
          <span className="rounded border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono-tech text-xs text-amber-300">
            晚出發 {input.delayYears.toLocaleString()} 年 ＝ 永遠錯過 {res.galaxiesLost.toLocaleString()} 個星系
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-md border border-white/10 bg-[var(--bg-observatory-elevated)] p-4">
            <div className="text-xs text-slate-300">光速追得上的恆星數</div>
            <div className="mt-1 font-mono-tech text-2xl font-bold text-amber-300">
              10<sup>{res.reachableStarsExp}</sup>
            </div>
            <div className="mt-1 text-[11px] text-slate-400">探測船以 {input.probeSpeedC} 倍光速飛行</div>
          </div>

          <div className="rounded-md border border-white/10 bg-[var(--bg-observatory-elevated)] p-4">
            <div className="text-xs text-slate-300">總運算量下限（ops）</div>
            <div className="mt-1 font-mono-tech text-2xl font-bold text-teal-300">
              10<sup>{res.totalOpsExp}</sup>
            </div>
            <div className="mt-1 text-[11px] text-slate-400">地球生命史全部神經運算僅約 10^31–44</div>
          </div>

          <div className="rounded-md border border-white/10 bg-[var(--bg-observatory-elevated)] p-4">
            <div className="text-xs text-slate-300">夠養出多少個百年人生</div>
            <div className="mt-1 font-mono-tech text-2xl font-bold text-emerald-300">
              10<sup>{res.livesSupportedExp}</sup>
            </div>
            <div className="mt-1 text-[11px] text-slate-400">每條數位人生活滿 100 年計</div>
          </div>

          <div className="rounded-md border border-white/10 bg-[var(--bg-observatory-elevated)] p-4">
            <div className="text-xs text-slate-300">喜悅之淚填滿地球海洋</div>
            <div className="mt-1 font-mono-tech text-2xl font-bold text-sky-300">
              {res.oceanTeardropMillenniaExp > 0 ? (
                <>
                  10<sup>{res.oceanTeardropMillenniaExp}</sup> 千年
                </>
              ) : (
                '< 1 千年'
              )}
            </div>
            <div className="mt-1 text-[11px] text-slate-400">每秒重新灌滿海洋一次可持續多久</div>
          </div>
        </div>
      </section>

      {/* Split Controls: Physical vs Axiological */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="space-y-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h3 className="font-serif-tc text-base font-bold text-[var(--ink-primary)]">
            一、物理與工程怎麼蓋？（星際開發上限）
          </h3>

          <div>
            <div className="mb-1 flex justify-between text-xs font-medium">
              <label htmlFor="probe-speed">探測船飛多快？（光速倍數）</label>
              <span className="font-mono-tech font-semibold text-[var(--accent-primary)]">{input.probeSpeedC}c</span>
            </div>
            <input
              id="probe-speed"
              type="range"
              min={0.1}
              max={0.99}
              step={0.01}
              value={input.probeSpeedC}
              onChange={(e) => setInput({ ...input, probeSpeedC: Number(e.target.value) })}
              className="lab-slider w-full"
            />
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-medium">
              <label htmlFor="delay-yrs">在地球多猶豫幾年才出發？（每年少 3 個星系）</label>
              <span className="font-mono-tech font-semibold text-[var(--accent-crimson)]">
                {input.delayYears.toLocaleString()} 年
              </span>
            </div>
            <input
              id="delay-yrs"
              type="range"
              min={0}
              max={100000}
              step={500}
              value={input.delayYears}
              onChange={(e) => setInput({ ...input, delayYears: Number(e.target.value) })}
              className="lab-slider w-full"
            />
          </div>

          <div>
            <span className="mb-2 block text-xs font-semibold text-[var(--ink-secondary)]">選擇開發玩法</span>
            <div className="space-y-2">
              {(
                [
                  ['planetary', '初階：只住行星表面', '只開發 10% 恆星的宜居行星（約 10^35 條人生）'],
                  ['oneill', '進階：拆行星蓋巨型太空站', '建歐尼爾圓柱體太空棲地（約 10^43 條人生）'],
                  ['dyson_digital', '終極：戴森球＋數位人生', '包住恆星收滿能量跑電腦大腦（約 10^58 條人生）'],
                ] as const
              ).map(([mode, title, desc]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setInput({ ...input, habitatMode: mode })}
                  className={`w-full rounded-md border p-3 text-left transition ${
                    input.habitatMode === mode
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div className="text-xs font-bold text-[var(--ink-primary)]">{title}</div>
                  <div className="text-[11px] text-[var(--ink-secondary)]">{desc}</div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <h3 className="font-serif-tc text-base font-bold text-[var(--ink-primary)]">
            二、人性內在的天花板（排名焦慮與滿足上限）
          </h3>

          <div>
            <div className="mb-1 flex justify-between text-xs font-medium">
              <label htmlFor="pos-share">大家多愛搶「第一名」（地位・首發權・獨佔愛）？</label>
              <span className="font-mono-tech font-semibold text-[var(--accent-brass)]">{input.positionalShare}%</span>
            </div>
            <input
              id="pos-share"
              type="range"
              min={0}
              max={100}
              value={input.positionalShare}
              onChange={(e) => setInput({ ...input, positionalShare: Number(e.target.value) })}
              className="lab-slider w-full"
            />
            <p className="mt-1 text-[11px] text-[var(--ink-muted)]">拉高看看：就算電力無窮，第一名永遠只有一個，整體滿足感直接被卡死！</p>
          </div>

          <div>
            <div className="mb-1 flex justify-between text-xs font-medium">
              <label htmlFor="sat-limit">想要的東西多容易滿足後就膩？（收集瓶蓋上限）</label>
              <span className="font-mono-tech font-semibold text-[var(--accent-crimson)]">{input.saturationLimit}%</span>
            </div>
            <input
              id="sat-limit"
              type="range"
              min={10}
              max={100}
              value={input.saturationLimit}
              onChange={(e) => setInput({ ...input, saturationLimit: Number(e.target.value) })}
              className="lab-slider w-full"
            />
          </div>

          {/* Physical vs Realized Comparison */}
          <div className="space-y-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium text-[var(--ink-secondary)]">物理資源開發分數</span>
                <span className="font-mono-tech font-bold text-[var(--accent-primary)]">
                  {res.physicalCapacityScore} / 100
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded bg-[var(--border-subtle)]">
                <div
                  className="h-full bg-[var(--accent-primary)] transition-all duration-300"
                  style={{ width: `${res.physicalCapacityScore}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex justify-between text-xs">
                <span className="font-medium text-[var(--ink-secondary)]">撞上人性天花板後的實際滿足度</span>
                <span className="font-mono-tech font-bold text-[var(--accent-brass)]">
                  {res.realizedWelfareScore} / 100
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded bg-[var(--border-subtle)]">
                <div
                  className="h-full bg-[var(--accent-brass)] transition-all duration-300"
                  style={{ width: `${res.realizedWelfareScore}%` }}
                />
              </div>
            </div>
          </div>

          <div className="rounded-md border-l-4 border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]">
            <strong className="font-semibold">現在卡在哪裡？</strong>
            {res.bottleneckDiagnosis}
          </div>
        </section>
      </div>
    </div>
  );
}
