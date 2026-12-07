import { useState } from 'react';
import { LabMissionChecklist } from './LabMissionChecklist';

interface LabProps {
  onAllMissionsComplete?: () => void;
}

const TECH_STAGES = [
  {
    level: 0,
    name: '現在的世界',
    sub: '多數事情都得自己流汗花時間做',
    cases: [
      { domain: '逛街購物', status: '很需要自己來', pct: 90, note: '自己挑衣服、比價、想像穿起來好不好看' },
      { domain: '運動健身', status: '很需要自己來', pct: 95, note: '一定要親自流汗鍛鍊才有健康跟肌肉' },
      { domain: '學習技能', status: '很需要自己來', pct: 95, note: '得花好幾年苦讀才能練出專業' },
      { domain: '陪伴育兒', status: '很需要自己來', pct: 100, note: '爸媽親自照顧、教導並陪伴孩子長大' },
    ],
  },
  {
    level: 1,
    name: '不用上班時代（淺層冗餘）',
    sub: '付費工作交給 AI，但下班後的生活瑣事還是自己來',
    cases: [
      { domain: '逛街購物', status: '還有樂趣', pct: 68, note: '時間多了，逛街挑東西成了展現品味的休閒' },
      { domain: '運動健身', status: '還是得自己跑', pct: 85, note: '為了身體健康與好心情依然得親自運動' },
      { domain: '學習技能', status: '為興趣而學', pct: 65, note: '不為求職，純粹為了成長和成就感去學' },
      { domain: '陪伴育兒', status: '核心生活重心', pct: 85, note: '家務變輕鬆，親子互動成為重要重心' },
    ],
  },
  {
    level: 2,
    name: '科技滿級時代（深層冗餘）',
    sub: 'AI 推薦＋奈米醫療＋大腦編輯＋仿生保母樣樣輾壓人類',
    cases: [
      { domain: '逛街購物', status: '理由蒸發', pct: 8, note: 'AI 比你懂你自己、挑得更好看，親自跑店買反而更差' },
      { domain: '運動健身', status: '理由蒸發', pct: 5, note: '無副作用奈米醫療直給六塊肌、好體能與舒壓腦內啡' },
      { domain: '學習技能', status: '理由蒸發', pct: 10, note: '大腦突觸微調直接學會，苦讀五年像故意單腳倒跳走路' },
      { domain: '陪伴育兒', status: '最紮心的考驗', pct: 18, note: '仿生保母更有耐心又會教，爸媽硬要自己帶反倒像委屈孩子' },
    ],
  },
];

const FIVE_RINGS = [
  {
    ring: 1,
    name: '第 1 環・純粹快樂（最內層主塔）',
    en: 'Hedonic Valence',
    color: '#9b2c2c',
    absorbs: ['fear-meaningless', 'fear-blob'],
    desc: '就算沒有外部任務，神經科技穩定的頂級快樂本身就極有價值，住起來超爽遠勝旁觀起來刺激。',
  },
  {
    ring: 2,
    name: '第 2 環・豐富細膩的體驗質感',
    en: 'Experience Texture',
    color: '#b45309',
    absorbs: ['fear-blob'],
    desc: '把每一天過成藝術傑作，絕不等於躺著嗑藥發呆；變聰明後欣賞抽象與自然之美像鹿一樣輕盈。',
  },
  {
    ring: 3,
    name: '第 3 環・純粹為了好玩去投入',
    en: 'Autotelic Activity',
    color: '#25644a',
    absorbs: ['fear-passive'],
    desc: '沒有外在逼迫不等於只能躺平；踢球、畫畫、解謎純粹為了投入的過程就很過癮。',
  },
  {
    ring: 4,
    name: '第 4 環・自己加難度（硬核模式）',
    en: 'Artificial Purpose',
    color: '#1b4d5c',
    absorbs: ['fear-nostakes'],
    desc: '可以暫時關掉外掛去冒點真風險，或讓自己真心在意比賽輸贏，就像絕世美顏臉上的美人痣。',
  },
  {
    ring: 5,
    name: '第 5 環・人與人的真實牽絆（最外牆）',
    en: 'Sociocultural Entanglement',
    color: '#3d346b',
    absorbs: ['fear-nostakes', 'fear-meaningless'],
    desc: '我們依然想要某個特定朋友親手做的禮物與真實伴侶的愛，這些人情網路永遠不能外包給機器。',
  },
];

const ATTACKS = [
  { id: 'fear-blob', label: '質疑 1：「沒事做只會退化成噁心的快樂肉球！」' },
  { id: 'fear-passive', label: '質疑 2：「沒必要努力，大家都會躺平變植物人！」' },
  { id: 'fear-nostakes', label: '質疑 3：「純好玩像在過家家，缺少真實賭注！」' },
  { id: 'fear-meaningless', label: '質疑 4：「努力全沒用處，人生根本毫無價值！」' },
];

const EXP_MACHINE_MODES = [
  {
    id: 'npc',
    name: '① 無意識 NPC',
    compute: '低',
    moralRisk: '幾乎沒有',
    control: '100% 聽你擺布',
    tradeoff: '拿來點餐聊天沒問題，但想深交談戀愛就會覺得空洞聊不下去。',
  },
  {
    id: 'vpc',
    name: '② 有意識虛擬角色（VPC）',
    compute: '超高',
    moralRisk: '極高（他們有生命權！）',
    control: '不能隨便虐待或刪檔',
    tradeoff: '互動超真實，但因為他們真的有感覺、有尊嚴，你不能玩膩就一鍵關機。',
  },
  {
    id: 'pc',
    name: '③ 真人連線（PC）',
    compute: '中',
    moralRisk: '中（須對方同意）',
    control: '低（對方有自己脾氣）',
    tradeoff: '關係是真的，但別人未必照你劇本演，已不再是原本說好的「完全由你掌控的美夢」。',
  },
  {
    id: 'rec',
    name: '④ 錄影重播法',
    compute: '中低',
    moralRisk: '低（只模擬過一次）',
    control: '高（只能重演舊劇本）',
    tradeoff: '先真實互動一次把對方反應錄下來，之後重置自己、只播錄影，避開反覆製造並銷毀虛擬生命。',
  },
  {
    id: 'interp',
    name: '⑤ 歷史語料拼接',
    compute: '中',
    moralRisk: '中低',
    control: '高',
    tradeoff: '盡量用資料庫拼湊回應、少從頭運算對方大腦，降低不小心造出真靈魂的風險。',
  },
  {
    id: 'dream',
    name: '⑥ 強化版清醒夢',
    compute: '低',
    moralRisk: '越逼真風險越高',
    control: '中高',
    tradeoff: '用科技把做夢變得超連貫逼真，但如果逼真過頭，連「沒問過本人就夢見他」都可能變道德問題。',
  },
];

export function LabDay3FiveRings({ onAllMissionsComplete }: LabProps) {
  const [stageIdx, setStageIdx] = useState(0);
  const [attackId, setAttackId] = useState(ATTACKS[0].id);
  const [selectedRing, setSelectedRing] = useState<number>(1);
  const [selectedExpMode, setSelectedExpMode] = useState(EXP_MACHINE_MODES[0]);

  const stage = TECH_STAGES[stageIdx];
  const activeRingObj = FIVE_RINGS.find((r) => r.ring === selectedRing) ?? FIVE_RINGS[0];

  const missions = [
    {
      id: 'd3-m1',
      title: '見證「深層冗餘」並用對防線：切到科技滿級時代，再找出能接住「質疑 3（過家家沒賭注）」的第 4 環',
      hint: '上方點「科技滿級時代」，中間選「質疑 3」，再點選同心圓或按鈕裡的「第 4 環（人造目的）」！',
      isMetNow: stageIdx === 2 && attackId === 'fear-nostakes' && selectedRing === 4,
    },
    {
      id: 'd3-m2',
      title: '拆解體驗機道德難題：點開「④ 錄影重播法」看工程師怎麼避開反覆銷毀虛擬生命',
      hint: '在最下方體驗機六方案中點選「④ 錄影重播法」。',
      isMetNow: selectedExpMode.id === 'rec',
    },
  ];

  return (
    <div className="space-y-6">
      <LabMissionChecklist missions={missions} onAllComplete={onAllMissionsComplete} />

      {/* Section 1: 4 Case Studies Redundancy Spectrum */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
              一、四件日常小事怎麼一步步失去理由？
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              切換三個時代，親眼看「沒上班」跟「科技滿級」的巨大差別
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TECH_STAGES.map((s) => (
              <button
                key={s.level}
                type="button"
                onClick={() => setStageIdx(s.level)}
                className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                  stageIdx === s.level
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                {s.name}
              </button>
            ))}
          </div>
        </div>

        <p className="mb-4 rounded bg-[var(--bg-subtle)] px-3 py-2 text-xs text-[var(--ink-secondary)]">
          目前時代：<strong>{stage.name}</strong> — {stage.sub}
        </p>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stage.cases.map((c) => (
            <div key={c.domain} className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
              <div className="flex items-center justify-between">
                <span className="font-serif-tc text-sm font-bold text-[var(--ink-primary)]">{c.domain}</span>
                <span
                  className={`font-mono-tech text-xs font-bold ${
                    c.pct < 25 ? 'text-[var(--accent-crimson)]' : 'text-[var(--accent-sage)]'
                  }`}
                >
                  {c.pct}%
                </span>
              </div>
              <div className="my-2 h-2 w-full overflow-hidden rounded bg-[var(--border-subtle)]">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${c.pct}%`,
                    backgroundColor: c.pct < 25 ? '#9b2c2c' : c.pct < 70 ? '#b45309' : '#25644a',
                  }}
                />
              </div>
              <div className="text-[11px] font-semibold text-[var(--ink-secondary)]">{c.status}</div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">{c.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Concentric Five-Ringed Defense */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
          二、五道防線攻防測試（挑一個悲觀質疑，看哪幾環能擋下來）
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {ATTACKS.map((atk) => (
            <button
              key={atk.id}
              type="button"
              onClick={() => setAttackId(atk.id)}
              className={`rounded-md border px-3 py-1.5 text-xs font-medium transition ${
                attackId === atk.id
                  ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {atk.label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="flex justify-center lg:col-span-5">
            <svg viewBox="0 0 280 280" className="h-64 w-64" role="img" aria-label="五道防線同心圓圖">
              {[...FIVE_RINGS].reverse().map((r) => {
                const radius = 28 + r.ring * 21;
                const blocksCurrentAttack = r.absorbs.includes(attackId);
                const isSelected = selectedRing === r.ring;
                return (
                  <g key={r.ring} onClick={() => setSelectedRing(r.ring)} className="cursor-pointer">
                    <circle
                      cx="140"
                      cy="140"
                      r={radius}
                      fill={r.color}
                      fillOpacity={isSelected ? 0.34 : blocksCurrentAttack ? 0.22 : 0.08}
                      stroke={r.color}
                      strokeWidth={isSelected ? 3 : blocksCurrentAttack ? 2.2 : 1.2}
                      strokeDasharray={blocksCurrentAttack ? undefined : '4 3'}
                    />
                    <text x="140" y={140 - radius + 14} textAnchor="middle" fontSize="10" fontWeight="700" fill="#18212c">
                      第 {r.ring} 環
                    </text>
                  </g>
                );
              })}
              <circle cx="140" cy="140" r="14" fill="#9b2c2c" />
              <text x="140" y="143" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">
                主塔
              </text>
            </svg>
          </div>

          <div className="space-y-3 lg:col-span-7">
            <div className="flex flex-wrap gap-1.5">
              {FIVE_RINGS.map((r) => {
                const blocks = r.absorbs.includes(attackId);
                return (
                  <button
                    key={r.ring}
                    type="button"
                    onClick={() => setSelectedRing(r.ring)}
                    className={`rounded border px-2.5 py-1 text-xs font-semibold transition ${
                      selectedRing === r.ring
                        ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-white'
                        : blocks
                        ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    第 {r.ring} 環 {blocks ? '✓ 擋得住' : ''}
                  </button>
                );
              })}
            </div>

            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-serif-tc text-base font-bold text-[var(--ink-primary)]">{activeRingObj.name}</h3>
                {activeRingObj.absorbs.includes(attackId) && (
                  <span className="rounded bg-[var(--accent-sage-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-sage)]">
                    剛好擋下這道質疑！
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">{activeRingObj.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Handout 11 Experience Machine Matrix */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
          三、體驗機裡的「別人」怎麼做？（六種設計方案比較）
        </h2>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          點點看六種做法，看你在「真實感」「道德風險」跟「完全掌控」之間怎麼取捨
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {EXP_MACHINE_MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedExpMode(m)}
              className={`rounded-md border p-2.5 text-left text-xs font-semibold transition ${
                selectedExpMode.id === m.id
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:grid-cols-3">
          <div>
            <div className="text-[11px] text-[var(--ink-muted)]">要花多少算力</div>
            <div className="mt-0.5 text-sm font-bold text-[var(--ink-primary)]">{selectedExpMode.compute}</div>
          </div>
          <div>
            <div className="text-[11px] text-[var(--ink-muted)]">會不會害到真生命</div>
            <div className="mt-0.5 text-sm font-bold text-[var(--accent-crimson)]">{selectedExpMode.moralRisk}</div>
          </div>
          <div>
            <div className="text-[11px] text-[var(--ink-muted)]">你還能控制劇情嗎</div>
            <div className="mt-0.5 text-sm font-bold text-[var(--accent-primary)]">{selectedExpMode.control}</div>
          </div>
          <p className="border-t border-[var(--border-subtle)] pt-3 text-sm leading-relaxed text-[var(--ink-secondary)] sm:col-span-3">
            <strong>白話點評：</strong>
            {selectedExpMode.tradeoff}
          </p>
        </div>
      </section>
    </div>
  );
}
