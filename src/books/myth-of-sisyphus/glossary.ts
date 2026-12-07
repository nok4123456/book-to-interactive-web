import { GlossaryItem } from '../../types/curriculum';
import { InlineTermEntry } from '../../lib/textHelpers';

export const SISYPHUS_GLOSSARY: GlossaryItem[] = [
  // Unit 0 & Unit 1
  {
    id: 'ms-g-01',
    termEn: 'The Absurd (Starting Point)',
    termZh: '荒謬（作為起點）',
    dayId: 'ms-unit0',
    category: '核心定義',
    definition:
      '卡繆在 1955 年序言裡特別強調的立場：荒謬被當成現代人從廢墟出發、用來檢驗一切信念的起點，絕非預先宣布的悲觀結論。',
  },
  {
    id: 'ms-g-02',
    termEn: 'The Worm in the Heart',
    termZh: '人心裡的蛀蟲',
    dayId: 'ms-unit1',
    category: '核心定義',
    definition:
      '卡繆形容自殺念頭在人意識到它之前就已在心底暗暗滋長；真正致命的危機常在表面平靜的日常裡默默累積。',
  },
  {
    id: 'ms-g-03',
    termEn: 'Collapse of the Stage Sets',
    termZh: '日常舞台崩塌',
    dayId: 'ms-unit1',
    category: '荒謬覺醒',
    definition:
      '「起床、搭車、辦公、吃飯、睡覺、週一到週六」這套自動駕駛突然在某天斷線，冒出一句「為什麼」，讓意識重新醒過來。',
  },
  {
    id: 'ms-g-04',
    termEn: 'The Inhuman in Man',
    termZh: '玻璃電話亭裡的非人面',
    dayId: 'ms-unit1',
    category: '荒謬覺醒',
    definition:
      '隔著隔音玻璃看人打電話卻聽不見聲音，或突然在鏡子裡認不出自己，當熟悉目的被抽離後浮現出的冷冽陌生感。',
  },
  {
    id: 'ms-g-05',
    termEn: 'Nostalgia for Unity',
    termZh: '對統一的鄉愁',
    dayId: 'ms-unit1',
    category: '理性撞牆',
    definition:
      '人類心智天生渴望把混亂世界收束成單一、清楚、能說得通的原理；這股渴望一旦撞上沉默宇宙，就會迸出荒謬感。',
  },
  {
    id: 'ms-g-06',
    termEn: 'Science Returns to Poetry',
    termZh: '科學退回詩歌',
    dayId: 'ms-unit1',
    category: '理性撞牆',
    definition:
      '科學能精準測量與列舉現象，卻一旦想解釋原子深處的終極本質，最後仍得借用「電子繞著原子核轉」這類詩歌般的比喻。',
  },
  {
    id: 'ms-g-07',
    termEn: 'Humiliated Reason',
    termZh: '受辱的理性',
    dayId: 'ms-unit1',
    category: '理性撞牆',
    definition:
      '海德格、雅斯培、謝斯托夫、齊克果與胡塞爾這批二十世紀思想家的共同發現：理性走到邊界時會親口承認自己抓不住整個世界。',
  },

  // Unit 2
  {
    id: 'ms-g-08',
    termEn: 'Triadic Structure of the Absurd',
    termZh: '荒謬的三元關係',
    dayId: 'ms-unit2',
    category: '核心定義',
    definition:
      '荒謬不住在人心裡，也不住在世界裡，而是誕生在「渴望明晰的人心」、「沉默的世界」與「兩者不退讓的對峙」三方之間，就像拿短劍衝向機槍。',
  },
  {
    id: 'ms-g-09',
    termEn: 'Philosophical Suicide',
    termZh: '哲學自殺',
    dayId: 'ms-unit2',
    category: '逃避陷阱',
    definition:
      '思想家明明看見了荒謬懸崖，卻在最後一刻靠信仰跳躍或永恆抽象本質把裂縫強行縫起來，等於親手毀掉原本誠實的起點。',
  },
  {
    id: 'ms-g-10',
    termEn: 'The Religious Leap',
    termZh: '宗教派跳躍',
    dayId: 'ms-unit2',
    category: '逃避陷阱',
    definition:
      '雅斯培、謝斯托夫與齊克果走的路：既然理性完全撞牆，乾脆把「不可理解的非理性本身」封為上帝，把絕望直接翻面當成希望。',
  },
  {
    id: 'ms-g-11',
    termEn: 'An Army of Generals',
    termZh: '全是將軍的軍隊',
    dayId: 'ms-unit2',
    category: '逃避陷阱',
    definition:
      '卡繆對胡塞爾現象學的辛辣比喻：雖然拒絕單一上帝，卻替每個經驗配上永恆不變的抽象本質，等於從後門請回一整支理性神明軍隊。',
  },
  {
    id: 'ms-g-12',
    termEn: 'Revolt (Absurd Consequence I)',
    termZh: '反抗（荒謬後果一）',
    dayId: 'ms-unit2',
    category: '三條出路',
    definition:
      '既不跳進希望也不以自殺認輸，死死盯著沒有解答的處境，讓清醒與世界之間的對峙張力持續燃燒。',
  },
  {
    id: 'ms-g-13',
    termEn: 'Absurd Freedom (Consequence II)',
    termZh: '當下自由（荒謬後果二）',
    dayId: 'ms-unit2',
    category: '三條出路',
    definition:
      '放下對「明天會報答我」與永恆目標的執念後獲得的鬆綁：就像臨刑前的死刑犯，不再被長期劇本綁架，徹底擁有眼前這一小時。',
  },
  {
    id: 'ms-g-14',
    termEn: 'Quantity of Experience (Consequence III)',
    termZh: '經驗的量（荒謬後果三）',
    dayId: 'ms-unit2',
    category: '三條出路',
    definition:
      '計算標準在於保持徹底清醒、全神貫注活過眼前每段經歷的密度與總量，與哪種生活「比較高尚」無關。',
  },

  // Unit 3
  {
    id: 'ms-g-15',
    termEn: 'Everything Is Permitted',
    termZh: '一切皆允許',
    dayId: 'ms-unit3',
    category: '生活風格',
    definition:
      '引自杜斯妥也夫斯基的命題。對卡繆來說這絕非犯罪通行證，而是冷酷的提醒：沒有天上裁判替你背書，每個選擇都只剩你自己扛下等價後果。',
  },
  {
    id: 'ms-g-16',
    termEn: 'Painted Screens',
    termZh: '彩繪屏風',
    dayId: 'ms-unit3',
    category: '生活風格',
    definition:
      '義大利博物館裡的古老刑具故事：神父拿畫著溫柔風景的屏風遮住死刑犯眼前的斷頭台。卡繆用它比喻所有遮蔽死亡與荒謬的幻想安慰。',
  },
  {
    id: 'ms-g-17',
    termEn: 'Don Juanism',
    termZh: '唐璜主義',
    dayId: 'ms-unit3',
    category: '荒謬人物',
    definition:
      '拒絕把愛押在「永遠不變的唯一」神話上，清醒熱愛每一張獨特臉孔；不為過去後悔，晚年住進山頂修道院也只看平原不求神赦。',
  },
  {
    id: 'ms-g-18',
    termEn: 'The Actor & Excommunication',
    termZh: '演員與教會絕罰',
    dayId: 'ms-unit3',
    category: '荒謬人物',
    definition:
      '演員在三小時舞台上耗盡一整段命運，用肉身倍增今生靈魂，落幕即消逝；十七世紀教會因此把他們逐出教門，卡繆反而稱讚教會看穿了本質衝突。',
  },
  {
    id: 'ms-g-19',
    termEn: 'The Conqueror',
    termZh: '征服者',
    dayId: 'ms-unit3',
    category: '荒謬人物',
    definition:
      '在「歷史血肉」與「永恆神蹟」之間選擇前者的人。他明知歷史行動終將歸零，仍拒絕變成野心家或新教主，只為在當下捍衛人的尊嚴。',
  },

  // Unit 4
  {
    id: 'ms-g-20',
    termEn: 'Describe Rather Than Explain',
    termZh: '描述而非解釋',
    dayId: 'ms-unit4',
    category: '荒謬創作',
    definition:
      '荒謬小說的最高美學紀律：像鑽石切面一樣忠實呈現具體感官與人情處境，絕不在最後一章塞進總結真理或救贖公式。',
  },
  {
    id: 'ms-g-21',
    termEn: 'Pedagogical Suicide (Kirilov)',
    termZh: '基里洛夫的教育性自殺',
    dayId: 'ms-unit4',
    category: '荒謬創作',
    definition:
      '《附魔者》工程師基里洛夫深愛人間，卻為了替世人示範「不再害怕死亡、不再需要上帝」而舉槍自盡，被卡繆稱為悲劇性的邏輯英雄。',
  },
  {
    id: 'ms-g-22',
    termEn: 'Sculpting in Clay',
    termZh: '在黏土上雕刻',
    dayId: 'ms-unit4',
    category: '荒謬創作',
    definition:
      '「為無所有而工作」的創作苦行：明知作品總有一天會像未燒製的黏土一樣風化歸零，依然傾盡全力雕刻，連流芳百世的執念也能放下。',
  },
  {
    id: 'ms-g-23',
    termEn: 'Fishing in a Bathtub',
    termZh: '在浴缸裡釣魚',
    dayId: 'ms-unit4',
    category: '卡夫卡附錄',
    definition:
      '卡繆形容卡夫卡《審判》的經典比喻：明知浴缸裡不可能有魚，卻每天一本正經甩竿，精準診斷出沒有出口的荒謬日常。',
  },
  {
    id: 'ms-g-24',
    termEn: 'Kafka’s "Probably"',
    termZh: '卡夫卡的「也許」',
    dayId: 'ms-unit4',
    category: '卡夫卡附錄',
    definition:
      '卡繆指出《城堡》悄悄離開了《審判》的冷冽診斷：主角開始把冷酷官僚的無常當成恩典考驗，靠一句「也許終究會被接納」讓希望溜回場中。',
  },

  // Unit 5
  {
    id: 'ms-g-25',
    termEn: 'Sisyphus’s Three Crimes',
    termZh: '薛西弗斯前傳三罪',
    dayId: 'ms-unit5',
    category: '神話本篇',
    definition:
      '洩漏宙斯行蹤換柯林斯清泉、用鐵鍊綁住死神、騙冥王重回陽間看海賴著不走；每一條罪都源於他對大地的狂熱熱愛與對死亡的憎恨。',
  },
  {
    id: 'ms-g-26',
    termEn: 'The Hour of Consciousness (The Descent)',
    termZh: '空手走下山的清醒時刻',
    dayId: 'ms-unit5',
    category: '神話本篇',
    definition:
      '巨石滾落後、薛西弗斯空手步回山腳的喘息空檔。正是這份徹底看穿命運的意識，讓他比命運更堅強、比巨石更堅硬。',
  },
  {
    id: 'ms-g-27',
    termEn: 'The Rock’s Victory',
    termZh: '石頭的勝利',
    dayId: 'ms-unit5',
    category: '神話本篇',
    definition:
      '走下山時如果太強烈地懷念陽間樂土、心底湧起逃脫與求幸福的渴望，憂鬱就會瞬間壓垮人；卡繆稱這種被悲傷淹沒的時刻是石頭贏了。',
  },
  {
    id: 'ms-g-28',
    termEn: 'Oedipus: "All Is Well"',
    termZh: '伊底帕斯的「一切都好」',
    dayId: 'ms-unit5',
    category: '神話本篇',
    definition:
      '失明流亡的悲劇國王宣告一切都好，把干預人間的眾神徹底趕出世界，宣示從今以後命運純粹是人類自己承擔的事。',
  },

  // Unit 6
  {
    id: 'ms-g-29',
    termEn: 'Pandora’s Hope',
    termZh: '潘朵拉盒底的希望',
    dayId: 'ms-unit6',
    category: '五篇散文',
    definition:
      '〈阿爾及爾的夏天〉引用的希臘洞見：盒子最底層留著的希望其實是最陰險的禍害，因為期待未來補償會讓人錯過眼前的陽光與生命。',
  },
  {
    id: 'ms-g-30',
    termEn: 'The Minotaur of Boredom',
    termZh: '名為無聊的米諾陶',
    dayId: 'ms-unit6',
    category: '五篇散文',
    definition:
      '〈在奧蘭駐足〉的核心意象：這座背對大海的乾旱城市沒有浪漫偽裝，人唯有先對無聊說「是」，才能把日常平庸磨成石頭般的清醒。',
  },
  {
    id: 'ms-g-31',
    termEn: 'Greek Measure (Nemesis)',
    termZh: '希臘尺度（界限女神）',
    dayId: 'ms-unit6',
    category: '五篇散文',
    definition:
      '〈海倫的流放〉對照現代歐洲歷史狂熱提出的界限原則：承認萬物皆有界限，就算為了正義也不得越過人道紅線、製造特權劊子手。',
  },
  {
    id: 'ms-g-32',
    termEn: 'An Invincible Summer',
    termZh: '隆冬裡的不可戰勝之夏',
    dayId: 'ms-unit6',
    category: '五篇散文',
    definition:
      '〈重返提帕薩〉名句：即使世界布滿戰爭與鐵絲網，人仍要同時拉緊「美與陽光」及「苦難與正義」兩股繩索，絕不背叛任何一方。',
  },
];

/** Curated high-frequency Camus terms for inline popovers in RichTermText */
export const SISYPHUS_INLINE_TERMS: InlineTermEntry[] = [
  { keyword: '哲學自殺', en: 'Philosophical Suicide', plainDef: '走到荒謬懸崖邊卻靠信仰跳躍或永恆抽象本質把裂縫縫起來，親手毀掉原本誠實的提問起點。' },
  { keyword: '彩繪屏風', en: 'Painted Screens', plainDef: '神父用來遮住死刑犯眼前斷頭台的畫布；比喻一切替人遮蔽死亡與荒謬的幻想安慰。' },
  { keyword: '經驗的量', en: 'Quantity of Experience', plainDef: '不比誰活得長或活得高尚，而是比誰用徹底的清醒與在場填滿眼前的每一刻。' },
  { keyword: '對統一的鄉愁', en: 'Nostalgia for Unity', plainDef: '人類心智天生想把整個宇宙收進單一清楚解答的深層渴望。' },
  { keyword: '在黏土上雕刻', en: 'Sculpting in Clay', plainDef: '明知作品終將被時間抹去、毫無不朽回報，依然全力投入創作的極致苦行與自由。' },
  { keyword: '教育性自殺', en: 'Pedagogical Suicide', plainDef: '《附魔者》基里洛夫為了向世人示範「戰勝怕死與不靠上帝」而執意舉行的邏輯自殺。' },
  { keyword: '石頭的勝利', en: 'The Rock’s Victory', plainDef: '薛西弗斯下山時若因太懷念陽間與渴望逃脫而陷入憂鬱，卡繆稱那是石頭暫時壓倒了人。' },
  { keyword: '希臘尺度', en: 'Greek Measure / Nemesis', plainDef: '古希臘尊重界限的智慧：連追求正義都不能越過殘害人命的紅線，用來反制極權歷史狂熱。' },
  { keyword: '不可戰勝之夏', en: 'Invincible Summer', plainDef: '〈重返提帕薩〉名句：在戰爭與寒冬深處，內心仍守住陽光與美感，並帶著這股力量回到人間反抗不公。' },
  { keyword: '受辱的理性', en: 'Humiliated Reason', plainDef: '海德格、雅斯培、齊克果等人揭露的現代困境：理性走到邊界時不得不承認自己無力掌握宇宙全貌。' },
  { keyword: '浴缸釣魚', en: 'Fishing in a Bathtub', plainDef: '卡繆比喻卡夫卡《審判》的畫面：明知浴缸裡沒魚卻認真甩竿，忠實診斷沒有出口的荒謬處境。' },
  { keyword: '一切皆允許', en: 'Everything Is Permitted', plainDef: '沒有上帝不代表作惡沒關係，而是行為不再有天上裁判，所有等價後果都得由你自己一肩扛起。' },
  { keyword: '日常舞台崩塌', en: 'Collapse of the Stage Sets', plainDef: '週一到週六的機械節奏某天突然斷線、冒出一句「為什麼」，讓意識重新醒過來的瞬間。' },
  { keyword: '全是將軍的軍隊', en: 'Army of Generals', plainDef: '卡繆諷刺胡塞爾現象學替每個現象都配上永恆抽象本質，等於從後門請回一整排理性神明。' },
  { keyword: '空手走下山', en: 'The Descent', plainDef: '巨石滾落後薛西弗斯步回山腳的喘息空檔，這是他徹底清醒並贏過命運的關鍵時刻。' },
  { keyword: '潘朵拉盒子', en: 'Pandora’s Box', plainDef: '古希臘神話中裝滿災禍的盒子；卡繆提醒底層留著的「希望」其實會讓人不斷延後活在當下。' },
  { keyword: '米諾陶', en: 'The Minotaur', plainDef: '藏在迷宮裡的牛頭怪；卡繆在奧蘭散文裡拿來比喻吞噬日常靈魂的巨大無聊。' },
  { keyword: '海倫的流放', en: 'Helen’s Exile', plainDef: '卡繆 1948 年散文，指控現代歐洲為了崇拜歷史權力而把象徵美與界限的海倫逐出家門。' },
  { keyword: '製造歷史的人', en: 'Those Who Make History', plainDef: '掌握權力、拿宏大歷史目標替殘酷代價辯護的統治者；卡繆要求藝術家絕不為他們服務。' },
  { keyword: '承受歷史的人', en: 'Those Who Suffer History', plainDef: '被戰爭、意識形態與不公制度輾壓的普通血肉之人；卡繆認為藝術家真正該站立的位置。' },
  { keyword: '齊克果', en: 'Søren Kierkegaard', plainDef: '十九世紀丹麥哲學家；看清理性無力後選擇「信仰之躍」，被卡繆視為宗教派哲學自殺的代表。' },
  { keyword: '胡塞爾', en: 'Edmund Husserl', plainDef: '現象學創始人；起初只描述眼前現象，最後卻引入永恆本質，被卡繆歸為理性派哲學自殺。' },
  { keyword: '謝斯托夫', en: 'Lev Shestov', plainDef: '俄國存在思想家；猛烈抨擊理性與必然法則，最終把非理性直接等同於上帝的奇蹟。' },
  { keyword: '基里洛夫', en: 'Kirilov', plainDef: '杜斯妥也夫斯基《附魔者》裡的工程師，熱愛人間卻企圖以邏輯自殺證明人類徹底自由。' },
];
