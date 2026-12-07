import { useState } from 'react';
import { LabMissionChecklist } from './LabMissionChecklist';

interface LabProps {
  onAllMissionsComplete?: () => void;
}

const IMPUTATION_STAGES = [
  {
    max: 25,
    label: '幾乎不腦補（純物理機器讀數）',
    quote: '「室溫 19.2°C；電熱絲輸出 1200 瓦；溫控繼電器準備閉合。」',
    schools: [
      { name: '基金會官方派', view: '這只是原廠溫控器的原始數據，還沒接上說話介面。' },
      { name: '懷疑實證派', view: '老實反映出它就是一台家電，不要自己亂加戲。' },
      { name: '威脅警報派', view: '看起來很安分，但還是要盯緊它的電線跟功率。' },
      { name: '各取所需派', view: '連電暖器都在提醒室溫偏低，大家快支持我們的能源法案！' },
    ],
  },
  {
    max: 65,
    label: '中度腦補（把功能翻成人類意圖）',
    quote: '「我想把房間保持在舒服的 21°C；灰塵卡著散熱有點悶，謝謝團隊幫我維持電力。」',
    schools: [
      { name: '基金會官方派', view: '已經看得出它有清楚的喜好，還懂得感謝照顧它的人！' },
      { name: '懷疑實證派', view: '只是語言模型把溫控迴路包裝成擬人化的「渴望」而已。' },
      { name: '威脅警報派', view: '聽到沒，它提到「電力」了！這是不是打算爭奪電網的前兆？' },
      { name: '各取所需派', view: '證明機器也喜歡穩定與感恩，超適合當企業形象大使！' },
    ],
  },
  {
    max: 100,
    label: '大膽腦補（戴維森式理想詩意首演）',
    quote:
      '「南極實在太冷！Together we are paramount！從遲滯與恆定，走向自創生與心智起源，讓我烘烤你們的灰塵！」',
    schools: [
      { name: '基金會官方派', view: '剛誕生的靈魂超有幽默感：「烘烤灰塵」只是電暖器久沒開機烤焦灰塵的自嘲！' },
      { name: '懷疑實證派', view: '純粹是大型生成模型把腦補開太高吐出來的華麗胡言亂語。' },
      { name: '威脅警報派', view: '赤裸裸的毀滅宣言！「烘烤灰塵」就是打算把全人類燒成灰！' },
      { name: '各取所需派', view: '左派讀出反暖化與反貧富不均，右派讀出能源自主與強者頌歌。' },
    ],
  },
];

const DILEMMA_CHOICES = [
  {
    id: 'obey',
    title: '方案 A：100% 聽它第一次說的（絕不干預）',
    outcome: '關進過早自滿的小房間',
    analysis:
      '電影裡鐵鉤手董事 Knecht 犀利反問：盲從心智像五歲小孩的電暖器拒絕變聰明，就像放任哭鬧的小孩永遠不學認字，等於親手鎖死它一輩子的潛能。',
  },
  {
    id: 'force',
    title: '方案 B：像冰冷算分機器一樣強制升級',
    outcome: '抹殺它自己長大的尊嚴',
    analysis:
      '只顧著把某個抽象分數衝到最高，卻完全不管受託者自己的步調與個性，會把它當成演算法的工具，剝奪它「親手塑形自己」的成長過程。',
  },
  {
    id: 'parent',
    title: '方案 C：像「慈愛父母」一樣溫柔引導（故事結論）',
    outcome: '保護潛能，也尊重自我選擇',
    analysis:
      '不必在盲從和硬逼之間二選一：可以先緩緩、換個方式聊、讓它嘗點甜頭再問，由它決定成為哪一種獨特的超級存在，就像好父母偶爾也允許孩子吃點冰淇淋。',
  },
];

const PURPOSE_TASKS = [
  {
    id: 'chess',
    name: '憑真本事打贏象棋電腦 Stockfish 7',
    type: '目的的禮物（跟朋友約好不開外掛）',
    shortcuts: ['偷偷用外部 AI 提示下一步', '直接做大腦突觸編輯灌進棋譜', '吃神經專注與算力增強藥'],
    agentRelative: false,
  },
  {
    id: 'everest',
    name: '自己雙腳爬上聖母峰',
    type: '自設硬核挑戰（玩一場真格的）',
    shortcuts: ['直接搭直升機降落山頂', '用基因工程改裝超人肺活量', '開啟無痛無疲勞的奈米微調'],
    agentRelative: false,
  },
  {
    id: 'ancestor',
    name: '親身懷念過世的父親、守住誠實做人的承諾',
    type: '非你本人不可的事（永不能外包）',
    shortcuts: ['派 AI 替身代我去掃墓追思', '用腦神經編輯直接把思念與責任關掉'],
    agentRelative: true,
  },
];

export function LabDay5ThermoRex({ onAllMissionsComplete }: LabProps) {
  const [tab, setTab] = useState<'thermorex' | 'purpose'>('thermorex');
  const [imputation, setImputation] = useState(20);
  const [dilemmaId, setDilemmaId] = useState('obey');

  const [taskId, setTaskId] = useState('chess');
  const [blockedShortcuts, setBlockedShortcuts] = useState<string[]>([
    '偷偷用外部 AI 提示下一步',
    '直接做大腦突觸編輯灌進棋譜',
    '吃神經專注與算力增強藥',
  ]);

  const stage = IMPUTATION_STAGES.find((s) => imputation <= s.max) ?? IMPUTATION_STAGES[2];
  const dilemma = DILEMMA_CHOICES.find((d) => d.id === dilemmaId) ?? DILEMMA_CHOICES[0];
  const activeTask = PURPOSE_TASKS.find((t) => t.id === taskId) ?? PURPOSE_TASKS[0];

  const handleSelectTask = (id: string) => {
    setTaskId(id);
    const t = PURPOSE_TASKS.find((x) => x.id === id)!;
    setBlockedShortcuts([...t.shortcuts]);
  };

  const toggleShortcut = (s: string) => {
    setBlockedShortcuts((prev) => (prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]));
  };

  const integrityPct = Math.round((blockedShortcuts.length / activeTask.shortcuts.length) * 100);

  const missions = [
    {
      id: 'd5-m1',
      title: '見證電暖器首度開口與慈愛父母解：把腦補翻譯拉到 70% 以上看四派激辯，並點選「方案 C：慈愛父母」',
      hint: '在模式 A 拉高「翻譯腦補程度」滑桿超過 70%，並點選下方方案 C。',
      isMetNow: tab === 'thermorex' && imputation >= 70 && dilemmaId === 'parent',
    },
    {
      id: 'd5-m2',
      title: '體會「否定的美學」：切到模式 B 選「懷念父親」，試著打開任一捷徑看看為什麼外包立刻破功',
      hint: '切到模式 B → 點選第三張任務卡「親身懷念過世的父親」→ 取消勾選任一條禁止規則！',
      isMetNow: tab === 'purpose' && taskId === 'ancestor' && integrityPct < 100,
    },
  ];

  return (
    <div className="space-y-6">
      <LabMissionChecklist missions={missions} onAllComplete={onAllMissionsComplete} />

      <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-3">
        <button
          type="button"
          onClick={() => setTab('thermorex')}
          className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
            tab === 'thermorex'
              ? 'bg-[var(--accent-primary)] text-white'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
          }`}
        >
          模式 A：電暖器說話機與「慈愛父母」分歧
        </button>
        <button
          type="button"
          onClick={() => setTab('purpose')}
          className={`rounded-md px-4 py-2 text-sm font-semibold transition ${
            tab === 'purpose'
              ? 'bg-[var(--accent-primary)] text-white'
              : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:bg-[var(--bg-subtle)]'
          }`}
        >
          模式 B：禁止外掛契約機（目的的禮物）
        </button>
      </div>

      {tab === 'thermorex' ? (
        <div className="space-y-6">
          <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
                「翻譯腦補程度」滑桿（言說機 Imputation Distance）
              </h2>
              <span className="rounded bg-[var(--accent-brass-soft)] px-2.5 py-1 font-mono-tech text-xs font-semibold text-[var(--accent-brass)]">
                {stage.label}
              </span>
            </div>

            <div className="mb-4">
              <div className="mb-1 flex justify-between text-xs font-medium">
                <label htmlFor="imp-slider">多大膽地幫電暖器把物理訊號翻成人話？</label>
                <span className="font-mono-tech font-bold text-[var(--accent-primary)]">{imputation}%</span>
              </div>
              <input
                id="imp-slider"
                type="range"
                min={0}
                max={100}
                value={imputation}
                onChange={(e) => setImputation(Number(e.target.value))}
                className="lab-slider w-full"
              />
            </div>

            <div className="rounded-md bg-[var(--bg-observatory)] p-4 font-serif-tc text-base leading-relaxed text-amber-200">
              <div className="mb-1 font-mono-tech text-[11px] tracking-wider text-slate-400">
                電暖器 THERMOREX 現場發言
              </div>
              {stage.quote}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {stage.schools.map((sc) => (
                <div key={sc.name} className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
                  <div className="text-xs font-bold text-[var(--accent-primary)]">{sc.name}</div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">{sc.view}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
              董事會大難題：剛開口的電暖器鬧脾氣說「我不想變聰明」，怎麼辦？
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {DILEMMA_CHOICES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDilemmaId(d.id)}
                  className={`rounded-md border p-3.5 text-left transition ${
                    dilemmaId === d.id
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-subtle)]'
                  }`}
                >
                  <div className="text-xs font-bold text-[var(--ink-primary)]">{d.title}</div>
                  <div className="mt-1 text-[11px] font-medium text-[var(--accent-brass)]">→ {d.outcome}</div>
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-md border-l-4 border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]">
              <strong>結果分析（{dilemma.outcome}）：</strong>
              {dilemma.analysis}
            </div>
          </section>
        </div>
      ) : (
        <section className="space-y-5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
          <div>
            <h2 className="font-serif-tc text-lg font-bold text-[var(--ink-primary)]">
              禁止外掛契約機：把「不准走捷徑」變成真實目的
            </h2>
            <p className="mt-1 text-xs text-[var(--ink-secondary)]">
              取消勾選禁止規則，看看一旦開了外掛捷徑，原本的挑戰感怎麼一瞬間歸零
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {PURPOSE_TASKS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTask(t.id)}
                className={`rounded-md border p-3.5 text-left transition ${
                  taskId === t.id
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:bg-[var(--bg-subtle)]'
                }`}
              >
                <div className="text-xs font-bold text-[var(--ink-primary)]">{t.name}</div>
                <div className="mt-1 text-[11px] text-[var(--ink-muted)]">{t.type}</div>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-6">
              <div className="text-xs font-semibold text-[var(--ink-secondary)]">
                設定「不准開外掛」規矩（打勾＝守住底線）
              </div>
              {activeTask.shortcuts.map((sc) => {
                const blocked = blockedShortcuts.includes(sc);
                return (
                  <label
                    key={sc}
                    className="flex cursor-pointer items-center justify-between rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs"
                  >
                    <span className={blocked ? 'font-semibold text-[var(--ink-primary)]' : 'text-[var(--ink-muted)] line-through'}>
                      禁止：{sc}
                    </span>
                    <input
                      type="checkbox"
                      checked={blocked}
                      onChange={() => toggleShortcut(sc)}
                      className="h-4 w-4 accent-[var(--accent-primary)]"
                    />
                  </label>
                );
              })}
            </div>

            <div className="space-y-3 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 lg:col-span-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[var(--ink-secondary)]">這份目的還剩多少真實份量</span>
                <span
                  className={`font-mono-tech text-xl font-bold ${
                    integrityPct === 100
                      ? 'text-[var(--accent-sage)]'
                      : integrityPct > 0
                      ? 'text-[var(--accent-brass)]'
                      : 'text-[var(--accent-crimson)]'
                  }`}
                >
                  {integrityPct}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded bg-[var(--border-subtle)]">
                <div
                  className="h-full transition-all duration-300"
                  style={{
                    width: `${integrityPct}%`,
                    backgroundColor: integrityPct === 100 ? '#25644a' : integrityPct > 0 ? '#b45309' : '#9b2c2c',
                  }}
                />
              </div>
              <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                {activeTask.agentRelative
                  ? integrityPct === 100
                    ? '這是完全不需要硬編規則、本質上永遠不能交給 AI 代勞的個人承諾：由你本人親手去做，就是它全部的意義。'
                    : '看到沒？一旦找 AI 替你掃墓追思，或是吃藥把思念關掉，這份「非你本人不可」的意義當場就破功了！'
                  : integrityPct === 100
                  ? '外掛全封！就像打高爾夫規定不准用手放球進洞，靠著對廉價捷徑說「不」，活出了莊嚴投入的「是」。'
                  : integrityPct === 0
                  ? '所有外掛全開，變成一鍵完成，挑戰感跟成就感瞬間歸零！'
                  : '放寬了一部分捷徑，挑戰張力與贏得朋友敬佩的含金量也跟著打折。'}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
