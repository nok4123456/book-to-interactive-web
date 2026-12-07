import { useState, useEffect } from 'react';
import { CheckCircle2, Gavel, RotateCcw, Sparkles, XCircle } from 'lucide-react';
import { LabComponentProps } from '../../../types/book';

const ROUTINE_STEPS = [
  '星期一 07:00｜鬧鐘響，起床搭電車',
  '星期二 09:00｜辦公室工作四小時，吃午飯',
  '星期三 14:00｜再工作四小時，搭電車回家',
  '星期四 23:00｜洗澡睡覺，設好明天鬧鐘',
  '星期五 07:00｜起床、電車、打卡、吃飯、睡覺',
];

interface Defendant {
  id: string;
  name: string;
  quote: string;
  options: { id: 'kept' | 'kill-nostalgia' | 'force-unity'; label: string }[];
  correct: 'kept' | 'kill-nostalgia' | 'force-unity';
  verdictTitle: string;
  explanation: string;
}

const DEFENDANTS: Defendant[] = [
  {
    id: 'jaspers',
    name: '被告一：雅斯培（Karl Jaspers）',
    quote: '「我檢驗了歷史上每一座哲學大廈，證明人類理性終究只會迎來失敗。既然一切系統都失敗了，這場徹底的失敗本身，不就恰恰證明了『超越性』的存在嗎？」',
    options: [
      { id: 'kept', label: '過關：他誠實承認失敗，穩穩守住了荒謬' },
      { id: 'kill-nostalgia', label: '逃兵（宗教跳躍）：他把失敗神化，壓抑了人對明晰的渴望' },
      { id: 'force-unity', label: '逃兵（理性跳躍）：他靠數學公式把世界重新統一起來了' },
    ],
    correct: 'kill-nostalgia',
    verdictTitle: '卡繆宣判：最像漫畫的「哲學自殺」',
    explanation: '雅斯培在經驗裡只看到無能與失敗，卻毫無邏輯鋪墊地把「無法理解」直接升格成「超越性」。這靠變魔術把荒謬變成了上帝，違反了保留對峙的鐵律。',
  },
  {
    id: 'chestov',
    name: '被告二：謝斯托夫（Leo Chestov）',
    quote: '「普遍理性一碰上人類經驗的例外就碎成石塊。人自己辦得到的事不用求神，我們轉向上帝，正是為了求那『不可能之事』，越不講理才越顯神威！」',
    options: [
      { id: 'kept', label: '過關：他徹底擊碎理性，忠實活在混沌之中' },
      { id: 'kill-nostalgia', label: '逃兵（宗教跳躍）：他燒光理性獻祭給非理性，偷渡了彼岸安慰' },
      { id: 'force-unity', label: '逃兵（理性跳躍）：他替每件日常小物都配了永恆理型' },
    ],
    correct: 'kill-nostalgia',
    verdictTitle: '卡繆宣判：用荒謬當跳板驅散荒謬',
    explanation: '謝斯托夫以為「理性無用，但理性之外另有他物」，於是把整個理性獻祭給非理性。卡繆提醒，荒謬誕生於「有限但有效的理性」撞上非理性，把理性整座燒光同樣毀掉了荒謬。',
  },
  {
    id: 'kierkegaard',
    name: '被告三：齊克果（Søren Kierkegaard）',
    quote: '「我一生都活在劇痛與矛盾裡。既然什麼都無法被理性證明，我就獻上上帝最喜悅的祭品：『理智的犧牲』，靠信仰的荒誕躍入彼岸來獲得治癒。」',
    options: [
      { id: 'kept', label: '過關：他直視這根刺的劇痛，毫無妥協' },
      { id: 'kill-nostalgia', label: '逃兵（宗教跳躍）：他渴望被治癒，靠犧牲理智和荒謬和解了' },
      { id: 'force-unity', label: '逃兵（理性跳躍）：他主張引力定律就算沒有物質也永恆存在' },
    ],
    correct: 'kill-nostalgia',
    verdictTitle: '卡繆宣判：透過醜聞和解，終究還是和解',
    explanation: '卡繆借加利亞尼神父的話評點他：「人最要緊的是帶著自己的病痛活下去，不必急著求治癒。」齊克果把荒謬變成彼岸的門票，要求人放棄對清晰的渴望，仍是哲學自殺。',
  },
  {
    id: 'husserl',
    name: '被告四：胡塞爾（Edmund Husserl）',
    quote: '「我不信非理性，也不談上帝！我只把意識當投影機去描述具體事物。不過透過意向性，每個對象背後都顯露了永恆不變的『超時間本質』，連引力定律也獨立於物質永存。」',
    options: [
      { id: 'kept', label: '過關：不信宗教、專注看具體細節，完全忠於荒謬' },
      { id: 'kill-nostalgia', label: '逃兵（宗教跳躍）：他否定了人的意識，要求大家閉眼信仰' },
      { id: 'force-unity', label: '逃兵（理性跳躍）：他跳進「抽象的多神論」，重新請回了永恆理性' },
    ],
    correct: 'force-unity',
    verdictTitle: '卡繆宣判：這支形式大軍全是由將軍組成的！',
    explanation: '這是最容易猜錯的一關！逃離荒謬不只發生在宗教端。胡塞爾從謙遜描述出發，最後卻幫萬物配上無限多個超時間本質，強行替破碎世界找回永恆安慰，跟齊克果殊途同歸。',
  },
];

export function Lab1CliffCourt({ onAllMissionsComplete }: LabComponentProps) {
  const [routineClicks, setRoutineClicks] = useState(0);
  const routineCracked = routineClicks >= ROUTINE_STEPS.length;

  const [picks, setPicks] = useState<Record<string, string>>({});
  const [completedSent, setCompletedSent] = useState(false);

  const judgedCount = Object.keys(picks).length;
  const correctCount = DEFENDANTS.filter((d) => picks[d.id] === d.correct).length;

  useEffect(() => {
    if (routineCracked && judgedCount === DEFENDANTS.length && !completedSent) {
      setCompletedSent(true);
      onAllMissionsComplete?.();
    }
  }, [routineCracked, judgedCount, completedSent, onAllMissionsComplete]);

  const handleReset = () => {
    setRoutineClicks(0);
    setPicks({});
  };

  return (
    <div className="space-y-6">
      {/* Phase 1: Monday-to-Saturday Routine Cracker */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono-tech text-xs font-bold text-[var(--accent-brass)]">
              第一階段｜日常自動駕駛實驗
            </span>
            <h2 className="font-serif-tc mt-1 text-lg font-bold text-[var(--ink-primary)]">
              按著生活節拍一直點下去，看「為什麼」在哪一秒爆開
            </h2>
          </div>
          <span className="font-mono-tech rounded bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-semibold text-[var(--ink-secondary)]">
            {Math.min(routineClicks, ROUTINE_STEPS.length)} / {ROUTINE_STEPS.length} 天
          </span>
        </div>

        <div className="mt-4 space-y-2">
          {ROUTINE_STEPS.slice(0, routineClicks).map((step, idx) => (
            <div
              key={step}
              className="rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 font-mono-tech text-xs text-[var(--ink-secondary)]"
            >
              {idx + 1}. {step}
            </div>
          ))}
        </div>

        {!routineCracked ? (
          <button
            type="button"
            onClick={() => setRoutineClicks((c) => c + 1)}
            className="mt-4 inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--accent-primary-hover)]"
          >
            繼續執行下一天作息（點第 {routineClicks + 1} 下）
          </button>
        ) : (
          <div className="mt-4 rounded-lg border-2 border-[var(--accent-crimson)]/40 bg-[var(--accent-crimson-soft)] p-4">
            <div className="font-serif-tc text-base font-bold text-[var(--accent-crimson)]">
              星期六 07:00：「等一下，我每天做這一切，到底是『為什麼』？」
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
              就在自動駕駛卡殼的這一秒，令人作嘔的「倦怠」湧了上來。卡繆卻說這股倦怠是好事：它拆掉了機械習慣，第一次把意識叫醒。
              醒來之後，現在請坐上審判席，看看四位重量級哲學家遇到這道裂縫後，究竟有沒有守住清醒！
            </p>
          </div>
        )}
      </section>

      {/* Phase 2: Philosophical Suicide Courtroom */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
              <Gavel className="h-3.5 w-3.5" aria-hidden="true" />
              第二階段｜懸崖邊的逃兵審判庭
            </span>
            <h2 className="font-serif-tc mt-1 text-lg font-bold text-[var(--ink-primary)]">
              先讀每位哲學家的辯詞，再猜卡繆會判他「過關」還是「哪一種逃兵」
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-xs font-semibold text-[var(--ink-secondary)]">
              已審判 {judgedCount}/{DEFENDANTS.length} · 猜中 {correctCount} 題
            </span>
            {judgedCount > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                重玩
              </button>
            )}
          </div>
        </div>

        <div className="space-y-5">
          {DEFENDANTS.map((def) => {
            const chosen = picks[def.id];
            const isRight = chosen === def.correct;
            return (
              <div
                key={def.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 sm:p-5"
              >
                <div className="font-serif-tc text-base font-bold text-[var(--ink-primary)]">{def.name}</div>
                <blockquote className="mt-2 rounded border-l-4 border-[var(--accent-brass)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {def.quote}
                </blockquote>

                <div className="mt-3 space-y-2">
                  {def.options.map((opt) => {
                    const selected = chosen === opt.id;
                    let cls =
                      'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]';
                    if (chosen) {
                      if (opt.id === def.correct) {
                        cls = 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)] font-semibold';
                      } else if (selected) {
                        cls = 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--ink-primary)]';
                      } else {
                        cls = 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-muted)] opacity-70';
                      }
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(chosen)}
                        onClick={() => setPicks((prev) => ({ ...prev, [def.id]: opt.id }))}
                        className={`flex w-full items-center justify-between gap-2 rounded-md border px-3.5 py-2.5 text-left text-xs transition sm:text-sm ${cls}`}
                      >
                        <span>{opt.label}</span>
                        {chosen && opt.id === def.correct && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                        )}
                        {chosen && selected && opt.id !== def.correct && (
                          <XCircle className="h-4 w-4 shrink-0 text-[var(--accent-crimson)]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <div
                    className={`mt-3 rounded-md border-l-4 p-3.5 text-xs leading-relaxed sm:text-sm ${
                      isRight
                        ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <div className="font-bold">{isRight ? '判斷精準！' : '直覺被騙到了：'}{def.verdictTitle}</div>
                    <p className="mt-1">{def.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {routineCracked && judgedCount === DEFENDANTS.length && (
          <div className="mt-5 flex items-center gap-2.5 rounded-lg border border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] p-4 text-sm font-semibold text-[var(--accent-sage)]">
            <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>
              審判庭結案！四位大師全被你揭穿：不管是宗教端還是理性端，凡是靠跳躍找永恆安慰的都毀掉了荒謬。已自動記錄本關卡完成！
            </span>
          </div>
        )}
      </section>
    </div>
  );
}
