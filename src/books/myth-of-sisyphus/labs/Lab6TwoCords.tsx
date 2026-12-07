import { useEffect, useState } from 'react';
import { CheckCircle2, RotateCcw, Scale, Sparkles, Sun, Shield } from 'lucide-react';
import { LabComponentProps } from '../../../types/book';

type CordChoiceType = 'white' | 'black' | 'both';

interface CordOption {
  type: CordChoiceType;
  label: string;
  feedback: string;
}

interface EssayDilemma {
  id: string;
  essayTitle: string;
  year: string;
  situation: string;
  options: CordOption[];
}

const ESSAY_DILEMMAS: EssayDilemma[] = [
  {
    id: 'tc-1',
    essayTitle: '《阿爾及爾的夏天》',
    year: '1936',
    situation:
      '你在港口貧民區看著人們赤腳曬太陽、在海浪裡大笑，但同時知道這群人一輩子都很難翻身致富，老了也會面臨孤獨。你怎麼看待這份沒有未來的陽光快樂？',
    options: [
      {
        type: 'white',
        label: '只拉白線：貧窮根本很浪漫，不用理會社會條件，曬太陽就夠了',
        feedback: '只拉白線會滑向粉飾太平。卡繆強調阿爾及爾的青春光彩真實存在，但絕不能因此美化貧困或掩蓋晚年的孤獨。',
      },
      {
        type: 'black',
        label: '只拉黑線：他們只是被麻醉的無知群眾，應該放棄感官享樂全力鬥爭',
        feedback: '只拉黑線會把活生生的人變成意識形態工具。卡繆拒絕替別人宣判當下的歡笑毫無價值。',
      },
      {
        type: 'both',
        label: '雙線拉緊：承認陽光與大海的豐盈，同時不對貧窮與必死的代價撒謊',
        feedback: '精準接上阿爾及爾的雙重誠實！對希臘人而言，潘朵拉盒子底下的希望才是最可怕的禍害；在貧窮裡毫不怨恨地活在當下，同時清醒看見現實限制。',
      },
    ],
  },
  {
    id: 'tc-2',
    essayTitle: '《米諾陶，或在奧蘭駐足》',
    year: '1939',
    situation:
      '你搬到一座像奧蘭一樣背對大海、滿街庸俗商業雕像與塵土的無聊城市。每天下班都覺得周圍毫無美感與靈感，你會怎麼面對這座「無聊的迷宮」？',
    options: [
      {
        type: 'white',
        label: '只拉白線：趕緊逃去異國風景區，遠離這些粗俗的人與水泥建築',
        feedback: '逃避無聊只會讓內心更脆弱。卡繆在奧蘭發現，帶著高人一等的審美潔癖反而會讓你錯過荒漠裡特有的清醒。',
      },
      {
        type: 'black',
        label: '只拉黑線：整天怒罵城市腐敗愚蠢，讓憤怒與批判佔滿每一分鐘',
        feedback: '長期的憤恨會把人變成自己討厭的僵硬石像，失去感受拳擊場汗水與海風的感官敏銳度。',
      },
      {
        type: 'both',
        label: '雙線拉緊：先對這片乾旱無聊說「是」，在平庸與石頭裡練出不被雜音吞掉的清醒',
        feedback: '這正是奧蘭教會卡繆的功課！不被城市庸俗同化，也不躲進高傲夢境，在最無聊的地方把自己磨得像石頭一樣清醒堅硬。',
      },
    ],
  },
  {
    id: 'tc-3',
    essayTitle: '《海倫的流放》',
    year: '1948',
    situation:
      '戰後歐洲百廢待興，一派強硬派宣稱：「歷史就是最高法庭，為了未來的新世界，現在可以犧牲個人自由與所有美感。」你會怎麼回應這股狂熱？',
    options: [
      {
        type: 'white',
        label: '只拉白線：政治都太髒了，把美與藝術鎖進美術館別管世事',
        feedback: '完全抽離時代會讓美失去重量。卡繆從未主張忘記戰爭傷口，而是反對用戰爭思維殺死所有尺度。',
      },
      {
        type: 'black',
        label: '只拉黑線：承認歷史必然性，為了遠方天堂忍受眼前的極權壓迫',
        feedback: '這正是歐洲把「海倫（美與尺度）」趕出家門的悲劇！當人把歷史推上神壇、忘記希臘的「界限（Nemesis）」，正義就會淪為合理化殺戮的機器。',
      },
      {
        type: 'both',
        label: '雙線拉緊：堅持希臘的「尺度」，追求歷史正義卻絕不越過殘害人命的紅線',
        feedback: '命中《海倫的流放》核心！希臘思想教人同時尊重陽光與界限：拒絕用「終極歷史目標」當藉口，容忍任何特權劊子手。',
      },
    ],
  },
  {
    id: 'tc-4',
    essayTitle: '《重返提帕薩》',
    year: '1952',
    situation:
      '熬過戰爭與意識形態內耗後，你重返記憶裡最美的提帕薩海邊廢墟，卻發現入口圍起鐵絲網、天空下著雨。過去純粹的陽光已經回不去了，你該怎麼走下去？',
    options: [
      {
        type: 'white',
        label: '只拉白線：閉上眼睛假裝鐵絲網不存在，只顧著懷念戰前的美好海風',
        feedback: '純真一旦見過歷史血腥就不可能假裝失憶。強行遺忘苦難只會讓感官變得空洞虛假。',
      },
      {
        type: 'black',
        label: '只拉黑線：發誓從此不再碰快樂與風景，因為這世界還有太多人在受苦',
        feedback: '卡繆在提帕薩雨後突然驚覺：如果你連美與陽光都一起閹割掉，你的反抗最後只會剩下冰冷怨恨，連為何而戰都會忘記。',
      },
      {
        type: 'both',
        label: '雙線拉緊：在寒冬深處守住內心的「不可戰勝之夏」，帶著這股暖意回到人間戰鬥',
        feedback: '全書最動人的一刻就在這裡！提帕薩教會卡繆，同時對「美」保持忠誠、對「被壓迫者」拒絕沉默，這兩件事互相支撐，缺一就會變質。',
      },
    ],
  },
  {
    id: 'tc-5',
    essayTitle: '《藝術家與他的時代》',
    year: '1953',
    situation:
      '身為創作者，整個社會都在逼你選邊站：文壇貴族要你寫遠離塵囂的純藝術，政黨宣傳機器要你寫歌功頌德的戰鬥口號。你的站位在哪裡？',
    options: [
      {
        type: 'white',
        label: '只拉白線：躲進象牙塔，宣稱藝術只對形式負責、與大眾苦難無關',
        feedback: '卡繆認為純粹的象牙塔形式主義已經過時，只顧著把玩文字會讓作品失去和時代呼吸的血脈。',
      },
      {
        type: 'black',
        label: '只拉黑線：加入政治教會，甘願當宣傳官替正確陣營寫樣板戲',
        feedback: '卡繆猛烈反對這種「為歷史服務」的藝術觀：一旦作家替任何權力寫宣傳稿，藝術就死了，人也變成了新統治者的幫兇。',
      },
      {
        type: 'both',
        label: '雙線拉緊：站進「受歷史擺布的人」身邊，拒絕沉默也不向任何政權下跪',
        feedback: '這正是卡繆晚年對創作的終極定義：作家不能為「製造歷史的人」服務，只能為「承受歷史的人」發聲，在美與苦難的雙重張力裡說真話。',
      },
    ],
  },
];

export function Lab6TwoCords({ onAllMissionsComplete }: LabComponentProps) {
  const [choices, setChoices] = useState<Record<string, CordChoiceType>>({});
  const [notified, setNotified] = useState(false);

  const answeredCount = Object.keys(choices).length;
  const whiteOnlyCount = Object.values(choices).filter((v) => v === 'white').length;
  const blackOnlyCount = Object.values(choices).filter((v) => v === 'black').length;
  const bothCount = Object.values(choices).filter((v) => v === 'both').length;

  // Balance needle: -50 (pure white ivory tower) to +50 (pure black ideology), 0 = balanced tension
  const balanceOffset = (blackOnlyCount - whiteOnlyCount) * 14;
  const ringX = 240 + Math.max(-110, Math.min(110, balanceOffset));
  const cordStrength = bothCount * 20;

  useEffect(() => {
    if (answeredCount === ESSAY_DILEMMAS.length && !notified) {
      setNotified(true);
      onAllMissionsComplete?.();
    }
  }, [answeredCount, notified, onAllMissionsComplete]);

  const statusText =
    answeredCount === 0
      ? '尚未拉繩：請從下方五篇散文的現場開始選擇'
      : bothCount === ESSAY_DILEMMAS.length
        ? '雙繩完美繃緊：你守住了「隆冬裡的不可戰勝之夏」與希臘尺度！'
        : Math.abs(balanceOffset) <= 14
          ? '大致平衡，但部分現場仍偏向單邊：試著調整成同時拉緊兩股繩索！'
          : balanceOffset < 0
            ? '偏往白線（象牙塔風險）：只抱緊陽光與美感，容易對身邊苦難失去警覺。'
            : '偏往黑線（教條狂熱風險）：只拉緊政治鬥爭與憤怒，容易忘記為何而活。';

  return (
    <div className="space-y-6">
      {/* Live SVG Tension Meter */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              黑白雙繩張力儀・肯認 ↔ 拒絕的擺盪
            </span>
            <h2 className="font-serif-tc mt-1 text-lg font-bold text-[var(--ink-primary)]">
              卡繆說自己始終在「美」與「苦難」兩股繩索之間保持張力：任何一邊鬆掉都會變質
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-xs font-semibold text-[var(--ink-secondary)]">
              已完成 {answeredCount}/{ESSAY_DILEMMAS.length} · 雙線並重 {bothCount}/5
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setChoices({})}
                className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                重調張力
              </button>
            )}
          </div>
        </div>

        {/* SVG Visualizer */}
        <div className="mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
          <svg
            viewBox="0 0 480 120"
            className="h-auto w-full select-none"
            role="img"
            aria-label="白線（美與陽光）與黑線（苦難與正義）雙繩張力平衡圖"
          >
            {/* Left anchor: White cord (Beauty & Sun) */}
            <rect x="14" y="34" width="94" height="44" rx="6" fill="var(--accent-brass-soft)" stroke="var(--accent-brass)" strokeWidth="1.5" />
            <text x="61" y="53" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-primary)">
              白線：陽光與美
            </text>
            <text x="61" y="69" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">
              過偏 → 象牙塔逃避
            </text>

            {/* Right anchor: Black cord (Suffering & Justice) */}
            <rect x="372" y="34" width="94" height="44" rx="6" fill="var(--accent-crimson-soft)" stroke="var(--accent-crimson)" strokeWidth="1.5" />
            <text x="419" y="53" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink-primary)">
              黑線：苦難正義
            </text>
            <text x="419" y="69" textAnchor="middle" fontSize="9.5" fill="var(--ink-muted)">
              過偏 → 歷史暴政
            </text>

            {/* Center ideal zone marker */}
            <line x1="240" y1="18" x2="240" y2="96" stroke="var(--accent-sage)" strokeWidth="1.5" strokeDasharray="4 3" />
            <text x="240" y="14" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-sage)">
              希臘尺度（雙線並重張力：{cordStrength}%）
            </text>

            {/* Left Cord */}
            <line
              x1="108"
              y1="56"
              x2={ringX - 14}
              y2="56"
              stroke="var(--accent-brass)"
              strokeWidth={3 + bothCount * 0.6}
            />
            {/* Right Cord */}
            <line
              x1={ringX + 14}
              y1="56"
              x2="372"
              y2="56"
              stroke="var(--accent-crimson)"
              strokeWidth={3 + bothCount * 0.6}
            />

            {/* Tension Ring */}
            <circle
              cx={ringX}
              cy="56"
              r="14"
              fill={bothCount >= 4 && Math.abs(balanceOffset) <= 14 ? 'var(--accent-sage)' : 'var(--accent-primary)'}
              stroke="#ffffff"
              strokeWidth="2.5"
            />
            <text x={ringX} y="60" textAnchor="middle" fontSize="10" fontWeight="700" fill="#ffffff">
              {bothCount}/5
            </text>

            <text x="240" y="112" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ink-secondary)">
              {statusText}
            </text>
          </svg>
        </div>

        <div className="mt-3 flex flex-wrap gap-3 text-xs text-[var(--ink-secondary)]">
          <span className="inline-flex items-center gap-1">
            <Sun className="h-3.5 w-3.5 text-[var(--accent-brass)]" aria-hidden="true" />
            只拉白線：{whiteOnlyCount} 次
          </span>
          <span className="inline-flex items-center gap-1">
            <Shield className="h-3.5 w-3.5 text-[var(--accent-crimson)]" aria-hidden="true" />
            只拉黑線：{blackOnlyCount} 次
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-sage)]">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            雙線拉緊：{bothCount} 次
          </span>
        </div>
      </section>

      {/* 5 Essay Scenarios */}
      <div className="space-y-4">
        {ESSAY_DILEMMAS.map((item, idx) => {
          const picked = choices[item.id];
          const pickedOption = item.options.find((o) => o.type === picked);

          return (
            <article
              key={item.id}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[var(--accent-primary-soft)] px-2 py-0.5 font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
                  散文現場 0{idx + 1}
                </span>
                <span className="font-serif-tc text-base font-bold text-[var(--ink-primary)]">
                  {item.essayTitle}
                </span>
                <span className="font-mono-tech text-xs text-[var(--ink-muted)]">({item.year})</span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">{item.situation}</p>

              <div className="mt-3 grid grid-cols-1 gap-2">
                {item.options.map((opt) => {
                  const selected = picked === opt.type;
                  const cls = selected
                    ? opt.type === 'both'
                      ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] font-semibold text-[var(--ink-primary)]'
                      : 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] font-semibold text-[var(--ink-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]';

                  return (
                    <button
                      key={opt.type}
                      type="button"
                      onClick={() => setChoices((prev) => ({ ...prev, [item.id]: opt.type }))}
                      className={`rounded-md border p-3 text-left text-xs leading-relaxed transition sm:text-sm ${cls}`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {pickedOption && (
                <div
                  className={`mt-3 rounded-md border-l-4 p-3.5 text-xs leading-relaxed sm:text-sm ${
                    pickedOption.type === 'both'
                      ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]'
                      : 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--ink-primary)]'
                  }`}
                >
                  <strong>{pickedOption.type === 'both' ? '雙線成形：' : '張力失衡提醒：'}</strong>
                  {pickedOption.feedback}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {answeredCount === ESSAY_DILEMMAS.length && (
        <div className="flex items-start gap-2.5 rounded-lg border border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] p-4 text-sm text-[var(--ink-primary)]">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-sage)]" aria-hidden="true" />
          <div>
            <p className="font-bold text-[var(--accent-sage)]">
              五篇散文現場全數體驗完成！（雙線並重 {bothCount}/5）本關已自動記錄完成
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              你可以隨時回頭改選不同選項，觀察張力儀怎麼偏向象牙塔或教條狂熱。這正是卡繆從 1936 年阿爾及爾一路走到 1953 年《藝術家與他的時代》最珍貴的禮物：在嚴冬深處，依然同時守住陽光與反抗不公的勇氣。
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
