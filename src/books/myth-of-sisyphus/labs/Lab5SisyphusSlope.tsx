import { useEffect, useState } from 'react';
import { CheckCircle2, Flame, Mountain, RotateCcw, Scale, Sparkles, XCircle } from 'lucide-react';
import { LabComponentProps } from '../../../types/book';

interface CrimeCharge {
  id: string;
  title: string;
  detail: string;
  isTrueCrime: boolean;
  reveal: string;
}

const CRIME_CHARGES: CrimeCharge[] = [
  {
    id: 'cr-1',
    title: '出賣宙斯秘密，只為換取柯林斯城的一座清泉',
    detail: '河神阿索波斯找不到被宙斯擄走的女兒，薛西弗斯答應指路，條件是替缺水的柯林斯城堡湧出一眼泉水。',
    isTrueCrime: true,
    reveal: '真實罪狀！在天雷的震怒與人間的清水之間，薛西弗斯毫不猶豫選了水。這份對大地感官的熱愛正是他激怒眾神的起點。',
  },
  {
    id: 'cr-2',
    title: '用鐵鍊把死神綁起來，害冥界空蕩蕩',
    detail: '荷馬稱他是最聰明謹慎的凡人。傳說他親手鎖住死神塔納托斯，冥王普魯托看著荒涼無聲的冥界氣急敗壞，只好派戰神去搶人。',
    isTrueCrime: true,
    reveal: '真實罪狀！蔑視眾神、憎恨死亡，正是薛西弗斯在神話裡的兩大招牌性格。',
  },
  {
    id: 'cr-3',
    title: '率領凡人軍隊攻打奧林帕斯山，想篡奪神王寶座',
    detail: '因為野心膨脹、妄圖統治全宇宙，他鑄造神兵攻上山頂，失敗後才被罰推石頭。',
    isTrueCrime: false,
    reveal: '假謠言！他對當神王一點興趣都沒有。他激怒眾神的理由比篡位更「凡俗」：他太愛太陽、大海與溫暖的石頭。',
  },
  {
    id: 'cr-4',
    title: '臨終設計妻子，騙冥王放他回陽間後賴著不走',
    detail: '他叮囑妻子別幫自己辦葬禮，到冥界後假裝憤怒要求回去處罰不孝之妻；一重見海灣與陽光，他就爽快賴在人間好多年。',
    isTrueCrime: true,
    reveal: '真實罪狀！這段「偷回人間看海」是卡繆最著迷的一幕。為了多享受幾年陽光與海水，他情願後來承擔永恆的懲罰，直到信使神墨丘利親自下來抓人。',
  },
];

interface SlopeStation {
  id: string;
  step: number;
  label: string;
  shortTag: string;
  x: number;
  y: number;
  scene: string;
  camusNote: string;
}

const STATIONS: SlopeStation[] = [
  {
    id: 'st-1',
    step: 1,
    label: '山腳起步',
    shortTag: '扛起重量',
    x: 78,
    y: 222,
    scene: '他把臉頰貼緊巨石，肩膀抵住覆滿泥土的岩塊，雙手在焦土上重新抓緊。這股日復一日的疲憊，跟現代工廠裡重複同一套動作的工人一模一樣。',
    camusNote: '卡繆強調：現代工人的命運同樣荒謬，只是只有在他「意識到」這一切的罕見瞬間，悲劇才會真正啟動。',
  },
  {
    id: 'st-2',
    step: 2,
    label: '半坡頂石',
    shortTag: '全身繃緊',
    x: 182,
    y: 152,
    scene: '肌肉緊繃、呼吸急促，整個人被巨石的重量佔滿。此時他的全部精力都花在維持平衡、不讓石頭往後滑落，幾乎沒有空檔思考命運。',
    camusNote: '卡繆說，當肉體全神貫注在費力攀爬時，人跟石頭混成一體；真正讓神話變得悲壯的時刻，還在更後面。',
  },
  {
    id: 'st-3',
    step: 3,
    label: '登頂瞬間',
    shortTag: '短暫達陣',
    x: 290,
    y: 72,
    scene: '經過漫長掙扎，巨石終於頂上無星無月的黑暗山頂。一般人最容易以為這是勝利的高光時刻，但下一秒石頭就會憑重力轟然滾落。',
    camusNote: '多數讀者會猜這裡是勝利點，但卡繆刻意跳過「登頂成就感」。因為那種成果一秒就歸零，真正打敗命運的戲不在山頂。',
  },
  {
    id: 'st-4',
    step: 4,
    label: '凝望滾落與懷鄉',
    shortTag: '石頭的勝利',
    x: 410,
    y: 146,
    scene: '巨石一路翻滾回山腳平原。如果他此刻回頭眷戀當年陽間的陽光海灣，心底升起「真希望能逃回過去幸福」的渴望，深沉的憂鬱就會瞬間壓垮他。',
    camusNote: '這就是卡繆口中「石頭的勝利」！壓倒薛西弗斯的往往是記憶與幸福渴望滲進心頭時，內心發出的嘆息與不甘，遠比岩石本身的重量沉重。',
  },
  {
    id: 'st-5',
    step: 5,
    label: '空手走下山',
    shortTag: '清醒的勝利',
    x: 515,
    y: 222,
    scene: '他轉身邁開沉重而均勻的步伐，空著雙手走回平原。在這段不必推石頭的喘息空檔裡，他清清楚楚看著自己毫無指望的整個命運，沒有半點幻想。',
    camusNote: '卡繆最關注的就是這一段下山路！正因為他徹底清醒、拒絕求饒，他此刻「比自己的命運更堅強，比那塊巨石更堅硬」。像失明的伊底帕斯說出「一切都好」，命運從神罰變成了他自己擁有的事，幸福與荒謬在此一同誕生。',
  },
];

export function Lab5SisyphusSlope({ onAllMissionsComplete }: LabComponentProps) {
  const [crimeVerdicts, setCrimeVerdicts] = useState<Record<string, boolean>>({});
  const [winGuess, setWinGuess] = useState<string | null>(null);
  const [rockGuess, setRockGuess] = useState<string | null>(null);
  const [predictionsLocked, setPredictionsLocked] = useState(false);
  const [visited, setVisited] = useState<string[]>([]);
  const [activeStationId, setActiveStationId] = useState<string>('st-1');
  const [notified, setNotified] = useState(false);

  const crimesDone = Object.keys(crimeVerdicts).length === CRIME_CHARGES.length;
  const crimesCorrect = CRIME_CHARGES.filter((c) => crimeVerdicts[c.id] === c.isTrueCrime).length;
  const allVisited = visited.length === STATIONS.length;
  const completed = crimesDone && predictionsLocked && allVisited;

  useEffect(() => {
    if (completed && !notified) {
      setNotified(true);
      onAllMissionsComplete?.();
    }
  }, [completed, notified, onAllMissionsComplete]);

  const activeStation = STATIONS.find((s) => s.id === activeStationId) ?? STATIONS[0];

  const handleSelectStation = (id: string) => {
    setActiveStationId(id);
    if (predictionsLocked && !visited.includes(id)) {
      setVisited((prev) => [...prev, id]);
    }
  };

  const handleLockPredictions = () => {
    if (!winGuess || !rockGuess) return;
    setPredictionsLocked(true);
    setActiveStationId('st-5');
    setVisited(['st-5']);
  };

  const handleReset = () => {
    setCrimeVerdicts({});
    setWinGuess(null);
    setRockGuess(null);
    setPredictionsLocked(false);
    setVisited([]);
    setActiveStationId('st-1');
  };

  return (
    <div className="space-y-6">
      {/* Phase 1: Court of Olympus */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
              <Scale className="h-3.5 w-3.5" aria-hidden="true" />
              第一幕：神界審判庭・薛西弗斯到底犯了什麼罪？
            </span>
            <h2 className="font-serif-tc mt-1 text-lg font-bold text-[var(--ink-primary)]">
              在推石頭之前，請先辨認哪 3 條是卡繆記載的真實罪狀、哪 1 條是假謠言
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-mono-tech text-xs font-semibold text-[var(--ink-secondary)]">
              已判 {Object.keys(crimeVerdicts).length}/{CRIME_CHARGES.length} · 答對 {crimesCorrect}
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-2.5 py-1 text-xs text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              重置關卡
            </button>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {CRIME_CHARGES.map((charge) => {
            const verdict = crimeVerdicts[charge.id];
            const judged = verdict !== undefined;
            const correct = verdict === charge.isTrueCrime;

            return (
              <div
                key={charge.id}
                className="flex flex-col justify-between rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <div>
                  <h3 className="text-sm font-bold text-[var(--ink-primary)]">{charge.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">{charge.detail}</p>
                </div>

                {!judged ? (
                  <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCrimeVerdicts((prev) => ({ ...prev, [charge.id]: true }))}
                      className="flex-1 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-primary)]"
                    >
                      真實罪狀
                    </button>
                    <button
                      type="button"
                      onClick={() => setCrimeVerdicts((prev) => ({ ...prev, [charge.id]: false }))}
                      className="flex-1 rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-crimson)]"
                    >
                      假謠言
                    </button>
                  </div>
                ) : (
                  <div
                    className={`mt-3 rounded border-l-4 p-2.5 text-xs leading-relaxed ${
                      correct
                        ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]'
                        : 'border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <span className="inline-flex items-center gap-1 font-bold">
                      {correct ? (
                        <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent-sage)]" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5 text-[var(--accent-crimson)]" />
                      )}
                      {correct ? '判斷準確：' : '神話反轉：'}
                    </span>
                    {charge.reveal}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Phase 2: Interactive Mountain Slope */}
      <section className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
              <Mountain className="h-3.5 w-3.5" aria-hidden="true" />
              第二幕：山坡上的五個瞬間（先預測，再逐站勘查）
            </span>
            <h2 className="font-serif-tc mt-1 text-lg font-bold text-[var(--ink-primary)]">
              卡繆說薛西弗斯有一刻「贏過巨石」，也有一刻「被石頭打敗」：都在哪一站？
            </h2>
          </div>
          {predictionsLocked && (
            <span className="font-mono-tech text-xs font-semibold text-[var(--ink-secondary)]">
              已勘查站點 {visited.length}/{STATIONS.length}
            </span>
          )}
        </div>

        {/* Interactive SVG Mountain */}
        <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3">
          <svg
            viewBox="0 0 600 265"
            className="h-auto w-full select-none"
            role="img"
            aria-label="薛西弗斯推石上山與空手下山的五站互動山坡圖"
          >
            {/* Mountain silhouette */}
            <polygon
              points="20,248 290,52 580,248"
              fill="var(--bg-subtle)"
              stroke="var(--border-strong)"
              strokeWidth="2"
            />
            {/* Upward arrow path */}
            <path
              d="M 78 222 L 182 152 L 290 72"
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="3"
              strokeDasharray="6 4"
            />
            {/* Downward path */}
            <path
              d="M 290 72 L 410 146 L 515 222"
              fill="none"
              stroke="var(--accent-brass)"
              strokeWidth="3"
            />
            {/* Direction labels */}
            <text x="112" y="135" fontSize="11" fill="var(--ink-muted)" fontWeight="600">
              費力推石上山 ↗
            </text>
            <text x="415" y="112" fontSize="11" fill="var(--accent-brass)" fontWeight="600">
              ↘ 巨石滾落・空手走下
            </text>

            {/* Clickable Stations */}
            {STATIONS.map((st) => {
              const isSelected = predictionsLocked && activeStationId === st.id;
              const isVisited = visited.includes(st.id);
              const isWinPick = winGuess === st.id;
              const isRockPick = rockGuess === st.id;
              const circleFill = isSelected
                ? 'var(--accent-primary)'
                : isVisited
                  ? 'var(--accent-sage)'
                  : 'var(--bg-surface)';
              const textFill = isSelected || isVisited ? '#ffffff' : 'var(--ink-primary)';

              return (
                <g
                  key={st.id}
                  onClick={() => handleSelectStation(st.id)}
                  className={predictionsLocked ? 'cursor-pointer' : 'cursor-default'}
                >
                  <circle
                    cx={st.x}
                    cy={st.y}
                    r={isSelected ? 19 : 16}
                    fill={circleFill}
                    stroke={isWinPick || isRockPick ? 'var(--accent-brass)' : 'var(--accent-primary)'}
                    strokeWidth={isSelected ? 3 : 2}
                  />
                  <text
                    x={st.x}
                    y={st.y + 4}
                    textAnchor="middle"
                    fontSize="12"
                    fontWeight="700"
                    fill={textFill}
                  >
                    {st.step}
                  </text>
                  <text
                    x={st.x}
                    y={st.y + 32}
                    textAnchor="middle"
                    fontSize="11"
                    fontWeight="700"
                    fill="var(--ink-primary)"
                  >
                    {st.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Step 2A: Prediction before reveal */}
        {!predictionsLocked ? (
          <div className="mt-4 space-y-4 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
            <div>
              <p className="text-xs font-bold text-[var(--ink-primary)] sm:text-sm">
                預測 1：你認為哪一站是「薛西弗斯贏過巨石的勝利時刻」？
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {STATIONS.map((st) => (
                  <button
                    key={`win-${st.id}`}
                    type="button"
                    onClick={() => setWinGuess(st.id)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                      winGuess === st.id
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                        : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-primary)]'
                    }`}
                  >
                    {st.step}. {st.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-[var(--ink-primary)] sm:text-sm">
                預測 2：你認為哪一站是卡繆口中「石頭反過來打敗他的瞬間」？
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {STATIONS.map((st) => (
                  <button
                    key={`rock-${st.id}`}
                    type="button"
                    onClick={() => setRockGuess(st.id)}
                    className={`rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                      rockGuess === st.id
                        ? 'border-[var(--accent-crimson)] bg-[var(--accent-crimson)] text-white'
                        : 'border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-crimson)]'
                    }`}
                  >
                    {st.step}. {st.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled={!winGuess || !rockGuess}
              onClick={handleLockPredictions}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-45 sm:text-sm"
            >
              <Flame className="h-4 w-4" aria-hidden="true" />
              鎖定預測，揭曉山坡勝負點
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {/* Prediction verdict banner */}
            <div className="rounded-md border-l-4 border-[var(--accent-brass)] bg-[var(--accent-brass-soft)] p-4 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-sm">
              <p className="font-bold">
                預測揭曉：薛西弗斯的勝利在「5. 空手走下山」（你猜了「{STATIONS.find((s) => s.id === winGuess)?.label}」）；石頭的勝利在「4. 凝望滾落與懷鄉」（你猜了「{STATIONS.find((s) => s.id === rockGuess)?.label}」）。
              </p>
              <p className="mt-1 text-[var(--ink-secondary)]">
                現在請點選上方山坡圖或下方站點按鈕，把 5 個瞬間全數勘查完畢，體會勝負為什麼會完全顛倒。
              </p>
            </div>

            {/* Station selector pills */}
            <div className="flex flex-wrap gap-2">
              {STATIONS.map((st) => {
                const isDone = visited.includes(st.id);
                const isActive = activeStationId === st.id;
                return (
                  <button
                    key={`tab-${st.id}`}
                    type="button"
                    onClick={() => handleSelectStation(st.id)}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white'
                        : isDone
                          ? 'border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] text-[var(--ink-primary)]'
                          : 'border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--ink-secondary)] hover:border-[var(--accent-primary)]'
                    }`}
                  >
                    {isDone && <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />}
                    {st.step}. {st.label}
                  </button>
                );
              })}
            </div>

            {/* Active station detail card */}
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded bg-[var(--accent-primary-soft)] px-2 py-0.5 font-mono-tech text-xs font-bold text-[var(--accent-primary)]">
                  瞬間 {activeStation.step} / 5
                </span>
                <h3 className="font-serif-tc text-base font-bold text-[var(--ink-primary)]">
                  {activeStation.label} · {activeStation.shortTag}
                </h3>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-primary)]">{activeStation.scene}</p>
              <p className="mt-2.5 rounded border-l-2 border-[var(--accent-primary)] bg-[var(--bg-subtle)] p-3 text-xs leading-relaxed text-[var(--ink-secondary)] sm:text-sm">
                <strong className="text-[var(--ink-primary)]">卡繆視角：</strong>
                {activeStation.camusNote}
              </p>
            </div>
          </div>
        )}
      </section>

      {completed && (
        <div className="flex items-start gap-2.5 rounded-lg border border-[var(--accent-sage)] bg-[var(--accent-sage-soft)] p-4 text-sm text-[var(--ink-primary)]">
          <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-sage)]" aria-hidden="true" />
          <div>
            <p className="font-bold text-[var(--accent-sage)]">
              前傳罪狀與山坡五個瞬間全數勘查完畢！本關已自動記錄完成
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
              當薛西弗斯空手走下山、拒絕把命運交回神明手裡，邁向山頂的掙扎本身就足以填滿一顆人的心。所以卡繆寫下全書最著名的一句結論：我們必須想像薛西弗斯是幸福的。
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
