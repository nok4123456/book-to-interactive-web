import { useState } from 'react';
import { evaluateSisyphusETP, SisyphusEvalInput } from '../../lib/simulations';
import { LabMissionChecklist } from './LabMissionChecklist';

interface LabProps {
  onAllMissionsComplete?: () => void;
}

const SPECTRUM_STATIONS = [
  { step: 1, label: '我現在實際想做的事' },
  { step: 2, label: '有人提醒基本事實後，我會想做的事' },
  { step: 3, label: '我變得很有知識又很理性後，會想做的事' },
  { step: 4, label: '我擁有自己理想中的品格時，會想做的事' },
  { step: 5, label: '我心理完全健康、不帶強迫病態時，會想做的事' },
  { step: 6, label: '完全符合「對我客觀最好」的真理' },
  { step: 7, label: '完全符合「對全宇宙最好」的客觀真理' },
];

const SPECTRUM_PROFILES = [
  {
    id: 'grasscounter',
    name: '數草人（人類）',
    reaches: 2,
    blockedAt: 5,
    note: '整天在草坪數草葉的人類，現實裡多半是強迫症發作，所以只過得了前兩階，一碰上第 5 階「心理完全健康」就卡關。',
  },
  {
    id: 'numgrass',
    name: '數草 AI（Num_Grass）',
    reaches: 5,
    blockedAt: 6,
    note: '腦袋超聰明、沒病痛、從裡到外真心愛數草的 AI，成功跨過第 5 階比數草人更進一步，但還是過不了第 6、7 階那種對宇宙偉大的門檻。',
  },
  {
    id: 'cynic_hero',
    name: '沒熱情的救世科學家',
    reaches: 7,
    blockedAt: null,
    note: '私下只愛獎金沒熱情、卻真的救了幾億人：Bostrom 會說他有「已實現的客觀意義（只是缺主觀熱情）」，不會像混合理論那樣一棒打死判他零意義。',
  },
  {
    id: 'sisyphus4b',
    name: '版本 4b 工程救世薛西弗斯',
    reaches: 7,
    blockedAt: null,
    note: '全心投入＋動員全人才華的大工程＋阻止外星人吃掉人類，從第 1 階一路貫通到第 7 階！',
  },
];

export function LabDay6Meaning({ onAllMissionsComplete }: LabProps) {
  const [tab, setTab] = useState<'sisyphus' | 'spectrum' | 'graveyard'>('sisyphus');

  // Mode A: Sisyphus ETP (start at Case 3 so user upgrades it to full meaning!)
  const [sisInput, setSisInput] = useState<SisyphusEvalInput>({
    complexity: 'monotonous',
    justification: 'afterlife',
    subjectiveEndorsement: true,
    mentalHealth: true,
  });
  const sisRes = evaluateSisyphusETP(sisInput);

  // Mode B: Handout 21 Spectrum
  const [profileId, setProfileId] = useState('grasscounter');
  const activeProfile = SPECTRUM_PROFILES.find((p) => p.id === profileId) ?? SPECTRUM_PROFILES[0];

  // Mode C: Graveyard calibration
  const [deathRiskAccept, setDeathRiskAccept] = useState(10);
  const [badDaysPerGood, setBadDaysPerGood] = useState(20);
  const impliedMultiplier = Number((100 / Math.max(1, deathRiskAccept)).toFixed(1));

  const missions = [
    {
      id: 'd6-m1',
      title: '替薛西弗斯「補齊意義」：從單調推石頭升級到複雜工程＋救世或祖訓，讓三把尺全亮綠燈',
      hint: '在模式 A 把任務切到「複雜工程挑戰」，再把動機選成救世（4b）或祖先諾言（4c）！',
      isMetNow:
        sisRes.meaningStatus === 'full' &&
        (sisInput.justification === 'save_humanity' || sisInput.justification === 'ancestral_oath'),
    },
    {
      id: 'd6-m2',
      title: '看懂「數草 AI」跟「數草人」的關鍵一階差距',
      hint: '切到模式 B「七層台階掃描儀」，點選「數草 AI（Num_Grass）」看它怎麼跨過第 5 階！',
      isMetNow: tab === 'spectrum' && profileId === 'numgrass',
    },
  ];

  return (
    <div className="space-y-6">
      <LabMissionChecklist missions={missions} onAllComplete={onAllMissionsComplete} />

      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-3">
        {(
          [
            ['sisyphus', '模式 A：推石頭意義檢測機'],
            ['spectrum', '模式 B：主觀到客觀七層台階'],
            ['graveyard', '模式 C：墓園天堂倍率測驗'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`rounded-md px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
              tab === key
                ? 'bg-[var(--accent-primary)] text-white'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'sisyphus' && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-5">
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">改寫薛西弗斯的劇本</h2>

            <div>
              <span className="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]">
                1. 任務夠不夠大、夠不夠花才華？（統攝性）
              </span>
              <div className="grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setSisInput({ ...sisInput, complexity: 'monotonous' })}
                  className={`rounded border p-2.5 text-left text-xs transition ${
                    sisInput.complexity === 'monotonous'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] font-semibold'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                  }`}
                >
                  傻傻重複推石頭（太單調無腦，如版本 3）
                </button>
                <button
                  type="button"
                  onClick={() => setSisInput({ ...sisInput, complexity: 'complex_engineering' })}
                  className={`rounded border p-2.5 text-left text-xs transition ${
                    sisInput.complexity === 'complex_engineering'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] font-semibold'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)]'
                  }`}
                >
                  超大型工程：造滑輪、蓋橋、帶團隊＋辦建照（版本 4）
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="just-select" className="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]">
                2. 他為什麼要推這顆石頭？
              </label>
              <select
                id="just-select"
                value={sisInput.justification}
                onChange={(e) =>
                  setSisInput({ ...sisInput, justification: e.target.value as SisyphusEvalInput['justification'] })
                }
                className="w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--ink-primary)]"
              >
                <option value="coercion">版本 1：怕被宙斯拿鞭子抽（純粹受罰強迫）</option>
                <option value="hobby">版本 2：像晨跑成癮一樣自己覺得好玩（個人興趣）</option>
                <option value="afterlife">版本 3 / 4a：推上去就能上天堂（換取來世獎賞）</option>
                <option value="save_humanity">版本 4b：阻止外星人吃掉全人類（救世大任務）</option>
                <option value="ancestral_oath">版本 4c：履行二十代祖先對國王的感恩諾言（道德榮耀）</option>
                <option value="science_truth">版本 4d：親自解開山頂巨石成因的科學謎案（探索真理）</option>
                <option value="pure_zeal">純粹熱愛：不求回報，單純無條件愛推石頭</option>
              </select>
            </div>

            <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
              <label className="flex cursor-pointer items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs">
                <span>他自己真心全心投入（不是敷衍應付）</span>
                <input
                  type="checkbox"
                  checked={sisInput.subjectiveEndorsement}
                  onChange={(e) => setSisInput({ ...sisInput, subjectiveEndorsement: e.target.checked })}
                  className="h-4 w-4 accent-[var(--accent-primary)]"
                />
              </label>
              <label className="flex cursor-pointer items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-2 text-xs">
                <span>心理健康自洽（不是強迫症發作）</span>
                <input
                  type="checkbox"
                  checked={sisInput.mentalHealth}
                  onChange={(e) => setSisInput({ ...sisInput, mentalHealth: e.target.checked })}
                  className="h-4 w-4 accent-[var(--accent-primary)]"
                />
              </label>
            </div>
          </section>

          <section className="space-y-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 lg:col-span-7">
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">兩套意義標準怎麼判？</h2>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              {[
                { label: '有自主目的', ok: sisRes.hasPurpose },
                { label: '夠大填滿人生', ok: sisRes.isEncompassing },
                { label: '指向外部大理由', ok: sisRes.hasExternalJustification },
              ].map((c) => (
                <div
                  key={c.label}
                  className={`rounded-md border p-3 text-xs font-bold ${
                    c.ok
                      ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-muted)]'
                  }`}
                >
                  <div>{c.ok ? '✓ 過關' : '✕ 缺這把尺'}</div>
                  <div className="mt-1">{c.label}</div>
                </div>
              ))}
            </div>

            <div
              className={`rounded-md border-l-4 p-4 ${
                sisRes.meaningStatus === 'full'
                  ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)]'
                  : sisRes.meaningStatus === 'partial'
                  ? 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)]'
                  : 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)]'
              }`}
            >
              <div className="text-xs font-semibold text-[var(--ink-secondary)]">Bostrom 三把尺（ETP）判定</div>
              <div className="font-serif-tc mt-1 text-base font-bold text-[var(--ink-primary)]">{sisRes.etpVerdict}</div>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">{sisRes.explanation}</p>
            </div>

            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <div className="text-xs font-semibold text-[var(--accent-primary)]">對照組：哲學家 Metz「真善美」標準怎麼看？</div>
              <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">{sisRes.metzFt3Verdict}</p>
            </div>
          </section>
        </div>
      )}

      {tab === 'spectrum' && (
        <section className="space-y-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div>
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
              主觀到客觀的「七層台階」掃描儀
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              點不同人物卡，看他們能爬到第幾層台階、又卡在哪一道關卡
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {SPECTRUM_PROFILES.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProfileId(p.id)}
                className={`rounded-md border p-3 text-left text-xs font-bold transition ${
                  profileId === p.id
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {SPECTRUM_STATIONS.map((st) => {
              const passed = st.step <= activeProfile.reaches;
              const isGateBlocked = activeProfile.blockedAt === st.step;
              return (
                <div
                  key={st.step}
                  className={`flex items-center justify-between rounded-md border px-4 py-2.5 text-xs transition ${
                    passed
                      ? 'border-[var(--accent-sage)]/40 bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]'
                      : isGateBlocked
                      ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-muted)]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech font-bold">第 {st.step} 階</span>
                    <span className="font-medium">{st.label}</span>
                  </div>
                  <span className="font-mono-tech text-[11px] font-bold">
                    {passed ? '✓ 過關' : isGateBlocked ? '✕ 卡在這關' : '— 未達'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="rounded-md border-l-4 border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]">
            <strong>{activeProfile.name} 白話點評：</strong>
            {activeProfile.note}
          </div>
        </section>
      )}

      {tab === 'graveyard' && (
        <section className="space-y-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div>
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
              墓園裡的靈魂拷問：天堂在你心裡值幾倍？
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              拉動滑桿，試算書末三個年輕人在老教堂墓園裡互相逼問的兩個問題
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="space-y-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <div className="text-sm font-bold text-[var(--ink-primary)]">考驗一：即死賭局門檻（x%）</div>
              <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                按鈕按下去，有 <strong>x%</strong> 機率立刻享受千萬年最適合你的極樂天堂，但有 <strong>(100 - x)%</strong> 機率當場暴斃；不按就安穩活到八九十歲。勝率至少要多高你才敢按？
              </p>
              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold">
                  <label htmlFor="death-gamble">我願意按下按鈕的最低勝率 x</label>
                  <span className="font-mono-tech text-[var(--accent-primary)]">{deathRiskAccept}%</span>
                </div>
                <input
                  id="death-gamble"
                  type="range"
                  min={1}
                  max={99}
                  value={deathRiskAccept}
                  onChange={(e) => setDeathRiskAccept(Number(e.target.value))}
                  className="lab-slider w-full"
                />
              </div>
              <div className="rounded bg-[var(--bg-surface)] p-3 text-xs text-[var(--ink-secondary)]">
                課堂參考：Kelvin 只要 <strong>10%</strong> 就賭（古代苦日子他 1% 就賭）；Firafix 要 <strong>50%</strong>。
                <div className="mt-1 font-semibold text-[var(--accent-brass)]">
                  你的選擇代表：在你心裡，千萬年深度烏托邦至少值今天一輩子的 {impliedMultiplier} 倍以上！
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <div className="text-sm font-bold text-[var(--ink-primary)]">考驗二：好壞日兌換比例（N 天）</div>
              <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                如果給你 1 天後人類等級的超級極樂日，但規定要搭配吞下 <strong>N</strong> 個很糟的壞日子（壞到足以抵銷現代普通好日子），你最多願意忍幾天？
              </p>
              <div>
                <div className="mb-1 flex justify-between text-xs font-semibold">
                  <label htmlFor="bad-days">每 1 天超級極樂日願意搭幾個壞日子 N</label>
                  <span className="font-mono-tech text-[var(--accent-brass)]">{badDaysPerGood} 天</span>
                </div>
                <input
                  id="bad-days"
                  type="range"
                  min={1}
                  max={365}
                  value={badDaysPerGood}
                  onChange={(e) => setBadDaysPerGood(Number(e.target.value))}
                  className="lab-slider w-full"
                />
              </div>
              <div className="rounded bg-[var(--bg-surface)] p-3 text-xs text-[var(--ink-secondary)]">
                課堂參考：Firafix 猜 <strong>10–20 天</strong>；Kelvin 則笑說，只要讓你真的親身體驗過「一天」，大家願意忍的天數肯定瞬間暴衝！
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
