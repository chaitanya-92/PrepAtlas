import { storage } from '../account/sync';
export type CalcCategory = 'core' | 'advanced' | 'combined';

export type CalcSkillId =
  | 'addition'
  | 'subtraction'
  | 'multiplication'
  | 'division'
  | 'bodmas'
  | 'squares'
  | 'percentage'
  | 'fractions'
  | 'ratio-decimal-percent'
  | 'digital-sum'
  | 'cubes'
  | 'tables'
  | 'square-roots'
  | 'cube-roots'
  | 'exponents'
  | 'di-calculation'
  | 'mix';

export type CalcDifficulty = 'easy' | 'medium' | 'hard' | 'expert';
export type CalcMode = 'untimed' | 'timed' | '60s' | '120s';
export type CalcAnswerMode = 'type' | 'mcq';
export type CalcQuestionCount = 10 | 20 | 30 | 50;

export interface CalcSkillMeta {
  id: CalcSkillId;
  label: string;
  shortDesc: string;
  category: CalcCategory;
  placeholder?: string;
  learnFirst?: string;
}

export interface CalcTrick {
  titleEn: string;
  titleHi: string;
  bodyEn: string;
  bodyHi: string;
  stepsEn: string[];
  stepsHi: string[];
}

export interface CalcQuestion {
  id: string;
  skill: Exclude<CalcSkillId, 'mix'>;
  prompt: string;
  answer: string;
  numericValue: number;
  answerFormat: 'integer' | 'fraction' | 'decimal';
  placeholder: string;
  options: string[];
  trick: CalcTrick;
}

export interface CalcSkillStats {
  attempted: number;
  correct: number;
  totalSeconds: number;
  bestStreak: number;
}

export interface CalcSessionSummary {
  id: string;
  skill: CalcSkillId;
  difficulty: CalcDifficulty;
  mode: CalcMode;
  at: string;
  attempted: number;
  correct: number;
  totalSeconds: number;
  avgSeconds: number;
  bestStreak: number;
  isDaily?: boolean;
  dailyDate?: string;
}

export interface CalcPracticeStore {
  skills: Partial<Record<Exclude<CalcSkillId, 'mix'>, CalcSkillStats>>;
  sessions: CalcSessionSummary[];
  rounds?: { date: string; scores: Record<number, { correct: number; seconds: number }> };
  dailyBest: Record<string, { score: number; total: number; seconds: number }>;
  streakDays: number;
  lastPracticeDate: string;
  lastCustomConfig?: {
    topics: Exclude<CalcSkillId, 'mix'>[];
    difficulty: CalcDifficulty;
    mode: CalcMode;
    answerMode: CalcAnswerMode;
    count: CalcQuestionCount;
    rightToLeft: boolean;
  };
}

export const CALC_SKILLS: CalcSkillMeta[] = [
  // Core skills
  {
    id: 'addition',
    label: 'Addition',
    shortDesc: 'Practice rapid addition and improve calculation speed.',
    category: 'core',
    learnFirst: 'Group convenient numbers, Round and compensate',
  },
  {
    id: 'subtraction',
    label: 'Subtraction',
    shortDesc: 'Improve subtraction speed and accuracy.',
    category: 'core',
    learnFirst: 'Complement method, Left-to-right borrowing',
  },
  {
    id: 'multiplication',
    label: 'Multiplication',
    shortDesc: 'Build faster multiplication recall and calculation.',
    category: 'core',
    learnFirst: 'Base 50/100 method, Multiply by 11 and 25',
  },
  {
    id: 'division',
    label: 'Division',
    shortDesc: 'Practice quick and accurate division.',
    category: 'core',
    learnFirst: 'Break dividend into clean multiples',
  },
  {
    id: 'bodmas',
    label: 'BODMAS',
    shortDesc: 'Train rapid simplification with mixed operations.',
    category: 'core',
    learnFirst: 'Clear brackets and × ÷ blocks first',
  },
  {
    id: 'squares',
    label: 'Squares',
    shortDesc: 'Build faster recall of common squares.',
    category: 'core',
    learnFirst: 'Near-50 rule, Numbers ending in 5',
  },
  {
    id: 'percentage',
    label: 'Percentage',
    shortDesc: 'Practice percentage calculations used in aptitude exams.',
    category: 'core',
    learnFirst: '10% / 5% / 1% splits & fraction equivalents',
  },
  {
    id: 'fractions',
    label: 'Fractions',
    shortDesc: 'Improve fraction calculation and conversion speed.',
    category: 'core',
    placeholder: 'e.g. 3/4',
    learnFirst: 'Cross-multiply & simplify using GCD',
  },
  {
    id: 'digital-sum',
    label: 'Digital Sum',
    shortDesc: 'Find digital sums fast and use them to check answers.',
    category: 'core',
    learnFirst: 'Cast out 9s for instant verification',
  },
  // Advanced
  {
    id: 'cubes',
    label: 'Cubes',
    shortDesc: 'Practice rapid cube calculations.',
    category: 'advanced',
    learnFirst: 'Memorize 1³–20³, use (a + b)³ for larger ones',
  },
  {
    id: 'tables',
    label: 'Tables',
    shortDesc: 'Strengthen multiplication-table recall.',
    category: 'advanced',
    learnFirst: 'Anchor at ×5 and ×10, step up or down',
  },
  {
    id: 'square-roots',
    label: 'Square Roots',
    shortDesc: 'Practice rapid square-root calculations.',
    category: 'advanced',
    learnFirst: 'Unit digit pairing & nearest square bound',
  },
  {
    id: 'cube-roots',
    label: 'Cube Roots',
    shortDesc: 'Practice rapid cube-root calculations.',
    category: 'advanced',
    learnFirst: 'Last-digit map (2↔8, 3↔7) & strip 3 digits',
  },
  {
    id: 'exponents',
    label: 'Exponents',
    shortDesc: 'Build faster powers and exponent calculations.',
    category: 'advanced',
    learnFirst: 'Power doubling & index laws',
  },
  {
    id: 'ratio-decimal-percent',
    label: 'Ratio ↔ Decimal ↔ %',
    shortDesc: 'Convert ratios, decimals and percentages instantly for Quant & DI.',
    category: 'advanced',
    learnFirst: 'Anchor table: 1/2 to 1/25 decimal & % equivalents (e.g., 3:8 = 0.375 = 37.5%)',
  },
  {
    id: 'di-calculation',
    label: 'DI Calculation',
    shortDesc: 'Train the arithmetic speed required for Data Interpretation.',
    category: 'advanced',
    learnFirst: 'Anchor ratios, % change & quick averages',
  },
  // Combined
  {
    id: 'mix',
    label: 'Mix Mode',
    shortDesc: 'Random calculation drills across multiple skills.',
    category: 'combined',
    learnFirst: 'Switch gears cleanly between arithmetic patterns',
  },
];

export const SKILL_BY_ID = new Map(CALC_SKILLS.map((s) => [s.id, s]));
export const PRACTICEABLE_SKILLS = CALC_SKILLS.filter(
  (s): s is CalcSkillMeta & { id: Exclude<CalcSkillId, 'mix'> } => s.id !== 'mix',
);

export const DIFFICULTY_OPTIONS: { id: CalcDifficulty; label: string }[] = [
  { id: 'easy', label: 'Easy · Warm-up' },
  { id: 'medium', label: 'Medium · CET Standard' },
  { id: 'hard', label: 'Hard · Multi-step' },
  { id: 'expert', label: 'Expert · Stretch' },
];

export const MODE_OPTIONS: { id: CalcMode; label: string; secondsLimit?: number }[] = [
  { id: 'untimed', label: 'Untimed' },
  { id: 'timed', label: 'Timed' },
  { id: '60s', label: '60 Second Challenge', secondsLimit: 60 },
  { id: '120s', label: '120 Second Challenge', secondsLimit: 120 },
];

export const QUESTION_COUNT_OPTIONS: CalcQuestionCount[] = [10, 20, 30, 50];

// Deterministic PRNG for daily challenge seeding
function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function createRng(seed?: string): () => number {
  if (!seed) return Math.random;
  let a = hashSeed(seed) || 1;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function randNonTrivial(
  rng: () => number,
  min: number,
  max: number,
  opts?: { skipMult10?: boolean; skipMult5?: boolean; skipValues?: readonly number[] },
): number {
  const skip10 = opts?.skipMult10 ?? true;
  const skip5 = opts?.skipMult5 ?? false;
  const skipSet = opts?.skipValues ? new Set(opts.skipValues) : null;
  for (let attempt = 0; attempt < 30; attempt++) {
    const v = randInt(rng, min, max);
    if (skip10 && v % 10 === 0) continue;
    if (skip5 && v % 5 === 0) continue;
    if (skipSet?.has(v)) continue;
    return v;
  }
  return randInt(rng, min, max);
}

function pick<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)];
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyFraction(num: number, den: number): { num: number; den: number; text: string } {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  const n = num / g;
  const d = den / g;
  return { num: n, den: d, text: d === 1 ? String(n) : `${n}/${d}` };
}

function digitalRoot(n: number): number {
  let x = Math.abs(Math.round(n));
  if (x === 0) return 0;
  const mod = x % 9;
  return mod === 0 ? 9 : mod;
}

function makeIntOptions(rng: () => number, correct: number, spread = 12): string[] {
  const set = new Set<number>([correct]);
  const deltas = [
    1,
    -1,
    2,
    -2,
    10,
    -10,
    Math.max(3, Math.round(spread * 0.4)),
    -Math.max(3, Math.round(spread * 0.4)),
    Math.max(4, Math.round(spread)),
    -Math.max(4, Math.round(spread)),
  ];
  let guard = 0;
  while (set.size < 4 && guard < 40) {
    guard++;
    const d = pick(rng, deltas);
    const candidate = correct + d;
    if (correct >= 0 && candidate < 0) continue;
    set.add(candidate);
  }
  let extra = 1;
  while (set.size < 4) {
    set.add(correct + extra++);
  }
  return shuffleSkills([...set], rng).map(String);
}

function makeFractionOptions(rng: () => number, num: number, den: number): string[] {
  const correct = simplifyFraction(num, den).text;
  const set = new Set<string>([correct]);
  const tweaks = [
    [num + 1, den],
    [num - 1, den],
    [num, den + 1],
    [num + 1, den + 1],
    [num + 2, den],
    [Math.max(1, num - 2), den],
  ];
  for (const [n, d] of tweaks) {
    if (set.size >= 4) break;
    if (d <= 0) continue;
    set.add(simplifyFraction(n, d).text);
  }
  let extra = 1;
  while (set.size < 4) {
    set.add(simplifyFraction(num + extra, den + 2).text);
    extra++;
  }
  return shuffleSkills([...set], rng);
}

function makeDecimalOptions(rng: () => number, correct: number, decimals = 1): string[] {
  const fmt = (v: number) => Number(v.toFixed(decimals)).toString();
  const cStr = fmt(correct);
  const set = new Set<string>([cStr]);
  const step = decimals === 0 ? 1 : decimals === 1 ? 0.5 : 0.25;
  const candidates = [
    correct + step,
    correct - step,
    correct + step * 2,
    correct - step * 2,
    correct + step * 4,
    correct + 1,
    correct - 1,
  ];
  for (const c of candidates) {
    if (set.size >= 4) break;
    if (c < 0 && correct >= 0) continue;
    set.add(fmt(c));
  }
  return shuffleSkills([...set], rng);
}

export function generateQuestion(
  skill: Exclude<CalcSkillId, 'mix'>,
  difficulty: CalcDifficulty,
  rng: () => number,
  index: number,
): CalcQuestion {
  const id = `${skill}-${difficulty}-${index}-${Math.floor(rng() * 1e6)}`;

  switch (skill) {
    case 'addition': {
      const [lo, hi] =
        difficulty === 'easy'
          ? [17, 89]
          : difficulty === 'medium'
            ? [113, 489]
            : difficulty === 'hard'
              ? [517, 2489]
              : [2517, 8989];
      const a = randNonTrivial(rng, lo, hi);
      const b = randNonTrivial(rng, lo, hi);
      const ans = a + b;
      const roundB = Math.round(b / 10) * 10;
      const diffB = b - roundB;
      return {
        id,
        skill,
        prompt: `${a} + ${b} = ?`,
        answer: String(ans),
        numericValue: ans,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, ans, Math.max(10, Math.round(hi * 0.08))),
        trick: {
          titleEn: 'Round and compensate',
          titleHi: 'पूर्णांक बनाकर जोड़ें',
          bodyEn: 'Add the nearest multiple of 10 first, then adjust the leftover ones.',
          bodyHi: 'पहले 10 के नजदीकी गुणज को जोड़ें, फिर बाकी इकाई अंक समायोजित करें।',
          stepsEn: [
            `${a} + ${roundB} = ${a + roundB}`,
            `${a + roundB} ${diffB >= 0 ? '+' : '−'} ${Math.abs(diffB)} = ?`,
          ],
          stepsHi: [
            `${a} + ${roundB} = ${a + roundB}`,
            `${a + roundB} ${diffB >= 0 ? '+' : '−'} ${Math.abs(diffB)} = ?`,
          ],
        },
      };
    }

    case 'subtraction': {
      const [lo, hi] =
        difficulty === 'easy'
          ? [31, 119]
          : difficulty === 'medium'
            ? [147, 689]
            : difficulty === 'hard'
              ? [713, 2899]
              : [3117, 9889];
      let a = randNonTrivial(rng, lo, hi);
      const minGap =
        difficulty === 'easy' ? 12 : difficulty === 'medium' ? 45 : difficulty === 'hard' ? 180 : 650;
      let b = randNonTrivial(rng, Math.max(11, Math.floor(lo * 0.45)), Math.max(12, a - minGap));
      if (a < b) [a, b] = [b, a];
      const ans = a - b;
      const nextTen = Math.ceil(b / 10) * 10;
      const step1 = nextTen - b;
      return {
        id,
        skill,
        prompt: `${a} − ${b} = ?`,
        answer: String(ans),
        numericValue: ans,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, ans, Math.max(10, Math.round(hi * 0.08))),
        trick: {
          titleEn: 'Count up from the smaller number',
          titleHi: 'छोटी संख्या से आगे गिनें',
          bodyEn: 'Jump up to a clean multiple of 10, then add the remaining distance.',
          bodyHi: 'छोटी संख्या से 10 के गुणज तक पहुँचें, फिर बाकी अंतर जोड़ें।',
          stepsEn: [
            `${b} → ${nextTen} is +${step1}`,
            `${nextTen} → ${a} is +${a - nextTen}`,
            `Total = ${step1} + ${a - nextTen}`,
          ],
          stepsHi: [
            `${b} → ${nextTen} तक +${step1}`,
            `${nextTen} → ${a} तक +${a - nextTen}`,
            `कुल = ${step1} + ${a - nextTen}`,
          ],
        },
      };
    }

    case 'multiplication': {
      const a =
        difficulty === 'easy'
          ? randNonTrivial(rng, 12, 19, { skipValues: [10, 15] })
          : difficulty === 'medium'
            ? randNonTrivial(rng, 21, 49)
            : difficulty === 'hard'
              ? randNonTrivial(rng, 31, 89, { skipMult5: true })
              : randNonTrivial(rng, 53, 129, { skipMult5: true });
      const b =
        difficulty === 'easy'
          ? randNonTrivial(rng, 3, 9, { skipValues: [5] })
          : difficulty === 'medium'
            ? randNonTrivial(rng, 11, 19, { skipValues: [10, 15] })
            : difficulty === 'hard'
              ? randNonTrivial(rng, 21, 49, { skipMult5: true })
              : randNonTrivial(rng, 31, 97, { skipMult5: true });
      const ans = a * b;
      const bTens = Math.floor(b / 10) * 10;
      const bOnes = b - bTens;
      return {
        id,
        skill,
        prompt: `${a} × ${b} = ?`,
        answer: String(ans),
        numericValue: ans,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, ans, Math.max(10, Math.round(ans * 0.08))),
        trick: {
          titleEn: 'Split the second number',
          titleHi: 'दूसरी संख्या को बाँटें',
          bodyEn: 'Break into tens and ones, multiply separately, then add mentally.',
          bodyHi: 'दहाई और इकाई में तोड़कर अलग-अलग गुणा करें और फिर जोड़ दें।',
          stepsEn:
            bTens > 0
              ? [`${a} × ${bTens} = ${a * bTens}`, `${a} × ${bOnes} = ${a * bOnes}`, `Add them together`]
              : [`Double/halve or split ${a} into ${Math.floor(a / 10) * 10} + ${a % 10}`],
          stepsHi:
            bTens > 0
              ? [`${a} × ${bTens} = ${a * bTens}`, `${a} × ${bOnes} = ${a * bOnes}`, `दोनों को जोड़ दें`]
              : [`${a} को ${Math.floor(a / 10) * 10} + ${a % 10} में तोड़कर गुणा करें`],
        },
      };
    }

    case 'division': {
      const divisor =
        difficulty === 'easy'
          ? randNonTrivial(rng, 3, 12, { skipValues: [5, 10] })
          : difficulty === 'medium'
            ? randNonTrivial(rng, 7, 19, { skipValues: [10, 15] })
            : difficulty === 'hard'
              ? randNonTrivial(rng, 13, 29, { skipValues: [20, 25] })
              : randNonTrivial(rng, 17, 47, { skipMult5: true });
      const quotient =
        difficulty === 'easy'
          ? randNonTrivial(rng, 6, 19)
          : difficulty === 'medium'
            ? randNonTrivial(rng, 13, 49)
            : difficulty === 'hard'
              ? randNonTrivial(rng, 23, 89)
              : randNonTrivial(rng, 37, 149);
      const dividend = divisor * quotient;
      const anchor = Math.floor(quotient / 10) * 10 * divisor;
      return {
        id,
        skill,
        prompt: `${dividend} ÷ ${divisor} = ?`,
        answer: String(quotient),
        numericValue: quotient,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, quotient, Math.max(5, Math.round(quotient * 0.15))),
        trick: {
          titleEn: 'Break dividend into easy multiples',
          titleHi: 'भाज्य को आसान गुणजों में तोड़ें',
          bodyEn: 'Peel off a clean ×10 multiple of the divisor first, then divide what remains.',
          bodyHi: 'पहले भाजक का 10 वाला आसान गुणज हटाएँ, फिर बची संख्या को भाग दें।',
          stepsEn:
            anchor > 0
              ? [
                  `${dividend} = ${anchor} + ${dividend - anchor}`,
                  `${anchor} ÷ ${divisor} = ${anchor / divisor}`,
                ]
              : [`Recall ${divisor} × ? = ${dividend}`],
          stepsHi:
            anchor > 0
              ? [
                  `${dividend} = ${anchor} + ${dividend - anchor}`,
                  `${anchor} ÷ ${divisor} = ${anchor / divisor}`,
                ]
              : [`याद करें: ${divisor} × ? = ${dividend}`],
        },
      };
    }

    case 'bodmas': {
      const variant = randInt(rng, 0, difficulty === 'easy' ? 1 : 2);
      const a = randInt(rng, 4, difficulty === 'easy' ? 12 : difficulty === 'medium' ? 18 : 28);
      const b = randInt(rng, 2, difficulty === 'easy' ? 12 : 20);
      const c = randInt(rng, 2, difficulty === 'easy' ? 8 : 15);
      let prompt = '';
      let ans = 0;
      let stepsEn: string[] = [];
      let stepsHi: string[] = [];

      if (variant === 0) {
        prompt = `(${a} + ${b}) × ${c} = ?`;
        ans = (a + b) * c;
        stepsEn = [`${a} + ${b} = ${a + b}`, `${a + b} × ${c} = ?`];
        stepsHi = [`${a} + ${b} = ${a + b}`, `${a + b} × ${c} = ?`];
      } else if (variant === 1) {
        const d = randInt(rng, 2, 12);
        prompt = `${a} + ${b} × ${c} − ${d} = ?`;
        ans = a + b * c - d;
        stepsEn = [`${b} × ${c} = ${b * c}`, `${a} + ${b * c} − ${d} = ?`];
        stepsHi = [`${b} × ${c} = ${b * c}`, `${a} + ${b * c} − ${d} = ?`];
      } else {
        const q = randInt(rng, 3, 14);
        const div = randInt(rng, 2, 9);
        const prod = q * div;
        prompt = `(${prod} ÷ ${div}) + ${b} × ${c} = ?`;
        ans = q + b * c;
        stepsEn = [`${prod} ÷ ${div} = ${q}`, `${b} × ${c} = ${b * c}`, `${q} + ${b * c} = ?`];
        stepsHi = [`${prod} ÷ ${div} = ${q}`, `${b} × ${c} = ${b * c}`, `${q} + ${b * c} = ?`];
      }

      return {
        id,
        skill,
        prompt,
        answer: String(ans),
        numericValue: ans,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, ans, Math.max(8, Math.round(Math.abs(ans) * 0.12))),
        trick: {
          titleEn: 'Clear brackets and × ÷ blocks first',
          titleHi: 'पहले कोष्ठक और × ÷ हल करें',
          bodyEn: 'Finish every bracket and × or ÷ block, then do one pass of + and −.',
          bodyHi: 'पहले हर कोष्ठक और गुणा/भाग ब्लॉक पूरा करें, फिर अंत में जोड़ और घटाव करें।',
          stepsEn,
          stepsHi,
        },
      };
    }

    case 'squares': {
      const n =
        difficulty === 'easy'
          ? randNonTrivial(rng, 11, 24, { skipValues: [20] })
          : difficulty === 'medium'
            ? randNonTrivial(rng, 26, 49)
            : difficulty === 'hard'
              ? randNonTrivial(rng, 51, 89)
              : randNonTrivial(rng, 91, 149);
      const ans = n * n;
      const near50 = n >= 26 && n <= 74;
      const d = n - 50;
      const endsIn5 = n % 10 === 5;
      const ten = Math.floor(n / 10);
      return {
        id,
        skill,
        prompt: `${n}² = ?`,
        answer: String(ans),
        numericValue: ans,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, ans, Math.max(15, Math.round(ans * 0.06))),
        trick: endsIn5
          ? {
              titleEn: 'Numbers ending in 5',
              titleHi: '5 से समाप्त होने वाली संख्याएँ',
              bodyEn: 'Multiply the tens part by the next integer, then append 25.',
              bodyHi: 'दहाई के अंक को अगली संख्या से गुणा करें और अंत में 25 लिख दें।',
              stepsEn: [`${ten} × ${ten + 1} = ${ten * (ten + 1)}`, `Append 25 → ${ten * (ten + 1)}25`],
              stepsHi: [`${ten} × ${ten + 1} = ${ten * (ten + 1)}`, `अंत में 25 लगाएँ → ${ten * (ten + 1)}25`],
            }
          : near50
            ? {
                titleEn: 'Base 50 shortcut',
                titleHi: 'आधार 50 शॉर्टकट',
                bodyEn: 'Measure distance d from 50: use (25 + d) followed by d² (2 digits).',
                bodyHi: '50 से अंतर d निकालें: आगे (25 + d) और पीछे d² (दो अंकों में) रखें।',
                stepsEn: [`d = ${n} − 50 = ${d}`, `25 + (${d}) = ${25 + d}, d² = ${d * d}`],
                stepsHi: [`d = ${n} − 50 = ${d}`, `25 + (${d}) = ${25 + d}, d² = ${d * d}`],
              }
            : {
                titleEn: 'Use (a + b)² = a² + 2ab + b²',
                titleHi: '(a + b)² सूत्र का उपयोग करें',
                bodyEn: 'Split into a round base plus remainder to compute cleanly in 3 seconds.',
                bodyHi: 'पूर्णांक आधार और शेष में तोड़कर मानसिक रूप से हल करें।',
                stepsEn: [
                  `${ten * 10}² = ${ten * 10 * ten * 10}`,
                  `2 × ${ten * 10} × ${n % 10} + ${n % 10}² = ${2 * ten * 10 * (n % 10) + (n % 10) ** 2}`,
                ],
                stepsHi: [
                  `${ten * 10}² = ${ten * 10 * ten * 10}`,
                  `2 × ${ten * 10} × ${n % 10} + ${n % 10}² = ${2 * ten * 10 * (n % 10) + (n % 10) ** 2}`,
                ],
              },
      };
    }

    case 'percentage': {
      const easyPcts = [5, 10, 15, 20, 25, 40, 75];
      const medPcts = [12, 16, 18, 24, 35, 45, 55, 65, 85];
      const hardPcts = [12.5, 17.5, 22, 27.5, 37.5, 62.5, 87.5];
      const expPcts = [17.5, 22.5, 27.5, 33.3, 44, 57.5, 62.5, 87.5];

      const pct =
        difficulty === 'easy'
          ? pick(rng, easyPcts)
          : difficulty === 'medium'
            ? pick(rng, medPcts)
            : difficulty === 'hard'
              ? pick(rng, hardPcts)
              : pick(rng, expPcts);

      let base = 0;
      if (pct === 12.5 || pct === 37.5 || pct === 62.5 || pct === 87.5) {
        base = randInt(rng, 2, difficulty === 'expert' ? 40 : 20) * 8 * (difficulty === 'easy' ? 1 : 2);
      } else if (pct === 33.3) {
        base = randInt(rng, 4, 30) * 3;
      } else if (pct === 17.5 || pct === 27.5) {
        base = randInt(rng, 2, 18) * 40;
      } else {
        base = randInt(rng, 2, difficulty === 'easy' ? 12 : difficulty === 'medium' ? 24 : 45) * 20;
      }

      const raw = pct === 33.3 ? base / 3 : (pct * base) / 100;
      const ans = Math.round(raw * 100) / 100;
      const promptPct = pct === 33.3 ? '33⅓' : String(pct);
      return {
        id,
        skill,
        prompt: `${promptPct}% of ${base} = ?`,
        answer: String(ans),
        numericValue: ans,
        answerFormat: Number.isInteger(ans) ? 'integer' : 'decimal',
        placeholder: 'Answer',
        options: Number.isInteger(ans)
          ? makeIntOptions(rng, ans, Math.max(5, Math.round(ans * 0.12)))
          : makeDecimalOptions(rng, ans, 1),
        trick: {
          titleEn: 'Use fraction equivalents or 10% splits',
          titleHi: 'भिन्न समतुल्य या 10% विभाजन',
          bodyEn: '12.5% = 1/8, 25% = 1/4, 37.5% = 3/8, 33⅓% = 1/3, or combine 10%, 5% and 1% chunks.',
          bodyHi: '12.5% = 1/8, 25% = 1/4, 37.5% = 3/8, 33⅓% = 1/3, या 10%, 5% और 1% के हिस्से जोड़ें।',
          stepsEn: [`10% of ${base} = ${base / 10}`, `Scale directly to ${promptPct}%`],
          stepsHi: [`${base} का 10% = ${base / 10}`, `इसी से ${promptPct}% निकालें`],
        },
      };
    }

    case 'fractions': {
      const dens =
        difficulty === 'easy'
          ? [3, 4, 5, 6]
          : difficulty === 'medium'
            ? [5, 6, 7, 8, 9]
            : difficulty === 'hard'
              ? [6, 7, 8, 9, 11, 12]
              : [7, 8, 9, 11, 12, 13, 15];
      let d1 = pick(rng, dens);
      let d2 = pick(rng, dens);
      let n1 = randInt(rng, 1, d1 - 1);
      let n2 = randInt(rng, 1, d2 - 1);
      const isAdd = rng() > 0.45;
      let resNum = isAdd ? n1 * d2 + n2 * d1 : n1 * d2 - n2 * d1;
      const resDen = d1 * d2;
      if (!isAdd && resNum <= 0) {
        // swap so result stays positive for rapid drills
        [n1, n2] = [n2, n1];
        [d1, d2] = [d2, d1];
        resNum = n1 * d2 - n2 * d1;
        if (resNum === 0) {
          n1 = d1 - 1;
          resNum = n1 * d2 - n2 * d1;
        }
      }
      const simp = simplifyFraction(resNum, resDen);
      const op = isAdd ? '+' : '−';
      return {
        id,
        skill,
        prompt: `${n1}/${d1} ${op} ${n2}/${d2} = ?`,
        answer: simp.text,
        numericValue: simp.num / simp.den,
        answerFormat: simp.den === 1 ? 'integer' : 'fraction',
        placeholder: 'e.g. 3/4',
        options: makeFractionOptions(rng, simp.num, simp.den),
        trick: {
          titleEn: 'Butterfly cross-multiply & reduce',
          titleHi: 'क्रॉस गुणा करें और सरल करें',
          bodyEn: 'Compute (ad ± bc) / bd, then divide numerator and denominator by their GCD.',
          bodyHi: '(ad ± bc) / bd निकालें और फिर अंश व हर को उनके महत्तम समापवर्तक से भाग दें।',
          stepsEn: [
            `Numerator: (${n1}×${d2}) ${op} (${n2}×${d1}) = ${resNum}`,
            `Denominator: ${d1}×${d2} = ${resDen} → simplify`,
          ],
          stepsHi: [
            `अंश: (${n1}×${d2}) ${op} (${n2}×${d1}) = ${resNum}`,
            `हर: ${d1}×${d2} = ${resDen} → सरल रूप लिखें`,
          ],
        },
      };
    }

    case 'ratio-decimal-percent': {
      const TIER_RATIOS: Record<CalcDifficulty, [number, number][]> = {
        easy: [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10]],
        medium: [[1, 8], [3, 8], [5, 8], [7, 8], [1, 3], [2, 3], [1, 6], [5, 6], [1, 20], [3, 20], [7, 20], [9, 20], [11, 20], [13, 20], [17, 20], [19, 20]],
        hard: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7], [6, 7], [1, 9], [2, 9], [4, 9], [5, 9], [7, 9], [8, 9], [1, 11], [2, 11], [3, 11], [4, 11], [5, 11], [1, 12], [5, 12], [7, 12], [11, 12]],
        expert: [[1, 13], [2, 13], [3, 13], [1, 14], [3, 14], [5, 14], [1, 15], [2, 15], [4, 15], [7, 15], [1, 16], [3, 16], [5, 16], [7, 16], [9, 16], [11, 16], [13, 16], [15, 16], [1, 17], [1, 18], [1, 19], [3, 25], [7, 25], [11, 25], [13, 25], [17, 25], [19, 25], [23, 25]],
      };
      const [rawN, rawD] = pick(rng, TIER_RATIOS[difficulty]);
      const simp = simplifyFraction(rawN, rawD);
      const n = simp.num;
      const d = simp.den;
      const decVal = Number((n / d).toFixed(4));
      const decStr = decVal.toString();
      const pctVal = Number(((n / d) * 100).toFixed(2));
      const pctStr = pctVal.toString();
      const ratioStr = `${n}:${d}`;
      const mode = randInt(rng, 0, 5); // 6 conversion directions

      const makeRatioOptions = (cn: number, cd: number): string[] => {
        const set = new Set<string>([`${cn}:${cd}`]);
        const candidates: [number, number][] = [
          [cd - cn, cd],
          [cn + 1, cd],
          [Math.max(1, cn - 1), cd],
          [cn, cd + 1],
          [cn, Math.max(cn + 1, cd - 1)],
          [cn + 1, cd + 2],
          [Math.max(1, cn - 1), cd + 1],
        ];
        for (const [a, b] of candidates) {
          if (set.size >= 4) break;
          if (a <= 0 || b <= 0) continue;
          const r = simplifyFraction(a, b);
          if (r.num === cn && r.den === cd) continue;
          set.add(`${r.num}:${r.den}`);
        }
        return shuffleSkills(Array.from(set), rng);
      };

      const trickEn = `Core anchor: ${ratioStr} = ${decStr} = ${pctStr}%`;
      const trickHi = `मुख्य सूत्र: ${ratioStr} = ${decStr} = ${pctStr}%`;

      if (mode === 0) {
        return {
          id,
          skill: 'ratio-decimal-percent',
          prompt: `Convert ratio ${ratioStr} to % = ?%`,
          answer: pctStr,
          numericValue: pctVal,
          answerFormat: Number.isInteger(pctVal) ? 'integer' : 'decimal',
          placeholder: Number.isInteger(pctVal) ? 'e.g. 37' : 'e.g. 37.5',
          options: makeDecimalOptions(rng, pctVal, Number.isInteger(pctVal) ? 0 : (pctStr.split('.')[1]?.length === 2 ? 2 : 1)),
          trick: {
            titleEn: 'Multiply the fraction by 100',
            titleHi: 'भिन्न को 100 से गुणा करें',
            bodyEn: trickEn,
            bodyHi: trickHi,
            stepsEn: [`1/${d} = ${Number((100 / d).toFixed(2))}%`, `${n} × ${Number((100 / d).toFixed(2))}% = ${pctStr}%`],
            stepsHi: [`1/${d} = ${Number((100 / d).toFixed(2))}%`, `${n} × ${Number((100 / d).toFixed(2))}% = ${pctStr}%`],
          },
        };
      } else if (mode === 1) {
        return {
          id,
          skill: 'ratio-decimal-percent',
          prompt: `Convert ratio ${ratioStr} to decimal = ?`,
          answer: decStr,
          numericValue: decVal,
          answerFormat: 'decimal',
          placeholder: 'e.g. 0.375',
          options: makeDecimalOptions(rng, decVal, Math.min(4, decStr.split('.')[1]?.length || 2)),
          trick: {
            titleEn: 'Use unit fraction decimal anchor',
            titleHi: 'इकाई भिन्न के दशमलव मान का उपयोग करें',
            bodyEn: trickEn,
            bodyHi: trickHi,
            stepsEn: [`1/${d} ≈ ${Number((1 / d).toFixed(4))}`, `${n} × ${Number((1 / d).toFixed(4))} = ${decStr}`],
            stepsHi: [`1/${d} ≈ ${Number((1 / d).toFixed(4))}`, `${n} × ${Number((1 / d).toFixed(4))} = ${decStr}`],
          },
        };
      } else if (mode === 2) {
        return {
          id,
          skill: 'ratio-decimal-percent',
          prompt: `Convert decimal ${decStr} to % = ?%`,
          answer: pctStr,
          numericValue: pctVal,
          answerFormat: Number.isInteger(pctVal) ? 'integer' : 'decimal',
          placeholder: Number.isInteger(pctVal) ? 'e.g. 60' : 'e.g. 37.5',
          options: makeDecimalOptions(rng, pctVal, Number.isInteger(pctVal) ? 0 : (pctStr.split('.')[1]?.length === 2 ? 2 : 1)),
          trick: {
            titleEn: 'Shift decimal 2 places right',
            titleHi: 'दशमलव को 2 स्थान दाईं ओर खिसकाएँ',
            bodyEn: trickEn,
            bodyHi: trickHi,
            stepsEn: [`${decStr} × 100 = ${pctStr}%`, `Same as ratio ${ratioStr}`],
            stepsHi: [`${decStr} × 100 = ${pctStr}%`, `अनुपात रूप: ${ratioStr}`],
          },
        };
      } else if (mode === 3) {
        return {
          id,
          skill: 'ratio-decimal-percent',
          prompt: `Convert ${pctStr}% to decimal = ?`,
          answer: decStr,
          numericValue: decVal,
          answerFormat: 'decimal',
          placeholder: 'e.g. 0.375',
          options: makeDecimalOptions(rng, decVal, Math.min(4, decStr.split('.')[1]?.length || 2)),
          trick: {
            titleEn: 'Shift decimal 2 places left',
            titleHi: 'दशमलव को 2 स्थान बाईं ओर खिसकाएँ',
            bodyEn: trickEn,
            bodyHi: trickHi,
            stepsEn: [`${pctStr}% ÷ 100 = ${decStr}`, `Same as ratio ${ratioStr}`],
            stepsHi: [`${pctStr}% ÷ 100 = ${decStr}`, `अनुपात रूप: ${ratioStr}`],
          },
        };
      } else if (mode === 4) {
        return {
          id,
          skill: 'ratio-decimal-percent',
          prompt: `Convert ${pctStr}% to simplest ratio (a:b)`,
          answer: ratioStr,
          numericValue: n / d,
          answerFormat: 'fraction',
          placeholder: 'e.g. 3:8',
          options: makeRatioOptions(n, d),
          trick: {
            titleEn: 'Recognize the CET fraction family',
            titleHi: 'मानक CET भिन्न परिवार को पहचानें',
            bodyEn: trickEn,
            bodyHi: trickHi,
            stepsEn: [`${pctStr}% ≈ ${n}/${d}`, `Ratio = ${ratioStr}`],
            stepsHi: [`${pctStr}% ≈ ${n}/${d}`, `अनुपात = ${ratioStr}`],
          },
        };
      } else {
        return {
          id,
          skill: 'ratio-decimal-percent',
          prompt: `Convert decimal ${decStr} to simplest ratio (a:b)`,
          answer: ratioStr,
          numericValue: n / d,
          answerFormat: 'fraction',
          placeholder: 'e.g. 3:8',
          options: makeRatioOptions(n, d),
          trick: {
            titleEn: 'Map decimal to exact reduced ratio',
            titleHi: 'दशमलव को सरलतम अनुपात में बदलें',
            bodyEn: trickEn,
            bodyHi: trickHi,
            stepsEn: [`${decStr} = ${pctStr}%`, `Reduced ratio = ${ratioStr}`],
            stepsHi: [`${decStr} = ${pctStr}%`, `सरलतम अनुपात = ${ratioStr}`],
          },
        };
      }
    }

    case 'digital-sum': {
      const n =
        difficulty === 'easy'
          ? randInt(rng, 24, 999)
          : difficulty === 'medium'
            ? randInt(rng, 1250, 99999)
            : difficulty === 'hard'
              ? randInt(rng, 120000, 9999999)
              : randInt(rng, 1234567, 99999999);
      const ans = digitalRoot(n);
      const digits = String(n).split('').map(Number);
      const sum = digits.reduce((s, d) => s + d, 0);
      return {
        id,
        skill,
        prompt: `Digital Sum(${n}) = ?`,
        answer: String(ans),
        numericValue: ans,
        answerFormat: 'integer',
        placeholder: '1–9',
        options:
          makeIntOptions(rng, ans, 4).filter((x) => Number(x) >= 1 && Number(x) <= 9).length === 4
            ? makeIntOptions(rng, ans, 4)
            : ['1', '2', '3', '4', '5', '6', '7', '8', '9']
                .filter((x) => x !== String(ans))
                .sort(() => rng() - 0.5)
                .slice(0, 3)
                .concat(String(ans))
                .sort(() => rng() - 0.5),
        trick: {
          titleEn: 'Cast out 9s immediately',
          titleHi: '9 और 9 के जोड़ों को तुरंत हटाएँ',
          bodyEn:
            'Ignore any digit 9 or pairs summing to 9; whatever remains (mod 9, or 9 if 0) is the digital sum.',
          bodyHi: 'किसी भी 9 या जिनका योग 9 हो उन्हें छोड़ दें; बाकी अंकों का योग ही डिजिटल सम है।',
          stepsEn: [`Digits sum to ${sum}`, `${sum} → digital sum`],
          stepsHi: [`अंकों का योग = ${sum}`, `${sum} → एकल अंक में बदलें`],
        },
      };
    }

    case 'cubes': {
      const n =
        difficulty === 'easy'
          ? randInt(rng, 3, 10)
          : difficulty === 'medium'
            ? randInt(rng, 11, 16)
            : difficulty === 'hard'
              ? randInt(rng, 17, 23)
              : randInt(rng, 24, 32);
      const ans = n * n * n;
      return {
        id,
        skill,
        prompt: `${n}³ = ?`,
        answer: String(ans),
        numericValue: ans,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, ans, Math.max(20, Math.round(ans * 0.08))),
        trick: {
          titleEn: 'Multiply square by the number',
          titleHi: 'वर्ग को संख्या से गुणा करें',
          bodyEn: 'Recall n² instantly, then multiply by n using tens + ones splitting.',
          bodyHi: 'पहले n² याद करें, फिर उसे n से गुणा करें (दहाई और इकाई बाँटकर)।',
          stepsEn: [`${n}² = ${n * n}`, `${n * n} × ${n} = ?`],
          stepsHi: [`${n}² = ${n * n}`, `${n * n} × ${n} = ?`],
        },
      };
    }

    case 'tables': {
      const base =
        difficulty === 'easy'
          ? randNonTrivial(rng, 11, 16)
          : difficulty === 'medium'
            ? randNonTrivial(rng, 17, 22)
            : difficulty === 'hard'
              ? randNonTrivial(rng, 23, 31)
              : randNonTrivial(rng, 32, 49);
      const mult =
        difficulty === 'easy'
          ? randNonTrivial(rng, 3, 9, { skipValues: [5] })
          : difficulty === 'medium'
            ? randNonTrivial(rng, 4, 9, { skipValues: [5] })
            : randInt(rng, 6, 9);
      const ans = base * mult;
      return {
        id,
        skill,
        prompt: `${base} × ${mult} = ?`,
        answer: String(ans),
        numericValue: ans,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, ans, Math.max(6, Math.round(base * 0.8))),
        trick: {
          titleEn: 'Anchor at ×5 or ×10',
          titleHi: '×5 या ×10 से गणना करें',
          bodyEn: 'For ×9 do ×10 − n; for ×8 do ×10 − 2n; for ×6 do ×5 + n.',
          bodyHi: '×9 के लिए ×10 − n; ×8 के लिए ×10 − 2n; ×6 के लिए ×5 + n करें।',
          stepsEn: [`${base} × 10 = ${base * 10}`, `Adjust by ${10 - mult} × ${base}`],
          stepsHi: [`${base} × 10 = ${base * 10}`, `${10 - mult} × ${base} समायोजित करें`],
        },
      };
    }

    case 'square-roots': {
      const root =
        difficulty === 'easy'
          ? randNonTrivial(rng, 9, 24)
          : difficulty === 'medium'
            ? randNonTrivial(rng, 26, 49)
            : difficulty === 'hard'
              ? randNonTrivial(rng, 51, 79)
              : randNonTrivial(rng, 81, 129);
      const sq = root * root;
      const last = sq % 10;
      const pairLead = Math.floor(sq / 100);
      return {
        id,
        skill,
        prompt: `√${sq} = ?`,
        answer: String(root),
        numericValue: root,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, root, 5),
        trick: {
          titleEn: 'Split last 2 digits & match unit digit',
          titleHi: 'आखिरी 2 अंक अलग करें',
          bodyEn:
            'Strip the last two digits to find the tens digit; use the unit digit to narrow to 2 options.',
          bodyHi: 'आखिरी 2 अंक हटाकर दहाई निकालें और इकाई अंक से सही विकल्प चुनें।',
          stepsEn: [
            `Leading part: ${pairLead} → tens digit ${Math.floor(root / 10)}`,
            `Ends in ${last} → check unit digit`,
          ],
          stepsHi: [
            `आगे का हिस्सा: ${pairLead} → दहाई अंक ${Math.floor(root / 10)}`,
            `इकाई अंक ${last} से मिलान करें`,
          ],
        },
      };
    }

    case 'cube-roots': {
      const root =
        difficulty === 'easy'
          ? randInt(rng, 4, 12)
          : difficulty === 'medium'
            ? randInt(rng, 13, 24)
            : difficulty === 'hard'
              ? randInt(rng, 25, 45)
              : randInt(rng, 46, 89);
      const cb = root * root * root;
      const lastDigit = cb % 10;
      const lead = Math.floor(cb / 1000);
      return {
        id,
        skill,
        prompt: `∛${cb} = ?`,
        answer: String(root),
        numericValue: root,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, root, 4),
        trick: {
          titleEn: 'Strip last 3 digits & flip 2↔8, 3↔7',
          titleHi: 'आखिरी 3 अंक हटाएँ (2↔8, 3↔7)',
          bodyEn:
            'Every cube root has a unique last digit! Strip 3 digits and take the floor cube root of the front.',
          bodyHi: 'हर घनमूल का इकाई अंक अद्वितीय होता है: 2↔8, 3↔7, बाकी समान रहते हैं।',
          stepsEn: [
            `Front part: ${lead} → tens digit ${Math.floor(root / 10)}`,
            `Last digit ${lastDigit} maps uniquely to ${root % 10}`,
          ],
          stepsHi: [
            `आगे का हिस्सा: ${lead} → दहाई अंक ${Math.floor(root / 10)}`,
            `अंतिम अंक ${lastDigit} से इकाई अंक ${root % 10} मिलता है`,
          ],
        },
      };
    }

    case 'exponents': {
      const pairs: [number, number][] =
        difficulty === 'easy'
          ? [
              [2, 3],
              [2, 4],
              [2, 5],
              [3, 2],
              [3, 3],
              [4, 2],
              [5, 2],
              [6, 2],
              [7, 2],
            ]
          : difficulty === 'medium'
            ? [
                [2, 6],
                [2, 7],
                [2, 8],
                [3, 4],
                [4, 3],
                [5, 3],
                [6, 3],
                [7, 3],
              ]
            : [
                [2, 9],
                [2, 10],
                [2, 11],
                [3, 5],
                [4, 4],
                [5, 4],
                [3, 6],
                [2, 12],
              ];
      const [base, exp] = pick(rng, pairs);
      const ans = Math.pow(base, exp);
      return {
        id,
        skill,
        prompt: `${base}^${exp} = ?`,
        answer: String(ans),
        numericValue: ans,
        answerFormat: 'integer',
        placeholder: 'Answer',
        options: makeIntOptions(rng, ans, Math.max(8, Math.round(ans * 0.15))),
        trick: {
          titleEn: 'Half-power doubling',
          titleHi: 'आधी घात का वर्ग करें',
          bodyEn: 'Square smaller anchor powers instead of multiplying one step at a time.',
          bodyHi: 'एक-एक बार गुणा करने के बजाय छोटी ज्ञात घातों का वर्ग करें।',
          stepsEn:
            exp % 2 === 0
              ? [
                  `${base}^${exp / 2} = ${Math.pow(base, exp / 2)}`,
                  `Square it: (${Math.pow(base, exp / 2)})²`,
                ]
              : [`${base}^${exp - 1} = ${Math.pow(base, exp - 1)}`, `Multiply by ${base}`],
          stepsHi:
            exp % 2 === 0
              ? [`${base}^${exp / 2} = ${Math.pow(base, exp / 2)}`, `इसका वर्ग करें`]
              : [`${base}^${exp - 1} = ${Math.pow(base, exp - 1)}`, `इसे ${base} से गुणा करें`],
        },
      };
    }

    case 'di-calculation': {
      const mode = randInt(rng, 0, difficulty === 'easy' ? 2 : 4);
      if (mode === 3 || mode === 4) {
        const pct = pick(rng, [12, 16, 20, 24, 25, 32, 36, 40, 48]);
        const base = randInt(rng, 5, 40) * 100;
        const end = (base * (100 - pct)) / 100;
        const add = pick(rng, [10, 15, 20, 25, 30, 35]);
        const joined = (base * (100 + add)) / 100;
        const correct = mode === 3 ? base : joined - end;
        return {
          id,
          skill,
          prompt:
            mode === 3
              ? `After a ${pct}% fall, output is ${end} units. Original output?`
              : `Two outlets each sold ${base} units last year. A grew ${add}% and B fell ${pct}%. How many more units did A sell than B this year?`,
          answer: String(correct),
          numericValue: correct,
          answerFormat: 'integer',
          placeholder: 'Units',
          options: makeIntOptions(rng, correct, 50),
          trick: {
            titleEn: 'Identify the base',
            titleHi: 'आधार पहचानें',
            bodyEn:
              mode === 3
                ? 'Divide the final value by the fraction retained.'
                : 'The initial values match. Add the opposite percentage moves to find the gap.',
            bodyHi: mode === 3 ? 'बचे हुए प्रतिशत से मूल मान निकालें।' : 'आधार समान है। वृद्धि और कमी के प्रतिशत जोड़ें।',
            stepsEn: [
              mode === 3
                ? `${end} × 100 ÷ ${100 - pct} = ${base}`
                : `${base} × (${add} + ${pct}) ÷ 100 = ${correct}`,
            ],
            stepsHi: [
              mode === 3 ? `${end} × 100 ÷ ${100 - pct} = ${base}` : `${joined} − ${end} = ${correct}`,
            ],
          },
        };
      }
      if (mode === 0) {
        // % change
        const oldVal = randInt(rng, 2, 16) * 25;
        const pct =
          difficulty === 'easy'
            ? pick(rng, [10, 20, 25, 40, 50, 75])
            : difficulty === 'medium'
              ? pick(rng, [12, 16, 24, 32, 36, 48, 60])
              : pick(rng, [12, 16, 18, 24, 28, 36, 44, 64, 84]);
        const newVal = oldVal + (oldVal * pct) / 100;
        return {
          id,
          skill,
          prompt: `% increase: ${oldVal} → ${newVal} = ?%`,
          answer: String(pct),
          numericValue: pct,
          answerFormat: 'integer',
          placeholder: 'e.g. 25',
          options: makeIntOptions(rng, pct, 10),
          trick: {
            titleEn: 'Difference ÷ Original × 100',
            titleHi: '(अंतर ÷ मूल मान) × 100',
            bodyEn: 'Always divide by the starting value, never the final value.',
            bodyHi: 'हमेशा प्रारंभिक मान से भाग दें, अंतिम मान से नहीं।',
            stepsEn: [
              `Change = ${newVal} − ${oldVal} = ${newVal - oldVal}`,
              `${newVal - oldVal} / ${oldVal} × 100`,
            ],
            stepsHi: [
              `अंतर = ${newVal} − ${oldVal} = ${newVal - oldVal}`,
              `${newVal - oldVal} / ${oldVal} × 100`,
            ],
          },
        };
      } else if (mode === 1) {
        // Quick average
        const count = 4;
        const base = randInt(rng, 30, difficulty === 'easy' ? 70 : 180);
        const offsets = [-6, -2, 4, 8];
        const nums = offsets.map((o) => base + o + randInt(rng, -1, 1) * 4);
        const sum = nums.reduce((a, b) => a + b, 0);
        const exactAvg = sum / count;
        return {
          id,
          skill,
          prompt: `Avg(${nums.join(', ')}) = ?`,
          answer: Number.isInteger(exactAvg) ? String(exactAvg) : exactAvg.toFixed(1),
          numericValue: exactAvg,
          answerFormat: Number.isInteger(exactAvg) ? 'integer' : 'decimal',
          placeholder: 'Answer',
          options: makeDecimalOptions(rng, exactAvg, Number.isInteger(exactAvg) ? 0 : 1),
          trick: {
            titleEn: 'Assumed mean shortcut',
            titleHi: 'कल्पित माध्य शॉर्टकट',
            bodyEn: 'Pick the middle value as an anchor, sum the deviations, and divide by 4.',
            bodyHi: 'बीच की एक संख्या को आधार मानें, अंतर जोड़ें और 4 से भाग दें।',
            stepsEn: [`Anchor at ${base}`, `Sum = ${sum}, divide by ${count}`],
            stepsHi: [`${base} को आधार मानें`, `कुल योग = ${sum}, 4 से भाग दें`],
          },
        };
      } else {
        // Ratio share
        const r1 = randInt(rng, 2, 7);
        const r2 = randInt(rng, 2, 7);
        const k = randInt(rng, 5, difficulty === 'easy' ? 15 : 40);
        const total = (r1 + r2) * k;
        const ans = r1 * k;
        return {
          id,
          skill,
          prompt: `Share of ${r1} in ${r1}:${r2} of ${total} = ?`,
          answer: String(ans),
          numericValue: ans,
          answerFormat: 'integer',
          placeholder: 'Answer',
          options: makeIntOptions(rng, ans, Math.max(8, Math.round(k * 0.8))),
          trick: {
            titleEn: 'Find 1 unit first',
            titleHi: 'पहले 1 इकाई का मान निकालें',
            bodyEn: 'Divide the total by the sum of ratio parts, then multiply by the target part.',
            bodyHi: 'कुल मान को अनुपात के योग से भाग दें, फिर वांछित हिस्से से गुणा करें।',
            stepsEn: [`${r1} + ${r2} = ${r1 + r2} parts`, `1 part = ${total} ÷ ${r1 + r2} = ${k}`],
            stepsHi: [`${r1} + ${r2} = ${r1 + r2} भाग`, `1 भाग = ${total} ÷ ${r1 + r2} = ${k}`],
          },
        };
      }
    }
  }
}

function shuffleSkills<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Progressive AIR 1 MAH MBA CET session generator:
 * - Balanced round-robin across selected skills (no clustering).
 * - Deduplicates exact prompts within a session.
 * - Daily/mix seeded sessions ramp progressively: 20% Warm-up → 40% CET Standard → 25% 99.5%+ile → 15% AIR 1 Tier.
 */
export function generateSessionQuestions(config: {
  skill: CalcSkillId;
  topics?: Exclude<CalcSkillId, 'mix'>[];
  difficulty: CalcDifficulty;
  count: number;
  seed?: string;
}): CalcQuestion[] {
  const rng = createRng(config.seed);
  const pool: Exclude<CalcSkillId, 'mix'>[] =
    config.skill === 'mix'
      ? config.topics && config.topics.length > 0
        ? config.topics
        : [
            'addition',
            'subtraction',
            'multiplication',
            'division',
            'bodmas',
            'squares',
            'percentage',
            'fractions',
            'ratio-decimal-percent',
            'tables',
            'di-calculation',
          ]
      : [config.skill];

  const skillOrder: Exclude<CalcSkillId, 'mix'>[] = [];
  while (skillOrder.length < config.count) {
    skillOrder.push(...shuffleSkills(pool, rng));
  }

  const useRamp = Boolean(config.seed && config.skill === 'mix');
  const getTier = (i: number): CalcDifficulty => {
    if (!useRamp) return config.difficulty;
    const ratio = config.count <= 1 ? 0.5 : i / config.count;
    if (ratio < 0.2) return 'easy';
    if (ratio < 0.6) return 'medium';
    if (ratio < 0.85) return 'hard';
    return 'expert';
  };

  const questions: CalcQuestion[] = [];
  const seenPrompts = new Set<string>();
  for (let i = 0; i < config.count; i++) {
    const chosen = skillOrder[i];
    const diff = getTier(i);
    let q = generateQuestion(chosen, diff, rng, i);
    for (let attempt = 0; attempt < 12 && seenPrompts.has(q.prompt); attempt++) {
      q = generateQuestion(chosen, diff, rng, i);
    }
    seenPrompts.add(q.prompt);
    questions.push(q);
  }
  return questions;
}

export function parseAnswer(input: string): number | null {
  const clean = input
    .trim()
    .replace(/\s*\/\s*/g, '/')
    .replace(/\s*%$/, '');
  if (!clean) return null;
  if (clean.includes('/') || clean.includes(':')) {
    const parts = clean.split(/[/:]/);
    if (parts.length !== 2 || !parts.every((p) => /^[+-]?\d+$/.test(p))) return null;
    const n = Number(parts[0]);
    const d = Number(parts[1]);
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return null;
    return n / d;
  }
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(clean)) return null;
  const v = Number(clean);
  return Number.isFinite(v) ? v : null;
}

export function checkAnswer(userInput: string, q: CalcQuestion): boolean {
  if (userInput.trim().endsWith('%') && !q.prompt?.endsWith('?%')) return false;
  const val = parseAnswer(userInput);
  if (val === null) return false;
  // Equivalent fractions are accepted. Nearby rational distractors must stay distinct.
  return Math.abs(val - q.numericValue) < 1e-9;
}

export const DEFAULT_CALC_STORE: CalcPracticeStore = {
  skills: {},
  sessions: [],
  dailyBest: {},
  streakDays: 0,
  lastPracticeDate: '',
};

export function loadCalcStore(profile: string): CalcPracticeStore {
  try {
    const raw = storage.getItem(`prepatlas.calc-practice.${profile}`);
    if (!raw) return structuredClone(DEFAULT_CALC_STORE);
    const parsed = JSON.parse(raw);
    return { ...structuredClone(DEFAULT_CALC_STORE), ...parsed };
  } catch {
    return structuredClone(DEFAULT_CALC_STORE);
  }
}

export function saveCalcStore(profile: string, store: CalcPracticeStore) {
  try {
    storage.setItem(`prepatlas.calc-practice.${profile}`, JSON.stringify(store));
  } catch {
    // Ignore storage quota failures gracefully
  }
}

export function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0.0s';
  if (sec < 60) return `${sec.toFixed(1)}s`;
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const QUICK_TRICKS_LIBRARY: {
  id: string;
  skill: Exclude<CalcSkillId, 'mix'>;
  titleEn: string;
  titleHi: string;
  formula: string;
  summaryEn: string;
  summaryHi: string;
  exampleEn: string;
}[] = [
  {
    id: 'add-round',
    skill: 'addition',
    titleEn: 'Round & Compensate',
    titleHi: 'पूर्णांक बनाकर जोड़ना',
    formula: 'a + 98 = (a + 100) − 2',
    summaryEn: 'Jump to the nearest multiple of 10 or 100, then subtract the overshoot.',
    summaryHi: 'नजदीकी 10 या 100 के गुणज को जोड़ें, फिर अतिरिक्त मान घटा दें।',
    exampleEn: '247 + 98 = 347 − 2 = 345',
  },
  {
    id: 'sub-complement',
    skill: 'subtraction',
    titleEn: 'Count Up to Clean Tens',
    titleHi: 'आगे गिनकर घटाना',
    formula: 'a − b = (next 10 − b) + (a − next 10)',
    summaryEn: 'Avoid mental borrowing by counting upward from the smaller number.',
    summaryHi: 'उधार लेने के बजाय छोटी संख्या से आगे गिनती करें।',
    exampleEn: '412 − 287 = 13 + 112 = 125',
  },
  {
    id: 'mul-11',
    skill: 'multiplication',
    titleEn: 'Multiply Any Number by 11',
    titleHi: '11 से त्वरित गुणा',
    formula: 'ab × 11 = a | (a + b) | b',
    summaryEn: 'Keep outer digits and insert the sum of adjacent digits (carrying over if ≥ 10).',
    summaryHi: 'दोनों बाहरी अंक रखें और बीच में उनका योग (हासिल सहित) लिखें।',
    exampleEn: '43 × 11 = 473 · 67 × 11 = 737',
  },
  {
    id: 'sq-50',
    skill: 'squares',
    titleEn: 'Squares Near 50',
    titleHi: '50 के पास के वर्ग',
    formula: '(50 ± d)² = (25 ± d) | d²',
    summaryEn: 'Use 25 as the anchor and append d² as two digits.',
    summaryHi: '25 को आधार मानकर आगे (25 ± d) और पीछे दो अंकों में d² लिखें।',
    exampleEn: '47² → (25−3) | 09 = 2209 · 54² → 2916',
  },
  {
    id: 'sq-5',
    skill: 'squares',
    titleEn: 'Squares Ending in 5',
    titleHi: '5 पर समाप्त होने वाले वर्ग',
    formula: 'n5² = n(n + 1) | 25',
    summaryEn: 'Multiply the leading part by the next integer and end with 25.',
    summaryHi: 'दहाई की संख्या को अगली संख्या से गुणा करके अंत में 25 लिखें।',
    exampleEn: '65² = 6×7 | 25 = 4225',
  },
  {
    id: 'bodmas-blocks',
    skill: 'bodmas',
    titleEn: 'Clear Brackets & × ÷ Blocks First',
    titleHi: 'पहले कोष्ठक और × ÷ ब्लॉक हल करें',
    formula: 'B → O → (× ÷) → (+ −)',
    summaryEn: 'Collapse every bracket and multiplication/division cluster before one final + / − pass.',
    summaryHi: 'पहले कोष्ठक और गुणा/भाग ब्लॉक को एक मान में बदलें, फिर जोड़-घटाव करें।',
    exampleEn: '(12 + 12) × 10 = 24 × 10 = 240',
  },
  {
    id: 'pct-frac',
    skill: 'percentage',
    titleEn: 'Fraction Equivalents for Speed',
    titleHi: 'प्रतिशत के भिन्न समतुल्य',
    formula: '12.5% = 1/8 · 16.67% = 1/6 · 37.5% = 3/8',
    summaryEn: 'Converting standard percentages into fractions saves 4–6 seconds per DI question.',
    summaryHi: 'मानक प्रतिशत को भिन्न में बदलने से DI प्रश्नों में 4–6 सेकंड बचते हैं।',
    exampleEn: '37.5% of 640 = 3/8 × 640 = 240',
  },
  {
    id: 'rdp-anchor',
    skill: 'ratio-decimal-percent',
    titleEn: 'Ratio ↔ Decimal ↔ % Bridge',
    titleHi: 'अनुपात ↔ दशमलव ↔ प्रतिशत सूत्र',
    formula: 'a:b = a/b = (a/b × 100)%',
    summaryEn: 'Memorize unit anchors 1/2 to 1/20 so every DI & Quant conversion takes under 2 seconds.',
    summaryHi: '1/2 से 1/20 तक के मान याद रखें ताकि हर DI और Quant रूपांतरण 2 सेकंड में हो।',
    exampleEn: '3:8 = 0.375 = 37.5% · 5:6 = 0.8333 = 83.33%',
  },
  {
    id: 'frac-butterfly',
    skill: 'fractions',
    titleEn: 'Butterfly Cross-Multiplication',
    titleHi: 'क्रॉस गुणा विधि',
    formula: 'a/b ± c/d = (ad ± bc) / bd',
    summaryEn: 'Skip LCM hunting for small denominators; multiply crosswise and reduce by GCD.',
    summaryHi: 'छोटे हर के लिए सीधे क्रॉस गुणा करें और फिर महत्तम समापवर्तक से काट दें।',
    exampleEn: '3/4 − 3/6 = (18 − 12)/24 = 6/24 = 1/4',
  },
  {
    id: 'digital-sum-9',
    skill: 'digital-sum',
    titleEn: 'Casting Out Nines',
    titleHi: '9 को बाहर निकालना',
    formula: 'DS(a × b) = DS(DS(a) × DS(b))',
    summaryEn: 'Drop every 9 or pair totaling 9 to verify large products in 2 seconds.',
    summaryHi: 'बड़े गुणनफलों की जाँच करने के लिए सभी 9 या 9 के जोड़े हटाएँ।',
    exampleEn: 'DS(2749) = DS(2+7+4+9) → drop 2+7, 9 → 4',
  },
  {
    id: 'cuberoot-map',
    skill: 'cube-roots',
    titleEn: 'Cube Root Last-Digit Flip',
    titleHi: 'घनमूल का अंतिम अंक नियम',
    formula: '2 ↔ 8 · 3 ↔ 7 · others unchanged',
    summaryEn: 'Ignore last 3 digits for tens, flip 2↔8 and 3↔7 for units.',
    summaryHi: 'दहाई के लिए आखिरी 3 अंक छोड़ें; इकाई के लिए 2↔8 और 3↔7 बदलें।',
    exampleEn: '∛19683 → front 19 (2³=8), ends 3→7 → 27',
  },
];

type CalculationRound = { label: string; minutes: number; topics: Exclude<CalcSkillId, 'mix'>[] };
export const calculationRounds: CalculationRound[] = [
  {
    label: 'Facts & roots',
    minutes: 4,
    topics: ['tables', 'squares', 'cubes', 'square-roots', 'cube-roots', 'exponents'],
  },
  {
    label: 'Arithmetic',
    minutes: 6,
    topics: ['addition', 'subtraction', 'multiplication', 'division', 'digital-sum', 'bodmas'],
  },
  {
    label: 'Fractions & percentages',
    minutes: 8,
    topics: ['fractions', 'percentage', 'multiplication', 'division', 'percentage', 'fractions'],
  },
  {
    label: 'Data interpretation',
    minutes: 12,
    topics: ['di-calculation', 'percentage', 'di-calculation', 'fractions', 'di-calculation', 'bodmas'],
  },
];

export function calculationDay(date: string) {
  const rng = createRng('calc-v2-' + date);
  const seen = new Set<string>();
  return calculationRounds.map((block, index) => {
    const order = Array.from({ length: 5 }, () => shuffleSkills(block.topics, rng)).flat();
    return order.map((skill, i) => {
      const level: CalcDifficulty =
        i < 6 ? 'easy' : i < 18 ? 'medium' : i < 26 || index === 0 ? 'hard' : 'expert';
      let q = generateQuestion(skill, level, rng, i + 30 * index);
      for (let n = 0; n < 100 && seen.has(q.prompt); n++)
        q = generateQuestion(skill, level, rng, i + 30 * index);
      seen.add(q.prompt);
      return q;
    });
  });
}
