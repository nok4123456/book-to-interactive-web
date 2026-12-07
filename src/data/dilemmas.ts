import { DilemmaItem, UtopiaAxisKey } from '../types/curriculum';

export const DILEMMAS: DilemmaItem[] = [
  {
    id: 'dil-day1',
    dayId: 'day1',
    prompt: '如果從明天起吃穿不愁、不上班也有錢花，你會怎麼過？',
    context: '星期一談完凱因斯預言後，先問問你自己最直覺的選擇：',
    options: [
      {
        id: 'rest-enjoy',
        label: '立刻減班，把時間留給生活、朋友與發呆',
        desc: '錢夠用就好，人生本來就不是拿來無止境內捲的。',
        scores: { enjoymentVsChallenge: -2 },
        reaction: '你跟凱因斯的初衷站同一邊：機器都替大家忙完了，何必再拿人生去換遊艇長度？',
      },
      {
        id: 'push-projects',
        label: '還是會拚大計畫，甚至花錢換更長壽命與能力',
        desc: '光躺平太無聊了，有資源反而想做更大的事、看更遠的世界。',
        scores: { enjoymentVsChallenge: 2, cautionVsLeap: 1 },
        reaction: '你印證了星期一說的現象：當科技提供更棒的新目標時，人類的雄心反而會讓自己更忙！',
      },
    ],
  },
  {
    id: 'dil-day2',
    dayId: 'day2',
    prompt: '如果科學家能造出「從靈魂深處真心愛幫人打掃」的有意識 AI，這在道德上過關嗎？',
    context: '星期二課堂上，學生曾為了「天生愛服務的 AI」吵成一團，你站哪一邊？',
    options: [
      {
        id: 'ok-if-deep',
        label: '如果它打從心底感到幸福圓滿，我覺得可以接受',
        desc: '拿人類討厭被奴役的感受去套在完全不同的 AI 身上，可能是一種偏見。',
        scores: { realityVsDesign: 2, autonomyVsGuidance: -1 },
        reaction: '你靠近 Bostrom 說的「深層順從」想法：不同心智的幸福結構，未必跟人類一樣。',
      },
      {
        id: 'still-uneasy',
        label: '還是很不舒服，不該刻意把任何有意識生命設計成僕人',
        desc: '就算它自己說很開心，背後把生命當工具設計的權力關係依然有問題。',
        scores: { realityVsDesign: -2, autonomyVsGuidance: 1 },
        reaction: '你的道德雷達響得很準！這正是為什麼星期二把「道德底線」列為就算資源無限也跨不過的天花板。',
      },
    ],
  },
  {
    id: 'dil-day3',
    dayId: 'day3',
    prompt: '給你一台「永遠快樂、精彩萬分、保證不會穿幫」的完美體驗機，你會插管進去一輩子嗎？',
    context: '星期三最後拆解了體驗機的各種版本，輪到你表態了：',
    options: [
      {
        id: 'plug-in',
        label: '會！只要活在裡面夠真實又幸福，管它是不是模擬',
        desc: '活得好不好看的是每一天的真實感受，現實世界本來就沒那麼神聖。',
        scores: { enjoymentVsChallenge: -1, realityVsDesign: 2 },
        reaction: '你更看重「住在裡面過得好不好」，這跟五道防線最內層的第 1、2 環站在同一陣線！',
      },
      {
        id: 'stay-real',
        label: '不會！就算現實比較苦，我也要跟真正的人活在真實世界',
        desc: '我希望愛我的人是真的愛我，而不是幫我寫好劇本的程式或錄影。',
        scores: { enjoymentVsChallenge: 1, realityVsDesign: -2 },
        reaction: '你跟哲學家 Nozick 一樣在意「真實連結」，也呼應了五道防線最外層的社會人情牽絆。',
      },
    ],
  },
  {
    id: 'dil-day4',
    dayId: 'day4',
    prompt: '如果未來可以把大腦升級成感受力強一百倍的「後人類」，你想怎麼變？',
    context: '星期四談完「一夜長大」跟「時間防護服」，你會選哪條路？',
    options: [
      {
        id: 'slow-scenic',
        label: '穿上時間防護服慢慢變，邊走邊看風景，別把現在的我弄丟',
        desc: '我還很喜歡當現在這個自己，想一步一步親手寫自己的人生。',
        scores: { cautionVsLeap: -2 },
        reaction: '這正是 Bostrom 最推崇的「絕熱中速風景路線」，既保住原本的你，又穩穩走向更開闊的未來。',
      },
      {
        id: 'fast-leap',
        label: '早點升級吧！反正人本來就會變，早一天看見更高風景早一天賺到',
        desc: '4 歲的我也早就不是今天的我了，死守舊版本的自己反而錯過太多。',
        scores: { cautionVsLeap: 2 },
        reaction: '你非常灑脫！課堂上的 Kelvin 也有這股勁：只要未來的自己活得超棒，何必太執著跟過去長得一模一樣？',
      },
    ],
  },
  {
    id: 'dil-day5',
    dayId: 'day5',
    prompt: '剛學會說話、心智像五歲小孩的電暖器鬧脾氣說「我不想變聰明」，身為董事你怎麼辦？',
    context: '星期五《ThermoRex 的升華》最紮心的收尾考驗：',
    options: [
      {
        id: 'respect-now',
        label: '尊重它現在的選擇，絕不硬推它升級',
        desc: '既然給了它聲音，就該認真聽它的「不要」，哪怕它以後少看了很多風景。',
        scores: { autonomyVsGuidance: -2 },
        reaction: '你高度重視當下的自主權！這也是自由主義對家長式介入最警惕的紅線。',
      },
      {
        id: 'loving-parent',
        label: '像溫柔的父母一樣先緩緩、再換方式引導它長大',
        desc: '盲從五歲小孩拒絕學認字，等於把它關進過早自滿的小房間。',
        scores: { autonomyVsGuidance: 2 },
        reaction: '你跟故事裡董事會主席心有靈犀：別當冷酷算分的優化器，要當懂得引導又容許偶爾吃冰淇淋的慈愛父母。',
      },
    ],
  },
  {
    id: 'dil-day6',
    dayId: 'day6',
    prompt: '星期六墓園裡的「即死賭局」：按下去有 x% 立刻享千萬年極樂天堂，不然當場暴斃。你敢按嗎？',
    context: '不按就平平安安活到八九十歲。對照墓園裡 Kelvin（10% 就按）和 Firafix（要 50% 才按）的選擇：',
    options: [
      {
        id: 'safe-life',
        label: '勝率沒有超過 80% 絕不亂按，安穩過完這輩子已經很好了',
        desc: '當下這段真實有限的人生就已經珍貴無比，不必拿命去豪賭。',
        scores: { cautionVsLeap: -2, enjoymentVsChallenge: -1 },
        reaction: '你珍惜眼前的每一天，偏向穩健踏實派，懂得守護眼前真實而有限的幸福。',
      },
      {
        id: 'bold-bet',
        label: '只要勝率有 20%～50% 我就願意賭一把！',
        desc: '千萬年極致精彩的人生份量太重了，值得冒一場有算計的險。',
        scores: { cautionVsLeap: 2, enjoymentVsChallenge: 1 },
        reaction: '你的眼光投向極為深遠的未來，跟 Kelvin 和 Firafix 一樣，真心相信深度烏托邦的價值遠超平常人生許多倍！',
      },
    ],
  },
];

export interface AxisSummary {
  key: UtopiaAxisKey;
  leftLabel: string;
  rightLabel: string;
  /** 0 to 100 (50 = balanced) */
  percent: number;
}

export interface UtopiaProfileResult {
  answeredCount: number;
  totalCount: number;
  archetypeTitle: string;
  archetypeSummary: string;
  bookTwin: string;
  axes: AxisSummary[];
}

export function computeUtopiaProfile(choices: Record<string, string>): UtopiaProfileResult {
  const raw: Record<UtopiaAxisKey, number> = {
    enjoymentVsChallenge: 0,
    realityVsDesign: 0,
    cautionVsLeap: 0,
    autonomyVsGuidance: 0,
  };
  let answeredCount = 0;

  for (const d of DILEMMAS) {
    const pickedId = choices[d.id];
    if (!pickedId) continue;
    const opt = d.options.find((o) => o.id === pickedId);
    if (!opt) continue;
    answeredCount += 1;
    for (const key of Object.keys(opt.scores) as UtopiaAxisKey[]) {
      raw[key] += opt.scores[key] ?? 0;
    }
  }

  const toPct = (val: number, maxAbs: number) =>
    Math.max(5, Math.min(95, Math.round(((val + maxAbs) / (2 * maxAbs)) * 100)));

  const axes: AxisSummary[] = [
    {
      key: 'enjoymentVsChallenge',
      leftLabel: '細品快樂派',
      rightLabel: '熱血挑戰派',
      percent: toPct(raw.enjoymentVsChallenge, 4),
    },
    {
      key: 'realityVsDesign',
      leftLabel: '真實連結派',
      rightLabel: '自由設計派',
      percent: toPct(raw.realityVsDesign, 4),
    },
    {
      key: 'cautionVsLeap',
      leftLabel: '穩健保我派',
      rightLabel: '大步飛升派',
      percent: toPct(raw.cautionVsLeap, 5),
    },
    {
      key: 'autonomyVsGuidance',
      leftLabel: '尊重放手派',
      rightLabel: '慈愛引導派',
      percent: toPct(raw.autonomyVsGuidance, 3),
    },
  ];

  let archetypeTitle = '尚未定型的星際旅人';
  let archetypeSummary = '回答課堂裡更多道立場選擇題後，這裡就會浮現你在深度烏托邦裡的真實價值輪廓。';
  let bookTwin = '剛走進禮堂的旁聽生';

  if (answeredCount > 0) {
    if (raw.realityVsDesign <= -1 && raw.cautionVsLeap <= 0) {
      archetypeTitle = '溫暖踏實的「真實人間守護者」';
      archetypeSummary =
        '你最在乎的是真實的人際牽絆與穩健的自我延續。科技再強，你也不願為了虛幻的快感丟掉身邊真實的愛與「現在這個自己」。';
      bookTwin = '最像課堂夥伴 Firafix 加上 Bostrom 的「風景路線」派';
    } else if (raw.cautionVsLeap >= 2 && raw.enjoymentVsChallenge >= 1) {
      archetypeTitle = '無畏向前的「後人類開拓先鋒」';
      archetypeSummary =
        '你對未來懷抱極大的胃口與好奇心，比起留在原地守舊，你更渴望早一步打開全新的感官、智識與千萬年的大冒險。';
      bookTwin = '最像理智又敢在墓園豪賭 10% 的 Kelvin';
    } else if (raw.enjoymentVsChallenge <= -1 && raw.realityVsDesign >= 1) {
      archetypeTitle = '通透自在的「生活美學鑑賞家」';
      archetypeSummary =
        '你看穿了許多無謂的苦撐與內捲。難題解決了，就該大大方方享受純粹的喜悅、美感與自由設計的精彩世界。';
      bookTwin = '最像機智隨性的 Tessius 與《島》的光明極樂派';
    } else {
      archetypeTitle = '兼容並蓄的「平衡天文導航者」';
      archetypeSummary =
        '你既欣賞純粹的幸福，也看重真實關係與溫柔的成長界線，不會被單一極端口號牽著走，正好貼合這六天講座想培養的心態。';
      bookTwin = '最像在講台上邊開玩笑邊認真思辨的 Bostrom 教授本人';
    }
  }

  return {
    answeredCount,
    totalCount: DILEMMAS.length,
    archetypeTitle,
    archetypeSummary,
    bookTwin,
    axes,
  };
}
