import { QuizQuestion } from '../types/curriculum';

export interface InlineTermEntry {
  keyword: string;
  en: string;
  plainDef: string;
}

/** Curated high-frequency concepts for in-place plain-Chinese popovers */
export const INLINE_TERMS: InlineTermEntry[] = [
  { keyword: '深度烏托邦', en: 'Deep Utopia', plainDef: '不只吃穿不愁、科技點滿，連社會紛爭與生活難題都解決掉的「已解決世界」。' },
  { keyword: '安樂鄉', en: 'Cockaigne', plainDef: '中世紀農民幻想的吃喝天堂：牆壁用香腸砌成、沒人需要上班、四季如春。' },
  { keyword: '數位心智', en: 'Digital Minds', plainDef: '跑在電腦硬體上的心靈，包括腦上傳後的人類，或真正有主觀感受的先進 AI。' },
  { keyword: '三要素模型', en: 'Three-Factor Model', plainDef: '把經濟拆成「人力、資本（機器人）、土地」三塊，用來推演 AI 全面搶工作後錢會流向哪裡。' },
  { keyword: '馬爾薩斯陷阱', en: 'Malthusian Trap', plainDef: '只要沒控制生育，多出來的資源最後全會被暴增的人口吃光，大家又摔回剛好餓不死的邊緣。' },
  { keyword: '馬爾薩斯', en: 'Malthusian', plainDef: '指人口無節制增長、導致多數人長期被壓在勉強糊口邊緣的經濟狀態。' },
  { keyword: '戴森球', en: 'Dyson Sphere', plainDef: '把整顆恆星包起來收集全部能量的巨型工程，能提供天文數字等級的運算電力。' },
  { keyword: '審慎障礙', en: 'Prudential Barrier', plainDef: '某些新技術也許根本無害，但事前算不準會不會引爆宇宙災難，理性文明只好忍痛放棄。' },
  { keyword: '位置財', en: 'Positional Goods', plainDef: '比的是「有沒有排在別人前面」（如第一名、唯一真跡），靠量產沒辦法讓大家都滿意。' },
  { keyword: '哲學殭屍', en: 'p-zombie', plainDef: '言行舉止跟真人一模一樣、內心卻完全漆黑沒感覺的假想存在。' },
  { keyword: '淺層冗餘', en: 'Shallow Redundancy', plainDef: '只有付費上班的工作被 AI 取代；靠改變教育跟培養休閒文化就能好好解決。' },
  { keyword: '深層冗餘', en: 'Deep Redundancy', plainDef: '連逛街、運動、唸書、帶小孩都讓 AI 做得更好，人生幾乎所有努力都不再必要。' },
  { keyword: '進步的悖論', en: 'Paradox of Progress', plainDef: '我們拚命發明科技讓自己省力，卻擔心徹底成功後把撐住心靈幾萬年的「奮鬥骨架」拆掉了。' },
  { keyword: '五道防線', en: 'Five-Ringed Defense', plainDef: '守住人生的五層堡壘：純粹快樂 → 豐富感官 → 純粹好玩 → 硬核自設挑戰 → 親友牽絆。' },
  { keyword: '體驗機', en: 'Experience Machine', plainDef: '哲學家 Nozick 設想的機器：插管進去就能一輩子做超逼真的幸福美夢，你願不願意進去？' },
  { keyword: '可塑烏托邦', en: 'Plastic Utopia', plainDef: '只要不違背物理定律且沒人反對，想改變環境、外貌或心情幾乎動念就能實現的終極狀態。' },
  { keyword: '情感義肢', en: 'Affective Prosthetics', plainDef: '把疼痛或無聊原本的「提醒功能」外包給科技工具（例如不痛但遇熱會自動幫你縮手的隱形外皮膚）。' },
  { keyword: '美學微中子', en: 'Aesthetic Neutrinos', plainDef: '比喻日常身邊無時無刻存在、卻被我們太粗心忽略的微小之美；調高感受力就能捕獲。' },
  { keyword: '大世界假說', en: 'Big World Hypothesis', plainDef: '如果宇宙空間無限大，任何有限的原子排列（包括你我與地球）都在無限遠處重複無數次。' },
  { keyword: '地方主義', en: 'Parochialism', plainDef: '把眼光拉回自家花園、家庭與身邊社群來欣賞獨特性，不再執著當全宇宙唯一。' },
  { keyword: '靈動萬花筒', en: 'Spirited Kaleidoscope', plainDef: '就算能力練到滿級不再變強，成熟人生依然能在不斷演變的文化裡轉出無窮新花樣。' },
  { keyword: '時間防護服', en: 'Timesuits', plainDef: '升級前先裝備的心智保護組合（抗老、強記憶、降短視、保有主導權、跨期互相疼愛），防止變身後弄丟「自己」。' },
  { keyword: 'AI 先遣騎兵', en: 'AI Outriders', plainDef: '提前飛去前方拆掉滅絕地雷、但嚴禁提前劇透風景的 AI 先遣隊，讓人類安全自駕探索。' },
  { keyword: '光明極樂', en: 'Luminous Bliss', plainDef: '赫胥黎小說《島》描寫的狀態：主客對立消融、極度清澈明亮又平靜的狂喜體驗。' },
  { keyword: '心理豐富度', en: 'Psychological Richness', plainDef: '不同於「開心」或「有意義」的第三種好人生：充滿新奇衝擊與眼界打開的精彩旅程。' },
  { keyword: '神聖遊戲', en: 'Lila', plainDef: '印度教概念：神明為了好玩與展現創意才自願設限下來玩一場，啟發我們輕盈地看待目的。' },
  { keyword: '言說機', en: 'Verbatron', plainDef: '《電暖器寓言》裡透過類比與「翻譯腦補距離」幫電暖器把物理狀態轉成人類語言的系統。' },
  { keyword: '設計碰撞', en: 'Design Collisions', plainDef: '當星際文明養出兆億個數位人且大家都往最佳方向調整時，容易跟別人活得撞型雷同。' },
  { keyword: 'ETP', en: 'Encompassing Transcendental Purpose', plainDef: 'Bostrom 提出的人生意義三把尺：夠大填滿人生 × 有強理由投入 × 理由指向比個人日常更大的事。' },
  { keyword: '因果幣', en: 'Karma Coin', plainDef: '設想中完成大使命就能兌換健康、愛、來世或智慧的萬能點數，用來說明大家如何共享使命。' },
];

// Sort longest keyword first so longer phrases match before substrings (e.g. 馬爾薩斯陷阱 before 馬爾薩斯)
const SORTED_TERMS = [...INLINE_TERMS].sort((a, b) => b.keyword.length - a.keyword.length);

export type TextSegment =
  | { type: 'text'; value: string }
  | { type: 'term'; entry: InlineTermEntry };

/**
 * Splits a string into plain text and inline term tokens.
 * Each term is highlighted at most once per call to keep paragraphs clean and readable.
 */
export function tokenizeInlineTerms(
  text: string,
  terms: InlineTermEntry[] = INLINE_TERMS
): TextSegment[] {
  if (!text || terms.length === 0) return text ? [{ type: 'text', value: text }] : [];
  const sorted =
    terms === INLINE_TERMS
      ? SORTED_TERMS
      : [...terms].sort((a, b) => b.keyword.length - a.keyword.length);
  const used = new Set<string>();
  const segments: TextSegment[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    let bestMatchIdx = -1;
    let bestTerm: InlineTermEntry | null = null;

    for (const entry of sorted) {
      if (used.has(entry.keyword)) continue;
      const idx = text.indexOf(entry.keyword, cursor);
      if (idx === -1) continue;
      if (bestMatchIdx === -1 || idx < bestMatchIdx) {
        bestMatchIdx = idx;
        bestTerm = entry;
      }
    }

    if (bestTerm === null || bestMatchIdx === -1) {
      segments.push({ type: 'text', value: text.slice(cursor) });
      break;
    }

    if (bestMatchIdx > cursor) {
      segments.push({ type: 'text', value: text.slice(cursor, bestMatchIdx) });
    }
    segments.push({ type: 'term', entry: bestTerm });
    used.add(bestTerm.keyword);
    // If we matched 馬爾薩斯陷阱, also mark 馬爾薩斯 as used so the paragraph stays uncluttered
    if (bestTerm.keyword === '馬爾薩斯陷阱') used.add('馬爾薩斯');
    cursor = bestMatchIdx + bestTerm.keyword.length;
  }

  return segments;
}

export interface ShuffledQuestion {
  original: QuizQuestion;
  options: string[];
  correctIndex: number;
}

/** Pure Fisher-Yates option shuffle preserving exact correctIndex mapping */
export function shuffleQuestionOptions(
  question: QuizQuestion,
  rng: () => number = Math.random
): ShuffledQuestion {
  const indexed = question.options.map((text, idx) => ({
    text,
    isCorrect: idx === question.correctIndex,
  }));

  for (let i = indexed.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }

  return {
    original: question,
    options: indexed.map((item) => item.text),
    correctIndex: indexed.findIndex((item) => item.isCorrect),
  };
}
