import { useState, useEffect } from 'react';
import { CheckCircle2, Coins, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { LabComponentProps } from '../../../types/book';

interface BetRound {
  id: string;
  roundNum: number;
  title: string;
  scenario: string;
  choices: { id: string; label: string; intuitionHint: string }[];
  correctId: string;
  twistHeadline: string;
  revealBody: string;
}

const ROUNDS: BetRound[] = [
  {
    id: 'bet-1',
    roundNum: 1,
    title: '第一回合：誰才是「自殺」真正的反面？',
    scenario:
      '如果你問路人「自殺的反面是什麼？」，大家多半會答「珍惜生命的健康樂觀者」。但卡繆在第一部第四節提出一個震撼對照，你押哪一個才是卡繆筆下自殺真正的反面？',
    choices: [
      { id: 'optimist', label: '對未來充滿希望、深信明天會更好的樂觀主義者', intuitionHint: '日常直覺首選' },
      { id: 'condemned', label: '站在行刑前最後一秒、睜眼盯著幾碼外鞋帶的死刑犯', intuitionHint: '看起來很黑暗' },
      { id: 'monk', label: '在修道院裡平靜接受死亡、等待升上天堂的修士', intuitionHint: '平靜不恐懼' },
    ],
    correctId: 'condemned',
    twistHeadline: '反轉揭曉：自殺的反面是被判死刑的人！',
    revealBody:
      '樂觀者跟修士都靠「希望」逃離荒謬，自殺者則是靠死亡「同意並解決」荒謬；唯獨即將受刑卻不肯自願赴死、連最後一秒仍緊盯著幾碼外鞋帶的死刑犯，同時保住了對死亡的清醒意識與絕不和解的反抗。',
  },
  {
    id: 'bet-2',
    roundNum: 2,
    title: '第二回合：40 年轟烈探險 vs. 60 年平實日常',
    scenario:
      '卡繆喊出「用經驗的量取代質」。假設甲、乙兩人都保持同等高度的清醒，甲活了 40 年環遊世界、冒險犯難；乙活了 60 年平凡穩定的日常生活。照卡繆的標準，你押誰的「經驗量」贏？',
    choices: [
      { id: 'forty', label: '40 年的甲：經歷大風大浪、戲劇密度極高，一年抵別人三年', intuitionHint: '多數人直覺會押甲' },
      { id: 'sixty', label: '60 年的乙：外在奇遇不加分，實打實多活的 20 年清醒無可替代', intuitionHint: '看似平淡的選項' },
      { id: 'tie', label: '平手：只要同樣清醒，活幾年根本沒差', intuitionHint: '折衷選項' },
    ],
    correctId: 'sixty',
    twistHeadline: '反轉揭曉：60 年的乙完勝！',
    revealBody:
      '卡繆親手拆穿了「靠外境累積經驗」的錯覺：相同歲數下，世界給每個人的經驗總和相同，差別只在清醒程度。既然兩人都清醒，沒有任何烈火般的深度能抵過多活二十年，早死才是荒謬者唯一真正的敵人。',
  },
  {
    id: 'bet-3',
    roundNum: 3,
    title: '第三回合：沒有上帝，「凡事皆被允許」代表能放縱嗎？',
    scenario:
      '杜斯妥也夫斯基筆下的伊凡說「沒有上帝，凡事皆被允許」。卡繆借用這句話時，你押他對這句話的真實態度是哪一種？',
    choices: [
      { id: 'party', label: '狂喜解放：終於沒有道德束縛，想幹嘛就幹嘛，連犯罪也合理', intuitionHint: '網路常見誤讀' },
      { id: 'binds', label: '苦澀束縛：這絕不代表沒事被禁止，荒謬者反而必須清醒替後果買單', intuitionHint: '跟字面完全相反' },
      { id: 'deny', label: '全面否認：卡繆認為就算沒上帝，自然界仍刻著客觀的永恆道德律', intuitionHint: '傳統倫理派' },
    ],
    correctId: 'binds',
    twistHeadline: '反轉揭曉：荒謬不會放縱人，它反而束縛人！',
    revealBody:
      '卡繆直言伊凡這句話帶著苦澀而非狂喜。荒謬只承認所有後果彼此等價、事後悔恨毫無用處，絕不鼓勵幼稚的犯罪；在這個世界裡「有負責任、願意買單的人，沒有背負原罪的罪人」。',
  },
  {
    id: 'bet-4',
    roundNum: 4,
    title: '第四回合：郵局小職員 vs. 橫掃歐亞的征服者',
    scenario:
      '書裡花大篇幅描寫唐璜、名演員與革命征服者。現在把一個每天在櫃台蓋郵戳的基層郵局小職員，跟征服者擺在同一張天平上。卡繆會怎麼評斷兩人誰比較「荒謬」？',
    choices: [
      { id: 'conqueror', label: '征服者大勝：郵局小職員被體制困死，活不出荒謬的氣魄', intuitionHint: '英雄主義直覺' },
      { id: 'equal', label: '完全平等：只要擁有同樣的清醒意識，郵局小職員等於征服者', intuitionHint: '徹底顛覆英雄崇拜' },
      { id: 'clerk', label: '郵局小職員大勝：因為他每天重複蓋章比征服者更像推石頭', intuitionHint: '形式類比陷阱' },
    ],
    correctId: 'equal',
    twistHeadline: '反轉揭曉：兩者完全平等！',
    revealBody:
      '卡繆親口寫下：「只要擁有同樣的意識，郵局小職員就與征服者完全平等。」唐璜、演員與征服者只是把張力放大的素描，絕不是職業高低或道德榜樣；關鍵永遠只在你有沒有撤掉面前的幻想屏風。',
  },
];

export function Lab2CounterintuitiveBet({ onAllMissionsComplete }: LabComponentProps) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [doneNotified, setDoneNotified] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const correctCount = ROUNDS.filter((r) => answers[r.id] === r.correctId).length;
  const wrongCount = answeredCount - correctCount;
  const chips = 100 + correctCount * 30 - wrongCount * 20;

  useEffect(() => {
    if (answeredCount === ROUNDS.length && !doneNotified) {
      setDoneNotified(true);
      onAllMissionsComplete?.();
    }
  }, [answeredCount, doneNotified, onAllMissionsComplete]);

  return (
    <div className="space-y-6">
      {/* Live Scoreboard */}
      <section className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-[var(--bg-observatory)] p-5 text-[var(--ink-inverse)]">
        <div>
          <span className="font-mono-tech text-xs font-bold tracking-wider text-amber-300">
            INTUITION VS. CAMUS · 4 ROUNDS
          </span>
          <h2 className="font-serif-tc mt-1 text-xl font-bold">
            每回合押注你的直覺（答對 +30 籌碼，被直覺騙到 -20 籌碼）
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <div className="rounded-md border border-white/15 bg-[var(--bg-observatory-elevated)] px-4 py-2 text-center">
            <div className="text-[10px] text-slate-300">目前清醒籌碼</div>
            <div className="mt-0.5 flex items-center justify-center gap-1.5 font-mono-tech text-xl font-bold text-amber-300">
              <Coins className="h-4 w-4" aria-hidden="true" />
              {chips}
            </div>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1 rounded border border-white/20 px-3 py-2 text-xs text-slate-200 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              重押
            </button>
          )}
        </div>
      </section>

      {/* Four Rounds */}
      <div className="space-y-5">
        {ROUNDS.map((round) => {
          const picked = answers[round.id];
          const isCorrect = picked === round.correctId;
          return (
            <section
              key={round.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div className="font-mono-tech text-xs font-bold text-[var(--accent-brass)]">
                ROUND {round.roundNum} / {ROUNDS.length}
              </div>
              <h3 className="font-serif-tc mt-1 text-lg font-bold text-[var(--ink-primary)]">{round.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">{round.scenario}</p>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {round.choices.map((c) => {
                  const selected = picked === c.id;
                  let cls =
                    'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]';
                  if (picked) {
                    if (c.id === round.correctId) {
                      cls = 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]';
                    } else if (selected) {
                      cls = 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--ink-primary)]';
                    } else {
                      cls = 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-muted)] opacity-65';
                    }
                  }
                  return (
                    <button
                      key={c.id}
                      type="button"
                      disabled={Boolean(picked)}
                      onClick={() => setAnswers((prev) => ({ ...prev, [round.id]: c.id }))}
                      className={`flex flex-col justify-between rounded-md border p-3.5 text-left transition ${cls}`}
                    >
                      <div className="flex items-start justify-between gap-2 text-xs font-semibold leading-relaxed sm:text-sm">
                        <span>{c.label}</span>
                        {picked && c.id === round.correctId && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                        )}
                        {picked && selected && c.id !== round.correctId && (
                          <XCircle className="h-4 w-4 shrink-0 text-[var(--accent-crimson)]" />
                        )}
                      </div>
                      <span className="mt-2 font-mono-tech text-[10px] text-[var(--ink-muted)]">
                        {c.intuitionHint}
                      </span>
                    </button>
                  );
                })}
              </div>

              {picked && (
                <div
                  className={`mt-4 rounded-md border-l-4 p-4 text-sm leading-relaxed ${
                    isCorrect
                      ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--ink-primary)]'
                  }`}
                >
                  <div className="font-bold">
                    {isCorrect ? '押中了（+30）！' : '落入直覺陷阱（-20）！'} {round.twistHeadline}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
                    {round.revealBody}
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {answeredCount === ROUNDS.length && (
        <div className="flex items-center gap-2.5 rounded-lg border border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] p-4 text-sm font-semibold text-[var(--accent-sage)]">
          <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            四回合對賭結束！最終籌碼 {chips}（猜中 {correctCount} / {ROUNDS.length}）。卡繆最強的殺傷力就在這幾個最容易被日常直覺誤讀的反轉。本關已自動記錄完成！
          </span>
        </div>
      )}
    </div>
  );
}
