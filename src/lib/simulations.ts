// Pure, testable mathematical and conceptual simulation models for all 6 interactive labs

// --- Lab 1: Automation Three-Factor & Malthusian Timescale Simulator ---
export interface AutomationMalthusInput {
  automationRate: number; // 0 to 100 (%)
  demandElasticity: number; // 0 to 100 (luxury human-only service demand boost)
  populationCapped: boolean;
  volatilitySmoothing: number; // 0 to 100 (granaries, welfare, peace norms)
  inequality: number; // 0 to 100 (flat ice sheet vs iceberg)
  timescale: 'short' | 'medium' | 'long' | 'deep';
}

export interface AutomationMalthusOutput {
  laborShare: number;
  capitalShare: number;
  landShare: number;
  humanWageIndex: number; // relative to baseline 100
  avgWelfare: number; // 0 to 100
  eliteWelfare: number;
  bottomWelfare: number;
  populationIndex: number; // relative multiplier
  regimeLabel: string;
  insight: string;
}

export function simulateAutomationMalthus(input: AutomationMalthusInput): AutomationMalthusOutput {
  const auto = input.automationRate / 100;
  const smooth = input.volatilitySmoothing / 100;
  const ineq = input.inequality / 100;
  const demandBoost = input.demandElasticity / 100;

  // Factor shares under increasing automation
  let laborShare: number;
  if (auto >= 0.99) {
    laborShare = 0;
  } else {
    // Imperfect automation: three competing forces (robot competition vs demand explosion + wealth effect)
    const scarcityPremium = auto > 0.7 ? (1 - auto) * 1.4 * (0.4 + demandBoost) : 1 - auto * 0.65;
    laborShare = Math.max(0, Math.min(72, Math.round(68 * scarcityPremium)));
  }

  // As robots accumulate, land (non-reproducible resources) captures increasing share
  const remaining = 100 - laborShare;
  const landRatio = 0.25 + 0.58 * auto;
  const landShare = Math.round(remaining * landRatio);
  const capitalShare = Math.max(0, 100 - laborShare - landShare);

  // Human wage index (can surge even at 85-96% imperfect automation if human-only demand elasticity is high!)
  let humanWageIndex: number;
  if (auto >= 0.99) {
    humanWageIndex = 0;
  } else {
    const outputGrowth = 1 + auto * 5.0;
    const downwardPressure = 1 - auto * 0.82;
    const bottleneckSurge = auto >= 0.75 ? 1 + (auto - 0.75) * 4.0 * demandBoost : 1;
    const upwardDemand = (1 + auto * demandBoost * 2.2) * bottleneckSurge;
    humanWageIndex = Math.round(100 * downwardPressure * upwardDemand * (0.92 + 0.08 * outputGrowth));
  }

  // Timescale & Malthusian dynamics
  let avgWelfare = 55;
  let populationIndex = 1.0;
  let regimeLabel = '';
  let insight = '';

  if (input.populationCapped) {
    // Escaped Malthusian trap via global coordination
    const abundanceBoost = auto * 35 + smooth * 14;
    avgWelfare = Math.min(98, Math.round(48 + abundanceBoost - ineq * 12));
    populationIndex = 1.1;
    regimeLabel = auto >= 0.99 ? '零工時收租穩態（已控人口）' : '人口受控的繁榮期';
    insight =
      auto >= 0.99
        ? 'AI 100% 取代人類工作、薪水變 0，但因為全球一起控住了人口、土地跟產權又握在人類手上，大家靠收租過得非常寬裕，不會摔回窮日子。'
        : '控住人口加上自動化幫忙，多出來的財富真正變成每個人的好日子；蓋糧倉和維持和平這時候純粹是好事！';
  } else {
    // Unrestricted population growth -> timescale matters ("Fair is Fair" vs "Fair is Foul")
    if (input.timescale === 'short') {
      avgWelfare = Math.min(92, Math.round(52 + auto * 24 + smooth * 16 - ineq * 8));
      populationIndex = Number((1.15 + smooth * 0.25).toFixed(2));
      regimeLabel = '短期：好事就是好事（人口還沒追上）';
      insight = '幾十年內人口還來不及暴衝，糧倉、醫療跟自動化紅利確實讓這幾代人過得更飽更穩。';
    } else if (input.timescale === 'medium') {
      // Volatility smoothing lowers equilibrium average welfare in a Malthusian world!
      const smoothingPenalty = smooth * 22;
      avgWelfare = Math.max(14, Math.round(44 - smoothingPenalty - ineq * 7));
      populationIndex = Number((2.2 + auto * 3.5 + smooth * 1.8).toFixed(2));
      regimeLabel = '中期：好事反變壞事（馬爾薩斯糧倉悖論）';
      insight =
        '沒控生育時，糧倉和和平讓大家不會突然餓死，結果反而引爆人口暴增，把所有人壓進天天吃不飽的擁擠邊緣。';
    } else if (input.timescale === 'long') {
      // Industrial breakout if automation + smoothing laid foundation
      const escaped = auto >= 0.55 && smooth >= 0.4;
      avgWelfare = escaped ? Math.min(88, Math.round(62 + auto * 22 - ineq * 10)) : Math.max(20, Math.round(36 - smooth * 12));
      populationIndex = Number((escaped ? 4.5 + auto * 2 : 6.0 + smooth * 2.5).toFixed(2));
      regimeLabel = escaped ? '長期：好事又變回好事（衝破工業逃逸速度）' : '長期：仍困在窮忙循環裡';
      insight = escaped
        ? '分工與科技點子越滾越快，經濟增速終於第一次跑贏生育率，人類暫時跳出馬爾薩斯陷阱！'
        : '只要科技增速沒跑贏生育壓力，拖再久還是只會養出更多勉強餬口的人。';
    } else {
      // Deep future: polynomial land growth (lightspeed) loses to exponential population growth
      avgWelfare = Math.max(12, Math.round(28 - smooth * 10 - ineq * 6));
      populationIndex = Number((12 + auto * 18).toFixed(1));
      regimeLabel = '深遠未來：太空船追不上人口暴衝';
      insight =
        '就算去殖民外太空，太空船受光速限制拿到的新星球永遠跑不贏沒人管的人口暴衝（更別說秒速複製的數位人），一定要靠全球合作！';
    }
  }

  // Iceberg vs flat sheet of ice distribution
  const eliteWelfare = Math.min(100, Math.round(avgWelfare + ineq * (100 - avgWelfare) * 0.85));
  const bottomWelfare = Math.max(5, Math.round(avgWelfare - ineq * avgWelfare * 0.65));

  return {
    laborShare,
    capitalShare,
    landShare,
    humanWageIndex,
    avgWelfare,
    eliteWelfare,
    bottomWelfare,
    populationIndex,
    regimeLabel,
    insight,
  };
}

// --- Lab 2: Cosmic Endowment & Axiological Frontier Calculator ---
export interface CosmicAxiologyInput {
  probeSpeedC: number; // 0.1 to 0.99
  delayYears: number; // 0 to 1000000 (3 galaxies lost per year)
  habitatMode: 'planetary' | 'oneill' | 'dyson_digital';
  positionalShare: number; // 0 to 100% of preferences tied to ordinal rank
  saturationLimit: number; // 10 to 100 (how narrow/satiable one's ambitions are; higher = more satiable/capped)
}

export interface CosmicAxiologyOutput {
  reachableStarsExp: number; // log10(stars)
  galaxiesLost: number;
  totalOpsExp: number; // log10(ops)
  livesSupportedExp: number; // log10(human-equivalent lives)
  oceanTeardropMillenniaExp: number;
  physicalCapacityScore: number; // 0-100 normalized log score
  realizedWelfareScore: number; // capped by axiological contours
  bottleneckDiagnosis: string;
}

export function simulateCosmicAxiology(input: CosmicAxiologyInput): CosmicAxiologyOutput {
  // Handout 1 anchors: 0.5c -> 6e18 stars (~18.78); 0.99c -> 2e20 stars (~20.30)
  const v = Math.max(0.1, Math.min(0.99, input.probeSpeedC));
  const starsExp = 17.2 + Math.pow((v - 0.1) / 0.89, 0.72) * (20.3 - 17.2);
  const galaxiesLost = Math.round(input.delayYears * 3);

  let livesExp: number;
  let opsExp: number;
  if (input.habitatMode === 'planetary') {
    // Anchor: ~10^35 lives at 0.99c
    livesExp = starsExp + 14.7;
    opsExp = livesExp + 27;
  } else if (input.habitatMode === 'oneill') {
    // Anchor: ~10^43 lives at 0.99c
    livesExp = starsExp + 22.7;
    opsExp = livesExp + 27;
  } else {
    // Anchor: Dyson sphere + Landauer computronium -> ~10^85 ops, ~10^58 digital human lives
    opsExp = starsExp + 64.7;
    livesExp = opsExp - 27;
  }

  // Earth ocean ~1.3e21 liters ~ 2.6e25 teardrops; 1 millennium ~ 3.15e10 seconds -> ~8.2e35 teardrops/millennium
  const oceanTeardropMillenniaExp = Math.max(0, Number((livesExp - 35.9).toFixed(1)));

  // Normalize physical abundance score 0..100
  const physicalCapacityScore = Math.min(100, Math.round(((livesExp - 31) / (58 - 31)) * 100));

  // Axiological contour ceiling: positional goods are zero-sum; narrow saturation caps welfare
  const posFrac = input.positionalShare / 100;
  const satCap = 100 - input.saturationLimit * 0.68; // if saturationLimit=100, cap ~32; if 10, cap ~93
  const positionalCeiling = 100 * (1 - posFrac * 0.78);
  const effectiveCeiling = Math.min(positionalCeiling, satCap);
  const realizedWelfareScore = Math.round(Math.min(physicalCapacityScore, effectiveCeiling));

  let bottleneckDiagnosis = '';
  if (input.positionalShare >= 60) {
    bottleneckDiagnosis =
      '卡在「搶第一名的心態」：就算把恆星全包起來拿到無限電力，第一名永遠只有一個，大家還是會捲到不開心。';
  } else if (input.saturationLimit >= 65) {
    bottleneckDiagnosis =
      '卡在「想要的東西太快飽和」：主要夢想全滿足後，光靠多收集幾個瓶蓋已經很難讓快樂再往上飆。';
  } else if (input.habitatMode === 'planetary') {
    bottleneckDiagnosis =
      '物理家產還沒開全：只住行星表面，比戴森球數位文明少開發了超過 23 個零的體驗潛能！';
  } else {
    bottleneckDiagnosis =
      '物理資源跟開放心態完美配合：既打開了天文級算力，也沒被零和排名賽卡死。';
  }

  return {
    reachableStarsExp: Number(starsExp.toFixed(2)),
    galaxiesLost,
    totalOpsExp: Number(opsExp.toFixed(1)),
    livesSupportedExp: Number(livesExp.toFixed(1)),
    oceanTeardropMillenniaExp,
    physicalCapacityScore,
    realizedWelfareScore,
    bottleneckDiagnosis,
  };
}

// --- Lab 4A: Solburg & Lunaburg Multi-Scale Diversity ---
export interface ScaleDiversityOutput {
  cityDiversity: number; // 0..100
  regionDiversity: number; // 0..100
  countryDiversity: number; // 0..100
  worldDiversity: number; // 0..100
  summary: string;
}

export function simulateSolburgLunaburg(bridgeMixPercent: number, otherCountriesHaveMixed: boolean): ScaleDiversityOutput {
  // bridgeMixPercent = 0 -> Solburg 100% larks, Lunaburg 100% owls
  // bridgeMixPercent = 100 -> both cities 50/50 mixed
  const m = Math.max(0, Math.min(100, bridgeMixPercent)) / 100;

  // City diversity increases smoothly from 0% to 100% as each city mixes toward 50/50
  const cityDiversity = Math.round(m * 100);
  // Regional diversity (difference between Solburg and Lunaburg) collapses from 100% to 0%
  const regionDiversity = Math.round((1 - m) * 100);
  // Country diversity: originally 2 city types (all-lark, all-owl); mixing adds a 3rd type (mixed) -> rises from 66 to 100
  const countryDiversity = Math.round(66 + m * 34);
  // World diversity: if every other country ALREADY had all 3 types, this country was the unique outlier; mixing makes it conform -> drops!
  const worldDiversity = otherCountriesHaveMixed
    ? Math.round(100 - m * 42)
    : Math.round(68 + m * 32);

  const summary = otherCountriesHaveMixed
    ? m > 0.5
      ? '建橋後呈現經典四尺度反轉：城市 ↑、區域 ↓、國家 ↑，但因本國失去「全球唯一無混合城」的離群特色，世界多樣性反而 ↓！'
      : '尚未完全通婚前，兩城各自純粹但海峽區域差異極大，且本國作為全球離群值替世界保留了獨特結構。'
    : '若世界他國原本也缺乏混合型城市，建橋同時推升了城市、國家與世界三個尺度的多樣性，僅海峽區域內部差異縮小。';

  return {
    cityDiversity,
    regionDiversity,
    countryDiversity,
    worldDiversity,
    summary,
  };
}

// --- Lab 4B: Handout 15 Transcendence Pace & Timesuits Optimizer ---
export interface TimesuitsInput {
  transitionYears: number; // 1 to 400
  posthumanMultiplier: number; // 2 to 50
  memoryUpgrade: boolean;
  lowerDiscounting: boolean;
  selfAuthoring: boolean;
  reciprocalSympathy: boolean;
  outridersEnabled: boolean;
}

export interface TimesuitsCurvePoint {
  years: number;
  survivalFactor: number; // 0..1
  prudentialValue: number; // normalized score
}

export interface TimesuitsOutput {
  points: TimesuitsCurvePoint[];
  currentSurvival: number; // %
  currentValue: number;
  optimalYears: number;
  optimalValue: number;
  diagnosis: string;
}

export function simulateTimesuits(input: TimesuitsInput): TimesuitsOutput {
  // Base natural annual identity decay = 1.0% (Handout 15 baseline -> ~230 yrs to drop to 10%)
  const decayRate =
    0.01 *
    (input.memoryUpgrade ? 0.52 : 1.0) *
    (input.lowerDiscounting ? 0.78 : 1.0) *
    (input.reciprocalSympathy ? 0.8 : 1.0);

  // Abruptness penalty if transition is too fast (Abrupt Maturation breaks continuity)
  const abruptnessScale = input.selfAuthoring ? 18 : 38;
  const safetyFactor = input.outridersEnabled ? 1.0 : 0.76;

  const evalAt = (years: number) => {
    const naturalSurvival = Math.exp(-decayRate * years);
    // Smooth adiabatic survival rises as years increase
    const adiabaticContinuity = 1 - 0.88 * Math.exp(-years / abruptnessScale);
    const totalSurvival = Math.max(0.02, Math.min(1, naturalSurvival * adiabaticContinuity));

    // Scenic route bonus for savoring lower-level games early, plus posthuman payoff
    const scenicBonus = Math.min(25, years * 0.22);
    const posthumanPayoff = totalSurvival * input.posthumanMultiplier * 2.2 * safetyFactor;
    const prudentialValue = Number((scenicBonus + posthumanPayoff).toFixed(1));
    return {
      years,
      survivalFactor: Number(totalSurvival.toFixed(3)),
      prudentialValue,
    };
  };

  const sampleYears = [1, 5, 10, 20, 35, 50, 75, 100, 140, 180, 230, 300, 400];
  const points = sampleYears.map(evalAt);

  let best = points[0];
  for (let y = 1; y <= 400; y += 2) {
    const p = evalAt(y);
    if (p.prudentialValue > best.prudentialValue) best = p;
  }

  const current = evalAt(input.transitionYears);

  let diagnosis = '';
  if (input.transitionYears < 15) {
    diagnosis = '太快了（一夜長大懸崖）：瞬間大改造把你原本的計畫、感情跟參與感全扯斷，未來的那個人幾乎不再像「你」。';
  } else if (input.transitionYears > 220 && !input.memoryUpgrade) {
    diagnosis = '太慢了（被時間磨光）：照自然遺忘速度算，沒穿記憶防護服又拖超過 230 年，你自己早就慢慢忘掉從前的自己了。';
  } else if (!input.outridersEnabled) {
    diagnosis = '節奏接近剛好，但沒派 AI 先遣隊提前拆雷，旅途還是得承擔不必要的風險。';
  } else {
    diagnosis = '剛剛好（平順甜蜜點）：穿上時間防護服保住了「你還是你」，又能一邊看風景、一邊安全升級！';
  }

  return {
    points,
    currentSurvival: Math.round(current.survivalFactor * 100),
    currentValue: current.prudentialValue,
    optimalYears: best.years,
    optimalValue: best.prudentialValue,
    diagnosis,
  };
}

// --- Lab 6: Sisyphus ETP & Metz FT3 Evaluator ---
export interface SisyphusEvalInput {
  complexity: 'monotonous' | 'complex_engineering'; // Case 3 vs Case 4
  justification:
    | 'coercion'
    | 'hobby'
    | 'afterlife'
    | 'save_humanity'
    | 'ancestral_oath'
    | 'science_truth'
    | 'pure_zeal';
  subjectiveEndorsement: boolean; // heartfelt vs cynical
  mentalHealth: boolean; // healthy vs pathological compulsion
}

export interface SisyphusEvalOutput {
  hasPurpose: boolean;
  isEncompassing: boolean;
  hasExternalJustification: boolean;
  etpVerdict: string;
  metzFt3Verdict: string;
  meaningStatus: 'full' | 'partial' | 'none';
  explanation: string;
}

export function evaluateSisyphusETP(input: SisyphusEvalInput): SisyphusEvalOutput {
  const isEncompassing = input.complexity === 'complex_engineering';
  const hasExternalJustification =
    input.justification === 'afterlife' ||
    input.justification === 'save_humanity' ||
    input.justification === 'ancestral_oath' ||
    input.justification === 'science_truth';
  const hasPurpose = input.justification !== 'coercion';

  const qualifiesETPObjective = hasPurpose && isEncompassing && hasExternalJustification;
  const qualifiesETPSubjective =
    hasPurpose &&
    isEncompassing &&
    input.subjectiveEndorsement &&
    (hasExternalJustification || input.justification === 'pure_zeal');

  let meaningStatus: 'full' | 'partial' | 'none' = 'none';
  let etpVerdict = '';
  let explanation = '';

  if (input.justification === 'coercion') {
    meaningStatus = 'none';
    etpVerdict = '不算有生命意義（版本 1：被逼受罰）';
    explanation = '只是怕挨宙斯的鞭子才硬著頭皮推石頭，既不是真心想做，也稱不上自己承擔的人生使命。';
  } else if (input.justification === 'hobby') {
    meaningStatus = 'none';
    etpVerdict = '不算有生命意義（版本 2：純粹個人興趣）';
    explanation = '就算推得很過癮，但缺乏比個人日常吃喝更大的外部理由，只算「好玩或快樂」，還不算「生命意義」。';
  } else if (!isEncompassing) {
    meaningStatus = 'partial';
    etpVerdict = '還差一把尺（版本 3：太單調、不夠大）';
    explanation = '雖然有了上天堂或救人類這種外部大理由，但光傻傻重複推石頭太單調無腦，沒動員到全人的才華與精力。';
  } else if (qualifiesETPObjective && input.subjectiveEndorsement && input.mentalHealth) {
    meaningStatus = 'full';
    etpVerdict = '三把尺全過關！（版本 4 滿分典範）';
    explanation = '動員全人才華的大工程（造滑輪、蓋橋、帶團隊甚至辦建照），加上夠強的外部大理由與真心投入，完全符合 Bostrom 的生命意義標準！';
  } else if (qualifiesETPObjective && !input.subjectiveEndorsement) {
    meaningStatus = 'partial';
    etpVerdict = '有「客觀意義」，但少了「主觀熱情」';
    explanation = '客觀上他確實完成了夠大又指向外部的使命，只是內心敷衍沒熱情。Bostrom 不會因此判他零意義，直接精準記成「已實現的客觀意義」。';
  } else if (qualifiesETPSubjective) {
    meaningStatus = 'partial';
    etpVerdict = input.mentalHealth ? '出於純粹熱愛的意義（像數草 AI）' : '卡在強迫症的純主觀執念（像數草人）';
    explanation = input.mentalHealth
      ? '不求獎賞、也不管道德客不客觀，單純真心自洽地熱愛這件事，在七層台階上能跨過「心理健康」這道關卡。'
      : '如果是出於強迫症或自我拉扯的執念，只停留在最前端的主觀台階，過不了第 5 階「心理完全健康者會想做的事」。';
  } else {
    meaningStatus = 'none';
    etpVerdict = '不算有生命意義';
    explanation = '既缺乏真心投入，也沒有穩固的外部大理由支撐。';
  }

  let metzFt3Verdict = '';
  if (input.justification === 'save_humanity' || input.justification === 'science_truth') {
    metzFt3Verdict = isEncompassing
      ? '高度符合 Metz 標準：動用理性跟情感去追求「善／真」，還活出精彩大故事。'
      : '只符合一半：目標朝向「善／真」，但動作太單調，沒展現出人的才華與原創故事。';
  } else if (input.justification === 'afterlife') {
    metzFt3Verdict = 'Metz 給分較低：如果只是為了幫自己換來世享福，比較像個人盤算，不算正向追求真善美。';
  } else if (input.justification === 'ancestral_oath') {
    metzFt3Verdict = isEncompassing
      ? '中高度符合 Metz 標準：信守二十代祖先的感恩諾言，活出了人性尊嚴與良善。'
      : '評分偏低：光靠機械重複動作，很難展現理性與情感的深度。';
  } else {
    metzFt3Verdict = '不符合 Metz 標準：沒有正向連結到「真、善、美」這三個基礎方向。';
  }

  return {
    hasPurpose,
    isEncompassing,
    hasExternalJustification,
    etpVerdict,
    metzFt3Verdict,
    meaningStatus,
    explanation,
  };
}
