import { DilemmaItem } from '../../types/curriculum';
import { BookProfileResult } from '../../types/book';

export const SISYPHUS_DILEMMAS: DilemmaItem[] = [
  {
    id: 'ms-dilemma-1',
    dayId: 'ms-unit1',
    prompt: '某個加班到深夜的週四，你盯著螢幕突然覺得這套「週一到週六」的循環毫無意義。你下一秒怎麼辦？',
    context: '單元 1・日常舞台崩塌',
    options: [
      {
        id: 'stay-awake',
        label: '停下來盯緊這道裂縫，承認自己根本說不出「終極理由」',
        desc: '不急著拿升遷目標或現成勵志語錄把疑問壓下去，先讓這股陌生感留在桌面上。',
        scores: { lucidity: -2, presence: -1 },
        reaction: '你選擇守在裂縫旁。卡繆說「為什麼」就是意識真正甦醒的第一秒，痛苦卻誠實。',
      },
      {
        id: 'patch-routine',
        label: '趕緊排一趟連假旅行、列一張五年存款目標，讓日子重新運轉起來',
        desc: '先讓自己有事情期待，總比陷在無解的哲學焦慮裡內耗來得實際。',
        scores: { lucidity: 2, presence: 1 },
        reaction: '這是多數人維持日常運轉的本能。卡繆提醒你留意：這套新目標到底是真的熱愛，還是拿來麻醉自己的新舞台？',
      },
    ],
  },
  {
    id: 'ms-dilemma-2',
    dayId: 'ms-unit2',
    prompt: '面對宇宙冷漠無解的現實，一位智者遞給你一套「只要相信就會平安、一切苦難終有補償」的完整信仰。你收不收？',
    context: '單元 2・哲學自殺與懸崖對峙',
    options: [
      {
        id: 'refuse-leap',
        label: '婉拒退回。我寧願留在沒有保證的懸崖上，也不靠跳躍換安心',
        desc: '我只想相信我親眼確認的事，哪怕這代表永遠沒有終極救贖。',
        scores: { lucidity: -2, solidarity: -1 },
        reaction: '你跟卡繆站在懸崖同一側：拒絕齊克果式的跳躍，也拒絕胡塞爾式的永恆本質，死守清醒的有限理性。',
      },
      {
        id: 'accept-comfort',
        label: '接受這份意義框架。既然理性本來就走不通，不如勇敢往前一跳',
        desc: '人需要大於自己的方向感，否則在漫長挫折裡很難撐下去。',
        scores: { lucidity: 2, presence: 1 },
        reaction: '你走出了和齊克果、謝斯托夫相似的一步。卡繆承認這很人性，但會微笑提醒你：荒謬在跳出去那秒就被你親手關掉了。',
      },
    ],
  },
  {
    id: 'ms-dilemma-3',
    dayId: 'ms-unit3',
    prompt: '兩份人生任選：A 穩紮穩打規劃三十年，盼望晚年功成名就；B 放棄「以後一定更好」的許諾，把力氣全壓在眼前這幾年活到透徹。你選哪邊？',
    context: '單元 3・經驗的量與彩繪屏風',
    options: [
      {
        id: 'exhaust-now',
        label: '選 B：撤掉「以後就會幸福」的彩繪屏風，把眼前的每一段體驗活到滿',
        desc: '與其把生活當成通往遠方獎盃的候車室，不如把這趟路本身活成主菜。',
        scores: { presence: -2, aesthetic: -1 },
        reaction: '你接上了唐璜與演員的節奏：不再拿未知的明天勒索今天，讓清醒在場的密度成為唯一標準。',
      },
      {
        id: 'invest-future',
        label: '選 A：先累積籌碼與長期成果，有清楚的長遠藍圖我才能安心前進',
        desc: '沒有累積與延遲滿足，很多值得做的長線大事根本無法成形。',
        scores: { presence: 2, lucidity: 1 },
        reaction: '長遠規劃確實能築起宏大工程；卡繆只在旁邊放一個鬧鐘：別讓「以後」偷偷吞掉你真正活著的「現在」。',
      },
    ],
  },
  {
    id: 'ms-dilemma-4',
    dayId: 'ms-unit4',
    prompt: '假設你花十年完成一部嘔心瀝血的作品，卻提前得知一百年後所有硬碟與紙本都會徹底毀滅，沒人會記得你的名字。你還會寫嗎？',
    context: '單元 4・在黏土上雕刻',
    options: [
      {
        id: 'carve-clay',
        label: '照寫不誤。創作是為了鍛鍊此刻的清醒與觀看，不是為了買張不朽門票',
        desc: '就算最後化為塵土，動手雕刻的那十年本身就已經把這趟人生撐滿。',
        scores: { lucidity: -1, presence: -2, aesthetic: -1 },
        reaction: '這就是卡繆口中最艱難的苦行「在黏土上雕刻」：為無所有而工作，反而讓你從名利焦慮裡獲得最大自由。',
      },
      {
        id: 'need-legacy',
        label: '大概會改做更有即時效用或能長久留存的事，不想白費十年力氣',
        desc: '如果作品注定歸零，我寧願把時間投進能確實改變他人生活或留下印記的行動。',
        scores: { presence: 2, solidarity: 1 },
        reaction: '非常務實的考量。卡繆提醒你留意的是：即使追求留存，也別把「流芳百世」當成壓垮當下熱情的唯一藉口。',
      },
    ],
  },
  {
    id: 'ms-dilemma-5',
    dayId: 'ms-unit5',
    prompt: '你手上有個永遠做不完、改了又重來的專案或人生功課。哪種心態最能撐你走過明天？',
    context: '單元 5・薛西弗斯走下山的那一刻',
    options: [
      {
        id: 'own-the-rock',
        label: '不再祈禱石頭哪天停在山頂，乾脆認領這塊石頭，把專注與節奏握回自己手裡',
        desc: '承認它沒有童話結局，反而省下怨天尤人的力氣，在每次下山停頓裡穩住自己。',
        scores: { lucidity: -2, solidarity: -1 },
        reaction: '你在山坡上跟薛西弗斯與伊底帕斯握手了：把命運從天意收回人間，掙扎本身就足以填滿人心。',
      },
      {
        id: 'hope-for-end',
        label: '相信只要撐過這段低潮，總有一天會徹底解脫、迎來不再需要推石頭的新階段',
        desc: '心裡留著一盞「終究會結束」的燈，才有辦法說服自己明天繼續起床扛起重量。',
        scores: { lucidity: 2, presence: 1 },
        reaction: '保留希望很符合人類直覺。卡繆會溫和提醒：當石頭再次滾落時，最容易讓人心碎崩潰的，往往正是那份「以為快結束了」的期待。',
      },
    ],
  },
  {
    id: 'ms-dilemma-6',
    dayId: 'ms-unit6',
    prompt: '外頭世界戰火頻傳、社會充滿不公，而你正好有空去海邊曬一個下午的太陽。看著眼前的碧海藍天，你的內心傾向哪一邊？',
    context: '單元 6・提帕薩的雙繩張力',
    options: [
      {
        id: 'hold-sunlight',
        label: '先用力吸進這口海風與陽光，絕不因為世界很糟就對快樂感到內疚',
        desc: '如果連美與感官快樂都放棄了，人活著跟反抗不公究竟還剩下什麼意義？',
        scores: { aesthetic: -2, solidarity: -1 },
        reaction: '你緊抓著白線「不可戰勝之夏」。記得像卡繆在提帕薩做的那樣：帶著這份暖意回到人間，別讓海灘變成忘記苦難的象牙塔。',
      },
      {
        id: 'stay-with-suffering',
        label: '把更多心思留給承受苦難的人，美可以等一等，此刻更需要清醒發聲與行動',
        desc: '看見鐵絲網還圍在身邊，我無法安心躲在純粹風景裡假裝天下太平。',
        scores: { aesthetic: 2, solidarity: 2 },
        reaction: '你緊拉著黑線「與承受歷史的人同行」。記得卡繆在《海倫的流放》留下的警鐘：追求正義時務必守住希臘尺度，別讓憤怒吞掉愛與界限。',
      },
    ],
  },
];

function scoreToPercent(raw: number, maxAbs: number): number {
  const clamped = Math.max(-maxAbs, Math.min(maxAbs, raw));
  return Math.round(((clamped + maxAbs) / (2 * maxAbs)) * 100);
}

export function computeCamusProfile(choices: Record<string, string>): BookProfileResult {
  const raw: Record<string, number> = {
    lucidity: 0,
    presence: 0,
    solidarity: 0,
    aesthetic: 0,
  };

  let answeredCount = 0;

  for (const d of SISYPHUS_DILEMMAS) {
    const pickedId = choices[d.id];
    if (!pickedId) continue;
    const opt = d.options.find((o) => o.id === pickedId);
    if (!opt) continue;
    answeredCount += 1;
    for (const [axis, delta] of Object.entries(opt.scores)) {
      if (axis in raw) {
        raw[axis] += delta;
      }
    }
  }

  const lucidityPct = scoreToPercent(raw.lucidity, 7);
  const presencePct = scoreToPercent(raw.presence, 6);
  const solidarityPct = scoreToPercent(raw.solidarity, 4);
  const aestheticPct = scoreToPercent(raw.aesthetic, 4);

  let archetypeTitle = '尚未定錨的荒漠行者';
  let archetypeSummary =
    '請在各單元的「哲學兩難」表態（點選你的真實直覺），這裡會即時繪出你在卡繆四條存在光譜上的座標。';
  let bookTwin = '剛抵達阿爾及爾港口的旅人';

  if (answeredCount > 0) {
    if (lucidityPct <= 42 && presencePct <= 45) {
      archetypeTitle = '空手下山的清醒反抗者';
      archetypeSummary =
        '你拒絕拿來世保證或宏大口號麻醉自己，寧願直視無解的裂縫，把力氣全壓在當下清醒的體驗裡。對你而言，認領命運本身就足夠充實。';
      bookTwin = '空手走下山坡的薛西弗斯';
    } else if (lucidityPct <= 48 && aestheticPct >= 55) {
      archetypeTitle = '守住尺度的時代見證者';
      archetypeSummary =
        '你既不相信虛假安慰，也無法退進象牙塔對苦難視而不見。你最像晚年走過提帕薩的卡繆，在反抗不公的同時依然提醒自己絕不越過人道界限。';
      bookTwin = '重返提帕薩廢墟的卡繆（1952）';
    } else if (lucidityPct <= 48 && aestheticPct < 55) {
      archetypeTitle = '沒有屏風的烈日生活家';
      archetypeSummary =
        '你極度珍視眼前血肉與感官的真實重量，像阿爾及爾海邊的青年或舞台上的演員，拒絕把生命延期到未知的明天，用盡全力活在當下每一回。';
      bookTwin = '阿爾及爾海灘青年 / 舞台上的演員';
    } else if (lucidityPct > 55 && solidarityPct >= 55) {
      archetypeTitle = '尋找出口的苦難同行者';
      archetypeSummary =
        '你對現實的荒唐同樣敏銳，但內心仍盼望長遠努力與人際連帶能替世界築出一點方向感，就像杜斯妥也夫斯基筆下在深淵與信念之間掙扎的人物。';
      bookTwin = '《卡拉馬助夫兄弟們》的阿廖沙';
    } else {
      archetypeTitle = '懸崖邊的雙繩平衡者';
      archetypeSummary =
        '你在清醒直面與長遠建構之間來回校準，既不盲目跳進教條安慰，也不急著切斷對未來的規劃。你正走在卡繆稱作「肯認與拒絕並存」的中道鋼索上。';
      bookTwin = '拒絕被體制收編的《城堡》阿瑪莉亞';
    }
  }

  return {
    answeredCount,
    totalCount: SISYPHUS_DILEMMAS.length,
    archetypeTitle,
    archetypeSummary,
    bookTwin,
    axes: [
      {
        key: 'lucidity',
        leftLabel: '清醒直面無解',
        rightLabel: '尋求意義框架',
        percent: lucidityPct,
      },
      {
        key: 'presence',
        leftLabel: '耗盡當下感官',
        rightLabel: '押注長遠目標',
        percent: presencePct,
      },
      {
        key: 'solidarity',
        leftLabel: '孤獨個人反抗',
        rightLabel: '投入時代同行',
        percent: solidarityPct,
      },
      {
        key: 'aesthetic',
        leftLabel: '白線：陽光與美',
        rightLabel: '黑線：苦難正義',
        percent: aestheticPct,
      },
    ],
  };
}
