import { useState, useEffect } from 'react';
import { CheckCircle2, Eye, RotateCcw, ShieldAlert, Sparkles, XCircle } from 'lucide-react';
import { LabComponentProps } from '../../../types/book';

interface ScreenCase {
  id: string;
  character: string;
  role: string;
  story: string;
  question: string;
  choices: { id: 'no-screen' | 'has-screen'; label: string }[];
  correct: 'no-screen' | 'has-screen';
  reveal: string;
}

const CASES: ScreenCase[] = [
  {
    id: 'sc-1',
    character: '晚年的唐璜',
    role: '西班牙山頂修道院獨居老人',
    story:
      '肉體老去後，他不再追逐女人，獨自住進西班牙荒涼山頂的修道院。他不向神祈禱，也不翻舊情人的畫像回味，只從炙熱石牆狹縫望向無靈魂的平原。',
    question: '他住進修道院，是悄悄立起「宗教懺悔屏風」，還是依然「沒有屏風」？',
    choices: [
      { id: 'no-screen', label: '沒有屏風：這是無神極樂走到盡頭後的清醒苦行' },
      { id: 'has-screen', label: '立起屏風：老了怕下地獄，終究躲回修道院求救贖' },
    ],
    correct: 'no-screen',
    reveal:
      '這正是卡繆最喜歡的唐璜結局！感官極樂與冷峻苦行本是同一種無神赤貧的兩面。他既不後悔（後悔只是朝向過去的希望），也不祈求奇蹟，坦然看著身體衰老這場遊戲規則。',
  },
  {
    id: 'sc-2',
    character: '阿德里安娜・勒庫弗勒',
    role: '17 世紀法國名伶（臨終拒棄演戲遭教會絕罰）',
    story:
      '臨終前她願意懺悔，卻含淚拒絕發誓放棄演員職業，教會因而拒絕為她舉行臨終聖禮。卡繆居然認為教會「判得極準」，那麼這位女伶本身有沒有立起屏風？',
    question: '她在死亡面前拒絕放棄演戲，代表什麼狀態？',
    choices: [
      { id: 'no-screen', label: '沒有屏風：在死亡抽搐中選擇今生激情而非永恆赦罪' },
      { id: 'has-screen', label: '立起屏風：她只是沉迷掌聲虛榮，逃避面對死亡' },
    ],
    correct: 'no-screen',
    reveal:
      '卡繆讚嘆教會看懂了演戲「在今生倍增靈魂」與永恆救贖水火不容，而女伶明知代價卻選擇激情而非上帝，演出了她一生最艱難、最清醒的角色。',
  },
  {
    id: 'sc-3',
    character: '「等我賺夠錢就幸福」的革命征服者',
    role: '手握重兵的野心將領',
    story:
      '他原本為了反抗不公而投入歷史鬥爭，但贏了幾場戰役後開始堅信：「只要再拿下最後三座城，建立永恆帝國，歷史就會幫我證成一切、從此幸福！」',
    question: '身為「征服者」，他還算卡繆筆下的荒謬之人嗎？',
    choices: [
      { id: 'no-screen', label: '沒有屏風：征服者本來就靠偉大野心推動歷史' },
      { id: 'has-screen', label: '立起屏風：他把手段當成目的，把「永恆帝國」當新神明' },
    ],
    correct: 'has-screen',
    reveal:
      '卡繆特別警告這道陷阱：一旦征服者淪為野心家、把「以後就能獲得永恆意義」當成活下去的支撐，他就在自己面前重新立起彩繪屏風，荒謬當場就消失了。',
  },
  {
    id: 'sc-4',
    character: '每天準時打卡的基層公務員',
    role: '市政府檔案室專員',
    story:
      '他一生既沒談過千場戀愛、也沒登台演過李爾王，更沒上過戰場。但他清清楚楚知道這份工作不會帶來永恆救贖，不靠來世也不靠升官幻夢麻醉自己，清醒地過完每個當下。',
    question: '過著這麼平凡規律的生活，他能算「沒有屏風的荒謬之人」嗎？',
    choices: [
      { id: 'no-screen', label: '沒有屏風：卡繆親口說他想寫的就是「沒有屏風的公務員」' },
      { id: 'has-screen', label: '立起屏風：只要還在上班打卡，就一定處於機械麻木中' },
    ],
    correct: 'no-screen',
    reveal:
      '完全正確！卡繆在第二部結尾鄭重澄清：貞潔者、公務員、共和國總統只要撤掉遮住斷頭台的幻想屏風，跟唐璜和征服者一樣都是荒謬的人。重點永遠在清醒，而非職業。',
  },
  {
    id: 'sc-5',
    character: '在安娜家苦等石像卻撲空的唐璜',
    role: '午夜赴約的挑戰者',
    story:
      '傳說石像司令官會在午夜前來拖他下地獄，唐璜欣然赴約等待懲罰，結果午夜鐘響，什麼超自然天譴都沒出現，四周只有冰冷寂靜。',
    question: '對卡繆而言，石像根本沒現身，對唐璜來說代表什麼？',
    choices: [
      { id: 'no-screen', label: '沒有屏風：那是「證明自己是對的」卻毫無神蹟的清冷真相' },
      { id: 'has-screen', label: '立起屏風：代表上天原諒了他，他可以安心逃過審判' },
    ],
    correct: 'no-screen',
    reveal:
      '石像代表永恆理性與震怒上帝。石像根本沒來，意味著宇宙連懲罰都懶得頒給你，把人徹底留在無神的清醒與孤獨裡。',
  },
  {
    id: 'sc-6',
    character: '把每次受苦都寫成「宇宙安排」的勵志作家',
    role: '暢銷心靈導師',
    story:
      '他經歷過嚴重低潮，走出來後到處演講說：「生命裡沒有白受的苦，每一次挫折都是宇宙為了讓你遇見更好自己所設計的考題，撐過去就必有回報。」',
    question: '這套鼓舞人心的說法，在卡繆的屏風檢測下會過關嗎？',
    choices: [
      { id: 'no-screen', label: '沒有屏風：能幫人撐過低潮、重新看見希望就是清醒' },
      { id: 'has-screen', label: '立起屏風：他替無意義的遭遇強行安上「宇宙考題」劇本' },
    ],
    correct: 'has-screen',
    reveal:
      '這是現代最常見的彩繪屏風。卡繆從不否認人可以從苦難中長出力量，但他拒絕替宇宙捏造「一切必有深意與回報」的幕後導演，因為那等於拿安慰畫布蓋住現實。',
  },
];

export function Lab3PaintedScreens({ onAllMissionsComplete }: LabComponentProps) {
  const [picks, setPicks] = useState<Record<string, string>>({});
  const [notified, setNotified] = useState(false);

  const count = Object.keys(picks).length;
  const correctCount = CASES.filter((c) => picks[c.id] === c.correct).length;

  useEffect(() => {
    if (count === CASES.length && !notified) {
      setNotified(true);
      onAllMissionsComplete?.();
    }
  }, [count, notified, onAllMissionsComplete]);

  return (
    <div className="space-y-6">
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              義大利博物館彩繪屏風檢測
            </span>
            <h2 className="font-serif-tc mt-1 text-lg font-bold text-[var(--ink-primary)]">
              神父曾用彩繪屏風替死刑犯遮住斷頭台。以下 6 份檔案，誰偷偷立起了屏風？
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-xs font-semibold text-[var(--ink-secondary)]">
              已檢測 {count}/{CASES.length} · 判斷正確 {correctCount}
            </span>
            {count > 0 && (
              <button
                type="button"
                onClick={() => setPicks({})}
                className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--ink-secondary)] hover:bg-[var(--bg-canvas)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                重檢
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="space-y-4">
        {CASES.map((item, idx) => {
          const picked = picks[item.id];
          const ok = picked === item.correct;
          return (
            <article
              key={item.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded bg-[var(--accent-primary-soft)] px-2 py-0.5 font-mono-tech font-bold text-[var(--accent-primary)]">
                  檔案 #{idx + 1}
                </span>
                <span className="font-serif-tc text-base font-bold text-[var(--ink-primary)]">{item.character}</span>
                <span className="text-[var(--ink-muted)]">· {item.role}</span>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">{item.story}</p>
              <p className="mt-2.5 text-sm font-semibold text-[var(--ink-primary)]">{item.question}</p>

              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {item.choices.map((ch) => {
                  const selected = picked === ch.id;
                  let cls =
                    'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]';
                  if (picked) {
                    if (ch.id === item.correct) {
                      cls = 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] font-semibold text-[var(--ink-primary)]';
                    } else if (selected) {
                      cls = 'border-[var(--accent-crimson)] bg-[var(--accent-crimson-soft)] text-[var(--ink-primary)]';
                    } else {
                      cls = 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-muted)] opacity-65';
                    }
                  }
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      disabled={Boolean(picked)}
                      onClick={() => setPicks((prev) => ({ ...prev, [item.id]: ch.id }))}
                      className={`flex items-start justify-between gap-2 rounded-md border p-3 text-left text-xs leading-relaxed transition sm:text-sm ${cls}`}
                    >
                      <span>{ch.label}</span>
                      {picked && ch.id === item.correct && (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-sage)]" />
                      )}
                      {picked && selected && ch.id !== item.correct && (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-crimson)]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {picked && (
                <div
                  className={`mt-3 rounded-md border-l-4 p-3.5 text-xs leading-relaxed sm:text-sm ${
                    ok
                      ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--ink-primary)]'
                  }`}
                >
                  <strong className="inline-flex items-center gap-1">
                    {!ok && <ShieldAlert className="h-3.5 w-3.5 text-[var(--accent-brass)]" />}
                    {ok ? '拆解準確：' : '這裡藏了反轉：'}
                  </strong>
                  {item.reveal}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {count === CASES.length && (
        <div className="flex items-center gap-2.5 rounded-lg border border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] p-4 text-sm font-semibold text-[var(--accent-sage)]">
          <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            六份檔案全數檢測完畢（命中 {correctCount}/{CASES.length}）！唐璜、演員、征服者絕非職業崇拜，真正決定荒謬的，是你有沒有拿幻想屏風遮住現實。本關已自動記錄完成！
          </span>
        </div>
      )}
    </div>
  );
}
