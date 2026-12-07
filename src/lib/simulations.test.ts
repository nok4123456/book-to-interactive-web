import { describe, it, expect } from 'vitest';
import {
  simulateAutomationMalthus,
  simulateCosmicAxiology,
  simulateSolburgLunaburg,
  simulateTimesuits,
  evaluateSisyphusETP,
} from './simulations';
import {
  ALL_LESSONS,
  DAYS_META,
  DILEMMAS,
  FABLE_EPISODES,
  GLOSSARY_ITEMS,
  QUIZ_QUESTIONS,
  computeUtopiaProfile,
  getOrderedLearningPath,
} from '../data';
import { tokenizeInlineTerms, shuffleQuestionOptions } from './textHelpers';
import { BOOKS, DEFAULT_BOOK_ID, getBookById } from '../books/registry';
import { NEW_BOOK_TEMPLATE } from '../books/_template/bookTemplate';
import { MYTH_OF_SISYPHUS_BOOK } from '../books/myth-of-sisyphus';
import { computeCamusProfile } from '../books/myth-of-sisyphus/dilemmas';
import { getBookOrderedPath } from '../context/BookContext';
import { RIEMANN_PARTS, RIEMANN_ALL_CHAPTERS } from '../books/riemann-hypothesis';
import {
  RIEMANN_ZEROS_50,
  piExact,
  computePrimeApproxRMSE,
} from '../books/riemann-hypothesis/mathEngine';
import { parseMathSegments } from '../books/riemann-hypothesis/components/MathText';

describe('Deep Utopia Simulation Engines', () => {
  it('Lab 1: perfect automation drives labor share to zero, and Malthusian volatility smoothing lowers medium-term welfare', () => {
    const perfect = simulateAutomationMalthus({
      automationRate: 100,
      demandElasticity: 50,
      populationCapped: true,
      volatilitySmoothing: 80,
      inequality: 20,
      timescale: 'deep',
    });
    expect(perfect.laborShare).toBe(0);
    expect(perfect.capitalShare + perfect.landShare).toBe(100);
    expect(perfect.avgWelfare).toBeGreaterThan(75);

    const roughMedium = simulateAutomationMalthus({
      automationRate: 10,
      demandElasticity: 30,
      populationCapped: false,
      volatilitySmoothing: 10,
      inequality: 40,
      timescale: 'medium',
    });
    const smoothMedium = simulateAutomationMalthus({
      automationRate: 10,
      demandElasticity: 30,
      populationCapped: false,
      volatilitySmoothing: 90,
      inequality: 40,
      timescale: 'medium',
    });
    // Fair is Foul: smoothing lowers medium-term average welfare in an uncapped Malthusian regime
    expect(smoothMedium.avgWelfare).toBeLessThan(roughMedium.avgWelfare);
    expect(smoothMedium.avgWelfare).toBeLessThanOrEqual(25); // Lab 1 Mission 1 achievable

    // Lab 1 Mission 2: imperfect automation (85-96%) with strong human-service demand pushes wage >= 110
    const imperfectHighDemand = simulateAutomationMalthus({
      automationRate: 90,
      demandElasticity: 95,
      populationCapped: true,
      volatilitySmoothing: 75,
      inequality: 25,
      timescale: 'long',
    });
    expect(imperfectHighDemand.humanWageIndex).toBeGreaterThanOrEqual(110);

    const imperfectLowDemand = simulateAutomationMalthus({
      automationRate: 90,
      demandElasticity: 20,
      populationCapped: true,
      volatilitySmoothing: 75,
      inequality: 25,
      timescale: 'long',
    });
    expect(imperfectLowDemand.humanWageIndex).toBeLessThan(100);
  });

  it('Lab 2: Dyson sphere yields ~10^58 lives at 0.99c, while high positional share caps realized welfare', () => {
    const openValues = simulateCosmicAxiology({
      probeSpeedC: 0.99,
      delayYears: 100,
      habitatMode: 'dyson_digital',
      positionalShare: 10,
      saturationLimit: 15,
    });
    expect(openValues.galaxiesLost).toBe(300);
    expect(openValues.livesSupportedExp).toBeGreaterThanOrEqual(57.5);
    expect(openValues.realizedWelfareScore).toBeGreaterThan(80);

    const positionalTrap = simulateCosmicAxiology({
      probeSpeedC: 0.99,
      delayYears: 100,
      habitatMode: 'dyson_digital',
      positionalShare: 90,
      saturationLimit: 15,
    });
    expect(positionalTrap.realizedWelfareScore).toBeLessThan(35);
  });

  it('Lab 4A: Solburg & Lunaburg bridge causes four-scale diversity inversion when world already has mixed cities', () => {
    const before = simulateSolburgLunaburg(0, true);
    const after = simulateSolburgLunaburg(100, true);
    expect(after.cityDiversity).toBeGreaterThan(before.cityDiversity);
    expect(after.regionDiversity).toBeLessThan(before.regionDiversity);
    expect(after.countryDiversity).toBeGreaterThan(before.countryDiversity);
    expect(after.worldDiversity).toBeLessThan(before.worldDiversity);
  });

  it('Lab 4B: Timesuits and Outriders increase optimal prudential value over unprotected transition', () => {
    const bare = simulateTimesuits({
      transitionYears: 60,
      posthumanMultiplier: 20,
      memoryUpgrade: false,
      lowerDiscounting: false,
      selfAuthoring: false,
      reciprocalSympathy: false,
      outridersEnabled: false,
    });
    const equipped = simulateTimesuits({
      transitionYears: 60,
      posthumanMultiplier: 20,
      memoryUpgrade: true,
      lowerDiscounting: true,
      selfAuthoring: true,
      reciprocalSympathy: true,
      outridersEnabled: true,
    });
    expect(equipped.currentValue).toBeGreaterThan(bare.currentValue);
    expect(equipped.currentSurvival).toBeGreaterThan(bare.currentSurvival);

    // Lab 4 Mission 1 achievable using exact UI hint (3 items + outriders + 60 years + default multiplier 18)
    const mission4Check = simulateTimesuits({
      transitionYears: 60,
      posthumanMultiplier: 18,
      memoryUpgrade: true,
      lowerDiscounting: true,
      selfAuthoring: true,
      reciprocalSympathy: false,
      outridersEnabled: true,
    });
    expect(mission4Check.currentValue).toBeGreaterThanOrEqual(40);
    expect(mission4Check.currentSurvival).toBeGreaterThanOrEqual(75);
  });

  it('Lab 6: Sisyphus Case 3 is partial (lacks encompassing), while Case 4(b) achieves full ETP meaning', () => {
    const case3 = evaluateSisyphusETP({
      complexity: 'monotonous',
      justification: 'afterlife',
      subjectiveEndorsement: true,
      mentalHealth: true,
    });
    expect(case3.meaningStatus).toBe('partial');

    const case4b = evaluateSisyphusETP({
      complexity: 'complex_engineering',
      justification: 'save_humanity',
      subjectiveEndorsement: true,
      mentalHealth: true,
    });
    expect(case4b.meaningStatus).toBe('full');
  });
});

describe('Curriculum Integrity & Complete Book Coverage', () => {
  it('covers Preface + all 6 lecture days with lessons, 6 labs, 30 quizzes, fables, and 50+ glossary terms', () => {
    expect(DAYS_META).toHaveLength(7);
    expect(ALL_LESSONS.length).toBeGreaterThanOrEqual(19);
    expect(QUIZ_QUESTIONS).toHaveLength(30);
    expect(FABLE_EPISODES).toHaveLength(7);
    expect(GLOSSARY_ITEMS.length).toBeGreaterThanOrEqual(50);

    // Every quiz has 4 options and valid correctIndex
    const indexCounts = [0, 0, 0, 0];
    let longestIsCorrectCount = 0;
    let shortestIsCorrectCount = 0;
    for (const q of QUIZ_QUESTIONS) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      indexCounts[q.correctIndex] += 1;

      const lengths = q.options.map((o) => o.length);
      const maxLen = Math.max(...lengths);
      const minLen = Math.min(...lengths);
      if (q.options[q.correctIndex].length === maxLen) longestIsCorrectCount += 1;
      if (q.options[q.correctIndex].length === minLen) shortestIsCorrectCount += 1;
    }

    // Anti-cheese checks: balanced answer distribution; neither "pick longest" nor "pick shortest" wins
    for (const count of indexCounts) {
      expect(count).toBeGreaterThanOrEqual(4);
    }
    expect(longestIsCorrectCount).toBeGreaterThanOrEqual(5);
    expect(longestIsCorrectCount).toBeLessThanOrEqual(11); // ~20-35% of 30 questions
    expect(shortestIsCorrectCount).toBeLessThanOrEqual(14); // cannot cheese by picking shortest either!

    // Same anti-cheese check for all 18 inline lesson Quick Checks
    let qcLongestCorrect = 0;
    let qcTotal = 0;
    for (const lesson of ALL_LESSONS) {
      if (!lesson.quickCheck) continue;
      qcTotal += 1;
      const lengths = lesson.quickCheck.options.map((o) => o.length);
      if (lesson.quickCheck.options[lesson.quickCheck.correctIndex].length === Math.max(...lengths)) {
        qcLongestCorrect += 1;
      }
    }
    expect(qcTotal).toBe(18);
    expect(qcLongestCorrect).toBeLessThanOrEqual(6); // <= 33% of 18 quick checks

    // Ordered learning path weaves daily fables (Days 1-5), profile, and ends with capstone
    const path = getOrderedLearningPath();
    const fableSteps = path.filter((s) => s.view.type === 'fable-day');
    expect(fableSteps).toHaveLength(5);
    expect(path[path.length - 2].view.type).toBe('profile');
    expect(path[path.length - 1].view.type).toBe('capstone');
  });

  it('2.0 features: inline term tokenizer preserves exact text & deduplicates; quiz shuffler preserves correct answer; profile computes axes', () => {
    const sample = '先認識馬爾薩斯陷阱，再提一次馬爾薩斯陷阱與戴森球，不要漏字！';
    const segs = tokenizeInlineTerms(sample);
    const reconstructed = segs.map((s) => (s.type === 'text' ? s.value : s.entry.keyword)).join('');
    expect(reconstructed).toBe(sample);
    const termSegs = segs.filter((s) => s.type === 'term');
    expect(termSegs).toHaveLength(2); // 馬爾薩斯陷阱 once + 戴森球 once

    const q = QUIZ_QUESTIONS[0];
    const origCorrectText = q.options[q.correctIndex];
    const shuffled = shuffleQuestionOptions(q, () => 0.1);
    expect(shuffled.options).toHaveLength(4);
    expect(shuffled.options[shuffled.correctIndex]).toBe(origCorrectText);

    expect(DILEMMAS).toHaveLength(6);
    const profile = computeUtopiaProfile({
      'dil-day1': 'push-projects',
      'dil-day4': 'fast-leap',
      'dil-day6': 'bold-bet',
    });
    expect(profile.answeredCount).toBe(3);
    expect(profile.axes).toHaveLength(4);
    expect(profile.archetypeTitle).toContain('開拓先鋒');

    // Multi-book registry & starter template sanity check
    expect(BOOKS.length).toBeGreaterThanOrEqual(2);
    const defaultBook = getBookById(DEFAULT_BOOK_ID);
    expect(defaultBook.coreBookQuestion.length).toBeGreaterThan(10);
    expect(defaultBook.storyline.length).toBeGreaterThanOrEqual(4);
    expect(NEW_BOOK_TEMPLATE.storageKey).toContain('book-web-progress:');
  });

  it('Myth of Sisyphus book package: 7 units, 26 lessons, 6 labs, 30 anti-cheese quizzes, 26 balanced quickChecks, and profile calculator', () => {
    const book = MYTH_OF_SISYPHUS_BOOK;
    expect(book.days).toHaveLength(7);
    expect(book.lessons).toHaveLength(26);
    expect(Object.keys(book.labs)).toHaveLength(6);
    expect(book.quizzes).toHaveLength(30);
    expect(book.glossary.length).toBeGreaterThanOrEqual(30);
    expect(book.dilemmas).toHaveLength(6);
    expect(book.storyline).toHaveLength(5);

    // Every day with a labId maps to a real registered lab component
    for (const day of book.days) {
      if (day.labId) {
        expect(book.labs[day.labId]).toBeDefined();
      }
    }

    // Anti-cheese checks on all 30 quizzes
    const quizIdx = [0, 0, 0, 0];
    let quizLongest = 0;
    let quizShortest = 0;
    for (const q of book.quizzes) {
      expect(q.options).toHaveLength(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(4);
      quizIdx[q.correctIndex] += 1;
      const lens = q.options.map((o) => o.length);
      if (q.options[q.correctIndex].length === Math.max(...lens)) quizLongest += 1;
      if (q.options[q.correctIndex].length === Math.min(...lens)) quizShortest += 1;
    }
    for (const count of quizIdx) {
      expect(count).toBeGreaterThanOrEqual(5);
    }
    expect(quizLongest).toBeLessThanOrEqual(11);
    expect(quizShortest).toBeLessThanOrEqual(16);

    // Anti-cheese checks on all 26 inline QuickChecks
    const qcIdx = [0, 0, 0, 0];
    let qcLongest = 0;
    let qcCount = 0;
    for (const lesson of book.lessons) {
      if (!lesson.quickCheck) continue;
      qcCount += 1;
      expect(lesson.quickCheck.options).toHaveLength(4);
      qcIdx[lesson.quickCheck.correctIndex] += 1;
      const lens = lesson.quickCheck.options.map((o) => o.length);
      if (lesson.quickCheck.options[lesson.quickCheck.correctIndex].length === Math.max(...lens)) {
        qcLongest += 1;
      }
    }
    expect(qcCount).toBe(26);
    for (const count of qcIdx) {
      expect(count).toBeGreaterThanOrEqual(5);
    }
    expect(qcLongest).toBeLessThanOrEqual(9);

    // Per-book inline term tokenizer works with Camus terms
    const camusSample = '拒絕哲學自殺與彩繪屏風，在空手走下山時守住希臘尺度。';
    const segs = tokenizeInlineTerms(camusSample, book.inlineTerms);
    expect(segs.map((s) => (s.type === 'text' ? s.value : s.entry.keyword)).join('')).toBe(camusSample);
    expect(segs.filter((s) => s.type === 'term').length).toBeGreaterThanOrEqual(4);

    // Camus profile calculator & ordered learning path
    const profile = computeCamusProfile({
      'ms-dilemma-1': 'stay-awake',
      'ms-dilemma-2': 'refuse-leap',
      'ms-dilemma-3': 'exhaust-now',
      'ms-dilemma-5': 'own-the-rock',
    });
    expect(profile.answeredCount).toBe(4);
    expect(profile.axes).toHaveLength(4);
    expect(profile.bookTwin).toContain('薛西弗斯');

    const path = getBookOrderedPath(book);
    expect(path.length).toBeGreaterThanOrEqual(38); // 26 lessons + 6 labs + 6 quizzes + profile + capstone
    expect(path[path.length - 2].view.type).toBe('profile');
    expect(path[path.length - 1].view.type).toBe('capstone');
  });

  it('Riemann Hypothesis interactive textbook: 3 parts, 9 chapters, 18 checkpoints, KaTeX parser, and explicit formula wave convergence', () => {
    expect(BOOKS).toHaveLength(3);
    expect(RIEMANN_PARTS).toHaveLength(3);
    for (const part of RIEMANN_PARTS) {
      expect(part.milestone.length).toBeGreaterThan(15);
      expect(part.resources).toHaveLength(2);
    }

    expect(RIEMANN_ALL_CHAPTERS).toHaveLength(9);
    RIEMANN_ALL_CHAPTERS.forEach((ch, idx) => {
      expect(ch.number).toBe(idx + 1);
      expect(ch.sections.length).toBeGreaterThanOrEqual(2);
      expect(ch.checkpoints).toHaveLength(2);
      for (const cp of ch.checkpoints) {
        expect(cp.hint.length).toBeGreaterThan(10);
        expect(cp.solution.length).toBeGreaterThan(20);
      }
    });

    // Math segment parser handles inline and display math
    const segs = parseMathSegments('歐拉乘積 $\\zeta(s)$ 與 $$\\xi(s)=\\xi(1-s)$$ 結束。');
    expect(segs.filter((s) => s.type === 'inline-math')).toHaveLength(1);
    expect(segs.filter((s) => s.type === 'display-math')).toHaveLength(1);

    // Explicit formula numerical engine: adding 50 real zeros reduces RMS error vs N=0
    expect(RIEMANN_ZEROS_50).toHaveLength(50);
    expect(RIEMANN_ZEROS_50[0]).toBeCloseTo(14.134725, 5);
    expect(piExact(10)).toBe(4);
    expect(piExact(30)).toBe(10);
    const rmse0 = computePrimeApproxRMSE(40, 0);
    const rmse50 = computePrimeApproxRMSE(40, 50);
    expect(rmse50).toBeLessThan(rmse0);
  });
});
