import { useEffect, useState } from 'react';
import { CheckCircle2, FileSearch, RotateCcw, Search, Sparkles, XCircle } from 'lucide-react';
import { LabComponentProps } from '../../../types/book';

interface EvidenceLine {
  id: string;
  label: string;
  excerpt: string;
}

interface LiteraryDossier {
  id: string;
  author: string;
  work: string;
  missionTag: string;
  missionTone: 'smuggle' | 'hold';
  sceneBrief: string;
  prompt: string;
  lines: EvidenceLine[];
  correctLineId: string;
  verdictTitle: string;
  verdictExplanation: string;
}

const DOSSIERS: LiteraryDossier[] = [
  {
    id: 'hd-1',
    author: '杜斯妥也夫斯基',
    work: '《附魔者》・基里洛夫的房間',
    missionTag: '任務：指認教育性自殺的真正動機',
    missionTone: 'hold',
    sceneBrief:
      '工程師基里洛夫熱愛樹葉、小孩與生命，卻冷靜決定開槍自殺。他為何做出這個讓外人摸不著頭緒的選擇？請從三段證詞裡指出卡繆點名的核心動機。',
    prompt: '哪一段證詞揭露了基里洛夫為什麼被稱為「荒謬英雄」？',
    lines: [
      {
        id: 'a',
        label: '證詞 A',
        excerpt: '「生活實在太痛苦，加上經濟拮据與孤獨難熬，我再也撐不下去了，只想早點結束折磨。」',
      },
      {
        id: 'b',
        label: '證詞 B',
        excerpt: '「如果上帝不存在，我就是上帝。我必須用自殺戰勝人類對死亡的恐懼，替世人示範徹底的自由。」',
      },
      {
        id: 'c',
        label: '證詞 C',
        excerpt: '「我相信死後靈魂會升上天堂，屆時就能當面質問造物主為什麼讓無辜者受苦。」',
      },
    ],
    correctLineId: 'b',
    verdictTitle: '命中！這是一場「教育性自殺」',
    verdictExplanation:
      '基里洛夫並非厭世輕生，他甚至深愛人間細節。他想透過一次無關絕望的自殺，把人類從「怕死與求神」的奴役裡解放出來。卡繆敏銳發現，杜斯妥也夫斯基其實悄悄把這位無神論者寫成了一位替人類犧牲的基督替身。',
  },
  {
    id: 'hd-2',
    author: '杜斯妥也夫斯基',
    work: '《卡拉馬助夫兄弟們》・石頭旁的結局',
    missionTag: '任務：抓出偷渡希望的那一句',
    missionTone: 'smuggle',
    sceneBrief:
      '全書前半部透過伊凡提出「如果沒有不朽，一切皆允許」，把荒謬推理推到極致。然而卡繆判定杜斯妥也夫斯基最後還是背叛了荒謬，從荒謬小說家退回存在主義信仰者。',
    prompt: '請點出最後一刻替全書偷渡「來世救贖」的破案關鍵句：',
    lines: [
      {
        id: 'a',
        label: '證詞 A',
        excerpt: '伊凡向弟弟坦白：「就算我不再相信宇宙秩序，就算一切都荒唐透頂，我還是想靠著這股黏人的生命力活下去。」',
      },
      {
        id: 'b',
        label: '證詞 B',
        excerpt: '檢察官在法庭上痛批整個家族的冷漠與貪婪，把謀殺案歸咎於俄國知識分子失去傳統道德。',
      },
      {
        id: 'c',
        label: '證詞 C',
        excerpt: '孩子們在伊柳沙墓旁焦急地問死後會不會重逢，阿廖沙斬釘截鐵地回應：「我們一定會復活，一定會快樂地再相見！」',
      },
    ],
    correctLineId: 'c',
    verdictTitle: '破案！阿廖沙的一句承諾推翻了整場清醒推理',
    verdictExplanation:
      '伊凡的痛苦原本忠實守住了荒謬張力，但杜斯妥也夫斯基無法忍受讓問題懸在半空。結尾讓阿廖沙保證死後復活，等於用「未來必有永生」替殘酷現實補上標準答案，小說因此離開了荒謬藝術的紀律。',
  },
  {
    id: 'hd-3',
    author: '法蘭茲・卡夫卡',
    work: '《審判》・無由來的逮捕與浴缸釣魚',
    missionTag: '任務：指認荒謬藝術守住底線的診斷',
    missionTone: 'hold',
    sceneBrief:
      '銀行襄理 K. 一早醒來就被告知遭到逮捕，卻沒人說得出他犯了什麼罪。卡繆在附錄裡用一個極奇特的比喻形容卡夫卡的寫法：一個人在自家浴缸裡認真釣魚。',
    prompt: '哪一段解讀才抓準了卡繆稱讚《審判》與「浴缸釣魚」的真正用意？',
    lines: [
      {
        id: 'a',
        label: '證詞 A',
        excerpt: '釣魚人清清楚楚知道浴缸裡不可能有魚，卻依然每天認真甩竿；《審判》精準描寫了無解處境，不替讀者保留救贖出口。',
      },
      {
        id: 'b',
        label: '證詞 B',
        excerpt: '釣魚人其實堅信只要心夠誠，浴缸深處終究會浮出一條神祕大魚，象徵奇蹟一定會獎勵堅持的人。',
      },
      {
        id: 'c',
        label: '證詞 C',
        excerpt: '《審判》只是在諷刺奧匈帝國法院效率低落，只要推動司法改革就能徹底解決 K. 的困境。',
      },
    ],
    correctLineId: 'a',
    verdictTitle: '精準！《審判》是一份不撒謊的臨床診斷書',
    verdictExplanation:
      '卡繆非常欣賞《審判》的冷冽誠實：它從頭到尾把日常生活與荒唐程序無縫疊合，沒有替 K. 準備神蹟或翻案，也沒有硬塞道德教訓。就像明知沒魚仍專注甩竿，它完整呈現了荒謬本身。',
  },
  {
    id: 'hd-4',
    author: '法蘭茲・卡夫卡',
    work: '《城堡》・土地測量員與阿瑪莉亞的對照',
    missionTag: '任務：抓出卡夫卡最後偷偷放進去的希望',
    missionTone: 'smuggle',
    sceneBrief:
      '在較晚期的《城堡》裡，土地測量員 K. 拼命想進城堡卻處處碰壁。卡繆說《審判》只做診斷，《城堡》卻開始尋找解藥，讓希望從絕望的縫隙裡偷偷鑽了回來。',
    prompt: '請抓出卡夫卡讓「信仰跳躍」重新進場的關鍵轉折：',
    lines: [
      {
        id: 'a',
        label: '證詞 A',
        excerpt: '村女阿瑪莉亞收到城堡官員的侮辱信後當場撕毀拒絕，哪怕全家遭到村民排擠，她仍清醒承擔這份孤立。',
      },
      {
        id: 'b',
        label: '證詞 B',
        excerpt: 'K. 明明屢遭城堡體制嘲弄與拒絕，卻把這種殘酷無常當成神聖恩典的考驗，緊抓著「也許終究會被接納」的盼頭不放。',
      },
      {
        id: 'c',
        label: '證詞 C',
        excerpt: 'K. 抵達雪地村莊的第一晚，發現旅店裡連一張像樣的床都沒有，而且城堡的聯絡電話只傳來嗡嗡雜音。',
      },
    ],
    correctLineId: 'b',
    verdictTitle: '破案！這就是卡繆最嘆息的「也許（probably）」',
    verdictExplanation:
      '阿瑪莉亞原本守住了不屈的尊嚴，但整部《城堡》的情感重心逐漸傾向用謙卑與忍耐去祈求那位冷酷不可測的權威。卡夫卡把上帝的荒謬與無情，反過來當成繼續懷抱希望的理由，走上了和齊克果相似的跳躍之路。',
  },
];

export function Lab4HopeDetective({ onAllMissionsComplete }: LabComponentProps) {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [notified, setNotified] = useState(false);

  const answeredCount = Object.keys(picks).length;
  const hitCount = DOSSIERS.filter((d) => picks[d.id] === d.correctLineId).length;

  useEffect(() => {
    if (answeredCount === DOSSIERS.length && !notified) {
      setNotified(true);
      onAllMissionsComplete?.();
    }
  }, [answeredCount, notified, onAllMissionsComplete]);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
              <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
              荒謬文評偵探社・四份大師卷宗
            </span>
            <h2 className="font-serif-tc mt-1 text-lg font-bold text-[var(--ink-primary)]">
              小說是最危險的考場：誰守住了清醒？誰在最後一頁偷偷塞進希望？
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              閱讀杜斯妥也夫斯基與卡夫卡的四個文本現場，直接點選你認定的破案證詞。
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-xs font-semibold text-[var(--ink-secondary)]">
              已結案 {answeredCount}/{DOSSIERS.length} · 精準破案 {hitCount}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setPicks({})}
                className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                重新勘驗
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="space-y-5">
        {DOSSIERS.map((dossier, idx) => {
          const picked = picks[dossier.id];
          const isCorrect = picked === dossier.correctLineId;

          return (
            <article
              key={dossier.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[var(--accent-primary-soft)] px-2 py-0.5 font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
                    卷宗 0{idx + 1}
                  </span>
                  <span className="font-serif-tc text-base font-bold text-[var(--ink-primary)]">
                    {dossier.author} · {dossier.work}
                  </span>
                </div>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                    dossier.missionTone === 'smuggle'
                      ? 'bg-[var(--accent-crimson-soft)] text-[var(--accent-crimson)]'
                      : 'bg-[var(--accent-sage-soft)] text-[var(--accent-sage)]'
                  }`}
                >
                  {dossier.missionTag}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">{dossier.sceneBrief}</p>
              <p className="mt-2.5 flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                <Search className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
                {dossier.prompt}
              </p>

              <div className="mt-3 space-y-2">
                {dossier.lines.map((line) => {
                  const selected = picked === line.id;
                  const rightLine = line.id === dossier.correctLineId;
                  let cls =
                    'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]';
                  if (picked) {
                    if (rightLine) {
                      cls = 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]';
                    } else if (selected) {
                      cls = 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--ink-primary)]';
                    } else {
                      cls = 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-muted)] opacity-65';
                    }
                  }

                  return (
                    <button
                      key={line.id}
                      type="button"
                      disabled={Boolean(picked)}
                      onClick={() => setPicks((prev) => ({ ...prev, [dossier.id]: line.id }))}
                      className={`flex w-full items-start justify-between gap-3 rounded-md border p-3.5 text-left text-xs leading-relaxed transition sm:text-sm ${cls}`}
                    >
                      <div>
                        <span className="mr-2 font-mono-tech font-bold text-[var(--accent-primary)]">
                          {line.label}
                        </span>
                        <span>{line.excerpt}</span>
                      </div>
                      {picked && rightLine && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                      )}
                      {picked && selected && !rightLine && (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson)]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {picked && (
                <div
                  className={`mt-3.5 rounded-md border-l-4 p-3.5 text-xs leading-relaxed sm:text-sm ${
                    isCorrect
                      ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--ink-primary)]'
                  }`}
                >
                  <p className="font-bold">
                    {isCorrect ? dossier.verdictTitle : `差一點！真正關鍵的是「${dossier.lines.find((l) => l.id === dossier.correctLineId)?.label}」`}
                  </p>
                  <p className="mt-1">{dossier.verdictExplanation}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {answeredCount === DOSSIERS.length && (
        <div className="flex items-start gap-2.5 rounded-lg border border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] p-4 text-sm text-[var(--ink-primary)]">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-sage)]" aria-hidden="true" />
          <div>
            <p className="font-bold text-[var(--accent-sage)]">
              四份大師卷宗全數結案（命中 {hitCount}/{DOSSIERS.length}）！本關已自動記錄完成
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              杜斯妥也夫斯基與卡夫卡都敢把人物推到深淵邊緣，卻都在最後關頭把「復活」或「也許會被接納」留作出口。卡繆提醒讀者：真正的荒謬創作就像在黏土上雕刻，只忠實描繪眼前的血肉處境，連自己的作品都不求永垂不朽。
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
