import { storage } from '../account/sync';
import { practiceBanks, chapterExtras } from './index';
import { reservedMockIds } from './mock-series-bank';
import { dailyPassages } from './daily-passages';
import rcBatch2 from './varc/reading-air1-batch2.json';
import rcBatch3 from './varc/reading-air1-batch3.json';
import rcBatch4 from './varc/reading-air1-batch4.json';
import rcBatch5 from './varc/reading-air1-batch5.json';
import rcBatch6 from './varc/reading-air1-batch6.json';
import rcBatch7 from './varc/reading-air1-batch7.json';
import rcBatch8 from './varc/reading-air1-batch8.json';
import rcBatch9 from './varc/reading-air1-batch9.json';
import rcAir1Practice from './varc/reading-air1-practice.json';
import rcPractice from './varc/reading-practice.json';
import mockRcV2 from './varc/mock-rc-v2.json';

export type DailyModuleId = 'calculation' | 'vocab' | 'verbal' | 'rc' | 'reasoning' | 'abstract';

export interface DailyModuleMeta {
  id: DailyModuleId;
  label: string;
  target: string;
  minutes: number;
  page?: string;
}

export const DAILY_MODULES: DailyModuleMeta[] = [
  {
    id: 'calculation',
    label: 'Calculation Practice',
    target: '4 rounds of 30',
    minutes: 30,
    page: 'Calculation practice',
  },
  {
    id: 'vocab',
    label: 'Vocabulary Practice',
    target: '10 words · 20 recalls · 20 MCQs',
    minutes: 15,
    page: 'Vocab practice',
  },
  { id: 'verbal', label: 'Verbal Practice', target: '30 questions', minutes: 20 },
  { id: 'rc', label: 'Reading Comprehension', target: '3 RCs (Easy → Hard)', minutes: 35 },
  { id: 'reasoning', label: 'Reasoning Speed Practice', target: '40 questions', minutes: 20 },
  { id: 'abstract', label: 'Abstract Reasoning Practice', target: '20 visual questions', minutes: 10 },
];

export const DAILY_TOTAL_MINUTES = DAILY_MODULES.reduce((s, m) => s + m.minutes, 0);

// ── Shared drill item shape ──
export interface DrillQuestion {
  id: string;
  skill: string;
  category: string;
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  source: string;
  svgSpec?: AbstractSvgSpec;
}

export interface RcPassageGroup {
  id: string;
  title: string;
  genre: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  wordCount: number;
  passage: string;
  questions: {
    id: string;
    type: string;
    prompt: string;
    options: string[];
    answer: string;
    solution: string;
  }[];
  source: string;
}

export interface DailyTrainingStore {
  completed: Record<string, Record<string, boolean>>; // date -> moduleId -> bool
  verbalStats: { attempted: number; correct: number };
  rcStats: { passagesDone: number; attempted: number; correct: number; avgWpm: number };
  reasoningStats: { attempted: number; correct: number };
  abstractStats: { attempted: number; correct: number };
  completedRcIds?: string[];
  rcDay?: { date: string; assigned: string[]; done: string[] };
  results?: Partial<
    Record<DailyModuleId, { date: string; score: number; total: number; seconds: number; focus: string }>
  >;
  timedReads?: number;
}

export function loadDailyStore(profile: string): DailyTrainingStore {
  const defaults: DailyTrainingStore = {
    completed: {},
    verbalStats: { attempted: 0, correct: 0 },
    rcStats: { passagesDone: 0, attempted: 0, correct: 0, avgWpm: 0 },
    reasoningStats: { attempted: 0, correct: 0 },
    abstractStats: { attempted: 0, correct: 0 },
    completedRcIds: [],
  };
  try {
    const raw = storage.getItem(`prepatlas.daily-training.${profile}`);
    if (!raw) return defaults;
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return defaults;
  }
}

export function saveDailyStore(profile: string, store: DailyTrainingStore) {
  try {
    storage.setItem(`prepatlas.daily-training.${profile}`, JSON.stringify(store));
  } catch {
    // ignore quota errors
  }
}

// ── Seeded RNG ──
function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function makeRng(seed?: string): () => number {
  let s = seed ? hashSeed(seed) : (Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(arr: readonly T[], rng: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function rInt(rng: () => number, lo: number, hi: number): number {
  return lo + Math.floor(rng() * (hi - lo + 1));
}

function rPick<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)];
}

// ─────────────────────────────────────────────
// 01. VERBAL PRACTICE (100% real PrepAtlas VARC banks)
// ─────────────────────────────────────────────
export const VERBAL_SKILLS = [
  { id: 'grammar', label: 'Grammar', desc: 'Agreement, tense and reference', dailyQ: 3, dailyMin: 1.5 },
  {
    id: 'error-spotting',
    label: 'Error Spotting',
    desc: 'Locate the incorrect segment',
    dailyQ: 2,
    dailyMin: 1,
  },
  {
    id: 'sentence-correction',
    label: 'Sentence Correction',
    desc: 'Repair structure and comparison',
    dailyQ: 3,
    dailyMin: 1.5,
  },
  {
    id: 'sentence-improvement',
    label: 'Sentence Improvement',
    desc: 'Concision and meaning',
    dailyQ: 2,
    dailyMin: 1,
  },
  {
    id: 'fill-in-the-blanks',
    label: 'Fill in the Blanks',
    desc: 'Check grammar and collocation',
    dailyQ: 3,
    dailyMin: 1.5,
  },
  {
    id: 'sentence-connectors',
    label: 'Sentence Connectors',
    desc: 'Cause, contrast and addition',
    dailyQ: 1,
    dailyMin: 0.5,
  },
  { id: 'cloze-test', label: 'Cloze Test', desc: 'Read across adjacent sentences', dailyQ: 1, dailyMin: 1 },
  { id: 'para-jumbles', label: 'Para Jumbles', desc: 'Reconstruct the argument', dailyQ: 3, dailyMin: 3 },
  {
    id: 'mandatory-pairs',
    label: 'Mandatory Pairs',
    desc: 'Identify adjacent sentences',
    dailyQ: 2,
    dailyMin: 1.5,
  },
  {
    id: 'para-completion',
    label: 'Para Completion',
    desc: 'Predict the next idea',
    dailyQ: 2,
    dailyMin: 1.5,
  },
  { id: 'para-summary', label: 'Para Summary', desc: 'Preserve scope and stance', dailyQ: 3, dailyMin: 2 },
  {
    id: 'odd-sentence-out',
    label: 'Odd Sentence Out',
    desc: 'Find the break in focus',
    dailyQ: 2,
    dailyMin: 1.5,
  },
  {
    id: 'critical-reading',
    label: 'Critical Reading',
    desc: 'Test assumptions and evidence',
    dailyQ: 3,
    dailyMin: 2.5,
  },
  { id: 'mix', label: 'Mix Mode', desc: 'Combined 30-Q daily verbal drill', dailyQ: 30, dailyMin: 20 },
] as const;

export const GRAMMAR_COVERAGE = [
  ['VP01', 'Subject-verb agreement'],
  ['VP02', 'Tenses'],
  ['VP03', 'Articles and determiners'],
  ['VP04', 'Prepositions'],
  ['VP05', 'Pronouns'],
  ['VP06', 'Conjunctions'],
  ['VP07', 'Modifiers'],
  ['VP08', 'Parallelism'],
  ['VP09', 'Comparisons'],
  ['VP10', 'Active and passive voice'],
  ['VP11', 'Direct and indirect speech'],
  ['VP12', 'Conditional sentences'],
  ['VP13', 'Redundancy'],
  ['VP14', 'Sentence structure'],
  ['VP15', 'Singular and plural usage'],
] as const;

// Partition by the task being tested. Keep original option order when explanations cite letters.
type Level = DrillQuestion['difficulty'] | 'cet' | 'All';
const connectors = [
  [
    'The price fell twice. ___, demand remained flat.',
    'Nevertheless',
    'A fall in price would normally stimulate demand.',
  ],
  [
    'The bus was the only way out. It was cancelled. ___, the team had to stay overnight.',
    'Consequently',
    'The cancellation caused the delay.',
  ],
  [
    'The report omits rural areas. ___, it excludes renters even in the cities it covers.',
    'Moreover',
    'Both sentences identify omissions.',
  ],
  [
    'The permit expires at noon. Renew it before then. ___, entry will be refused.',
    'Otherwise',
    'Refusal is the consequence of failing to renew.',
  ],
  [
    'Some defects are invisible to the naked eye. ___, a hairline crack may appear only under magnification.',
    'For instance',
    'A crack illustrates the broader class.',
  ],
  [
    'The first trial excluded children. ___, the second enrolled only patients under twelve.',
    'By contrast',
    'The second sample reverses the first restriction.',
  ],
  [
    'Only half the votes have been counted. ___, it is too early to declare a winner.',
    'Consequently',
    'The incomplete count explains the caution.',
  ],
  [
    'The rule is expensive to enforce. ___, it has no clear appeals process.',
    'Moreover',
    'A second independent objection is being added.',
  ],
  [
    'The estimate looked precise. ___, its margin of error exceeded the reported gain.',
    'Nevertheless',
    'The margin of error undermines the impression of precision.',
  ],
  [
    'Pack the samples in ice. ___, they will spoil before arrival.',
    'Otherwise',
    'Spoilage is conditional on ignoring the instruction.',
  ],
  [
    'Many mammals navigate by sound. ___, bats use echoes to locate insects.',
    'For instance',
    'The second sentence gives a specific case.',
  ],
  [
    'The northern bank is steep and rocky. ___, the southern bank slopes gently towards the water.',
    'By contrast',
    'The banks are compared directly along the same dimension.',
  ],
];
const connectorBank: DrillQuestion[] = connectors.map(([prompt, answer, explanation], i) => ({
  id: 'link-' + i,
  skill: 'sentence-connectors',
  category: 'Sentence Connectors',
  prompt,
  answer,
  explanation,
  difficulty: 'Medium',
  source: 'daily-original',
  options: shuffle(
    ['Nevertheless', 'Consequently', 'Moreover', 'Otherwise', 'For instance', 'By contrast'].filter(
      (x) => x !== (answer === 'By contrast' ? 'Nevertheless' : 'By contrast'),
    ),
    makeRng('link' + i),
  ),
}));

function verbalBank() {
  const result: Record<string, DrillQuestion[]> = { 'sentence-connectors': connectorBank };
  const seen = new Set<string>();
  const held = reservedMockIds();
  const banks = practiceBanks.filter(
    (b) => b.subject === 'VARC' && !['vocabulary', 'reading-comprehension'].includes(b.id),
  );
  const labels = new Map(banks.map((b) => [b.title, b.id]));
  const rows = [
    ...banks.flatMap((b) => b.questions.map((q) => ({ q, skill: b.id }))),
    ...chapterExtras
      .filter((q) => q.chapter && labels.has(q.chapter))
      .map((q) => ({ q, skill: labels.get(q.chapter!)! })),
  ];
  for (const { q, skill: original } of rows) {
    const prompt = q.prompt.trim();
    if (held.has(q.id) || q.passage || !q.solution || q.options.length < 4 || seen.has(prompt)) continue;
    let skill = original,
      options = q.options.map(String),
      answer = String(q.answer);
    if (new Set(options).size !== options.length || !options.includes(answer)) continue;
    if (skill === 'sentence-correction') {
      if (/^VARC-SC-1-/.test(q.concept ?? '')) skill = 'error-spotting';
      if (/^VARC-SC-(4-[12]|5-2)$/.test(q.concept ?? '')) skill = 'sentence-improvement';
    }
    if (skill === 'fill-in-the-blanks' && q.type.startsWith('Cloze')) skill = 'cloze-test';
    if (
      skill === 'para-jumbles' &&
      hashSeed(q.id) % 3 === 0 &&
      /^[A-E]{4,5}$/.test(answer) &&
      new Set(answer).size === answer.length &&
      /^Arrange[^\n]*\n/.test(prompt)
    ) {
      seen.add(prompt);
      const chain = answer;
      const j = hashSeed(q.id + 'link') % (chain.length - 1);
      const link = chain.slice(j, j + 2);
      const traps = [...chain].flatMap((a) =>
        [...chain].filter((b) => a !== b && !chain.includes(a + b)).map((b) => a + b),
      );
      const rng = makeRng(q.id);
      (result['mandatory-pairs'] ??= []).push({
        id: 'pair-' + q.id,
        skill: 'mandatory-pairs',
        category: 'Mandatory Pairs',
        prompt: prompt.replace(
          /^Arrange[^\n]*/,
          'Which pair occurs consecutively, in that order, in the most coherent sequence?',
        ),
        options: shuffle([link, ...shuffle(traps, rng).slice(0, 4)], rng),
        answer: link,
        explanation: `The sequence is ${chain}. ${link[0]} leads directly into ${link[1]}. ${q.solution}`,
        difficulty: 'Hard',
        source: 'daily-adaptation',
      });
      continue;
    }
    const label = VERBAL_SKILLS.find((s) => s.id === skill)?.label;
    if (!label) continue;
    seen.add(prompt);
    (result[skill] ??= []).push({
      id: q.id,
      skill,
      category: label,
      prompt,
      options,
      answer,
      explanation: q.solution,
      difficulty: q.difficulty === 'Easy' ? 'Easy' : q.difficulty === 'Hard' ? 'Hard' : 'Medium',
      source: q.source ?? 'practice',
    });
  }
  return result;
}
const VERBAL_BANK = verbalBank();
export const VERBAL_TOTAL_QUESTIONS = Object.values(VERBAL_BANK).flat().length;
export function verbalPool(skill: string, level: Level = 'cet') {
  const bank = skill === 'mix' ? Object.values(VERBAL_BANK).flat() : (VERBAL_BANK[skill] ?? []);
  return bank.filter(
    (q) => level === 'All' || (level === 'cet' ? q.difficulty !== 'Easy' : q.difficulty === level),
  );
}
export function generateVerbalSession(
  skillId: string,
  count: number,
  seed?: string,
  diff: Level = 'cet',
): DrillQuestion[] {
  const rng = makeRng(seed);
  const buckets = VERBAL_SKILLS.filter((s) => s.id !== 'mix' && (skillId === 'mix' || skillId === s.id)).map(
    (s) => {
      const items = verbalPool(s.id, diff);
      // For daily sets advance a fixed deck by the allocation for that skill each date.
      const date = seed?.match(/^daily-verbal-mix-(\d{4}-\d\d-\d\d)$/)?.[1];
      const deck = shuffle(items, date ? makeRng('verbal-' + s.id) : rng);
      const start =
        date && deck.length ? (Math.floor(Date.parse(date) / 86400000) * s.dailyQ) % deck.length : 0;
      return { ...s, items: deck.slice(start).concat(deck.slice(0, start)) };
    },
  );
  const out: DrillQuestion[] = [];
  while (out.length < count && buckets.some((b) => b.items.length)) {
    for (let round = 0; round < 5 && out.length < count; round++) {
      for (const b of shuffle(buckets, rng)) {
        if (round < b.dailyQ && b.items.length && out.length < count) out.push(b.items.shift()!);
      }
    }
  }
  return out;
}

type RawRc = {
  id: string;
  type: string;
  difficulty: string;
  passage: string;
  passageTitle: string;
  genre?: string;
  passageWordCount?: number;
  prompt: string;
  options: string[];
  answer: string;
  solution: string;
  source?: string;
};

export const RC_QUESTION_TYPES = [
  ['RC01', 'Direct factual questions'],
  ['RC02', 'Main idea'],
  ['RC03', 'Inference'],
  ['RC04', "Author's tone"],
  ['RC05', "Author's purpose"],
  ['RC06', 'Suitable title'],
  ['RC07', 'Contextual vocabulary'],
  ['RC08', 'True or false statements'],
  ['RC09', 'Strengthen or weaken'],
  ['RC10', 'Paragraph purpose'],
  ['RC11', "Author's opinion"],
  ['RC12', 'Logical conclusion'],
  ['RC13', 'Passage summary'],
  ['RC14', 'Information not mentioned'],
] as const;

export const RC_PASSAGES: RcPassageGroup[] = (() => {
  const all = [
    ...(rcBatch2 as RawRc[]),
    ...(rcBatch3 as RawRc[]),
    ...(rcBatch4 as RawRc[]),
    ...(rcBatch5 as RawRc[]),
    ...(rcBatch6 as RawRc[]),
    ...(rcBatch7 as RawRc[]),
    ...(rcBatch8 as RawRc[]),
    ...(rcBatch9 as RawRc[]),
    ...(rcAir1Practice as RawRc[]),
    ...(rcPractice as RawRc[]),
    ...(mockRcV2 as RawRc[]),
  ];
  const map = new Map<string, RcPassageGroup & { _diffs: string[]; _qIds: Set<string> }>();
  for (const q of all) {
    if (!q || !q.passage || !q.prompt || !Array.isArray(q.options) || q.options.length < 2 || !q.answer)
      continue;
    const normTitle = (q.passageTitle || q.passage.slice(0, 50)).trim().toLowerCase();
    if (!map.has(normTitle)) {
      map.set(normTitle, {
        id: `rc-${map.size + 1}`,
        title: q.passageTitle || `Passage ${map.size + 1}`,
        genre: q.genre || 'General',
        difficulty: 'Medium',
        wordCount: q.passage.trim().split(/\s+/).length,
        passage: q.passage,
        questions: [],
        source: q.source || 'pyq-pattern-original',
        _diffs: [],
        _qIds: new Set<string>(),
      });
    }
    const entry = map.get(normTitle)!;
    const qKey = q.id || q.prompt.trim().toLowerCase().slice(0, 60);
    if (!entry._qIds.has(qKey)) {
      entry._qIds.add(qKey);
      entry._diffs.push(q.difficulty || 'Medium');
      entry.questions.push({
        id: q.id,
        type: q.type,
        prompt: q.prompt,
        options: q.options,
        answer: q.answer,
        solution: q.solution,
      });
    }
  }
  return Array.from(map.values())
    .filter((p) => p.questions.length >= 2)
    .map(({ _diffs, _qIds, ...p }) => {
      const hard = _diffs.filter((d) => d === 'Hard').length;
      const easy = _diffs.filter((d) => d === 'Easy').length;
      const med = _diffs.filter((d) => d === 'Medium').length;
      const difficulty: 'Easy' | 'Medium' | 'Hard' =
        hard >= 2 || (hard >= 1 && hard >= med && hard >= easy)
          ? 'Hard'
          : easy > med && easy > hard
            ? 'Easy'
            : 'Medium';
      return { ...p, difficulty };
    })
    .concat(dailyPassages);
})();

export function unlockedReadings(exposure: Record<string, string> = {}) {
  const held = reservedMockIds();
  return RC_PASSAGES.filter((p) => p.questions.every((q) => !held.has(q.id) || exposure[q.id]));
}
export function getDailyRcTiers(
  seed: string,
  history: string[] = [],
  library = unlockedReadings(),
  fixed: string[] = [],
) {
  const slots = [
    { label: 'Quick read', desc: 'Locate the sentence that settles each answer.', minutes: 7, level: 'Easy' },
    {
      label: 'Close reading',
      desc: 'Separate the author’s claim from the example.',
      minutes: 10,
      level: 'Medium',
    },
    {
      label: 'Argument analysis',
      desc: 'Reject near-matches that change scope or certainty.',
      minutes: 13,
      level: 'Hard',
    },
  ];
  return slots.map((slot, i) => {
    const pool = library.filter((p) => p.difficulty === slot.level && (i === 0 || p.wordCount >= 175));
    const passage =
      pool.find((p) => p.id === fixed[i]) ??
      shuffle(pool, makeRng(seed + slot.level)).sort(
        (a, b) => history.indexOf(a.id) - history.indexOf(b.id),
      )[0];
    return { ...slot, passage };
  });
}

// 03. LOGICAL REASONING SPEED PRACTICE (18 skills, exact answers)
// ─────────────────────────────────────────────
export const REASONING_SKILLS = [
  { id: 'alphabet-positions', label: 'Alphabet Positions', desc: 'A–Z numerical values' },
  { id: 'reverse-alphabets', label: 'Reverse Alphabets', desc: 'Opposite letter positions' },
  { id: 'alphabet-shifting', label: 'Alphabet Shifting', desc: 'Forward & backward shifts' },
  { id: 'number-patterns', label: 'Number Patterns', desc: 'Rapid sequence recognition' },
  { id: 'alphabet-patterns', label: 'Alphabet Patterns', desc: 'Letter sequence recognition' },
  { id: 'alphanumeric', label: 'Alphanumeric Patterns', desc: 'Mixed sequence recognition' },
  { id: 'continuous-patterns', label: 'Continuous Patterns', desc: 'Missing pattern elements' },
  { id: 'coding-decoding', label: 'Coding-Decoding', desc: 'Rapid code identification' },
  { id: 'analogy', label: 'Analogy', desc: 'Relationship recognition' },
  { id: 'classification', label: 'Classification', desc: 'Odd one out' },
  { id: 'direction-sense', label: 'Direction Sense', desc: 'Turns and orientation' },
  { id: 'ranking-ordering', label: 'Ranking & Ordering', desc: 'Position calculations' },
  { id: 'blood-relations', label: 'Blood Relations', desc: 'Relationship recognition' },
  { id: 'inequalities', label: 'Inequalities', desc: 'Fast logical comparison' },
  { id: 'syllogisms', label: 'Syllogisms', desc: 'Conclusion validation' },
  { id: 'word-formation', label: 'Word Formation', desc: 'Letter-based operations' },
  { id: 'math-ops', label: 'Mathematical Operations', desc: 'Symbol substitution' },
  { id: 'data-sufficiency', label: 'Data Sufficiency', desc: 'Test the two statements independently' },
  { id: 'mix', label: 'Mix Mode', desc: '40-Q daily LR speed drill' },
] as const;

export const REASONING_DAILY_PLAN = [
  {
    label: 'Positions, reversals and shifts',
    skills: ['alphabet-positions', 'reverse-alphabets', 'alphabet-shifting'],
    qs: 6,
    mins: 1.5,
  },
  {
    label: 'Number, letter, mixed and continuous series',
    skills: ['number-patterns', 'alphabet-patterns', 'alphanumeric', 'continuous-patterns'],
    qs: 8,
    mins: 4,
  },
  {
    label: 'Coding, analogies and classification',
    skills: ['coding-decoding', 'analogy', 'classification'],
    qs: 6,
    mins: 3,
  },
  {
    label: 'Direction, ranking and family trees',
    skills: ['direction-sense', 'ranking-ordering', 'blood-relations'],
    qs: 6,
    mins: 3,
  },
  {
    label: 'Syllogisms, inequalities and sufficiency',
    skills: ['syllogisms', 'inequalities', 'data-sufficiency'],
    qs: 9,
    mins: 6,
  },
  { label: 'Word formation and operators', skills: ['word-formation', 'math-ops'], qs: 5, mins: 2.5 },
] as const;

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function numOpts(correct: number, rng: () => number, spread = 4): string[] {
  const s = new Set<string>([String(correct)]);
  while (s.size < 5) {
    const v = correct + rInt(rng, -spread, spread);
    if (v >= 0 && v !== correct) s.add(String(v));
  }
  return shuffle(Array.from(s), rng);
}

function charOpts(correct: string, rng: () => number): string[] {
  const s = new Set<string>([correct]);
  while (s.size < 5) {
    s.add(ALPHA[rInt(rng, 0, 25)]);
  }
  return shuffle(Array.from(s), rng);
}

function genReasoningOne(skill: string, rng: () => number, idx: number): DrillQuestion {
  const id = `lr-spd-${skill}-${idx}-${rInt(rng, 100, 9999)}`;
  const letter = (n: number) => ALPHA[(n + 52) % 26];
  const item = (
    prompt: string,
    answer: string,
    others: string[],
    explanation: string,
    difficulty: DrillQuestion['difficulty'] = 'Medium',
  ): DrillQuestion => ({
    id,
    skill,
    prompt,
    category: REASONING_SKILLS.find((s) => s.id === skill)!.label,
    answer,
    options: shuffle([answer, ...others.slice(0, 4)], rng),
    explanation,
    difficulty,
    source: 'cet-speed-drill',
  });
  switch (skill) {
    case 'alphabet-positions': {
      const leftPos = rInt(rng, 3, 14);
      const shiftR = rInt(rng, 4, 11);
      const finalPos = leftPos + shiftR;
      const ans = ALPHA[finalPos - 1];
      return {
        id,
        skill,
        category: 'Alphabet Positions',
        difficulty: 'Medium',
        prompt: `In the English alphabet (A–Z), which letter is ${shiftR} places to the right of position ${leftPos}?`,
        options: charOpts(ans, rng),
        answer: ans,
        explanation: `Left + Right rule: ${leftPos} + ${shiftR} = position ${finalPos} → ${ans}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'reverse-alphabets': {
      const pos = rInt(rng, 1, 26),
        shift = rPick(rng, [-5, -4, -3, -2, 2, 3, 4, 5]);
      const ans = letter(26 - pos + shift);
      return item(
        `Take the opposite of ${ALPHA[pos - 1]} (A ↔ Z). Move ${Math.abs(shift)} letters ${shift > 0 ? 'forward' : 'back'} cyclically. Where do you land?`,
        ans,
        [-1, 1, 2, -2].map((n) => letter(ALPHA.indexOf(ans) + n)),
        `Reverse position = 27 − ${pos} = ${27 - pos} (${letter(26 - pos)}). Shift by ${shift}, wrapping at the ends, to get ${ans}.`,
      );
    }
    case 'alphabet-shifting': {
      const pos = rInt(rng, 4, 22);
      const shift = rPick(rng, [-4, -3, -2, 2, 3, 4, 5, 6]);
      const target = (pos - 1 + shift + 26) % 26;
      return {
        id,
        skill,
        category: 'Alphabet Shifting',
        difficulty: 'Medium',
        prompt: `Using a circular alphabet, shift "${ALPHA[pos - 1]}" ${shift > 0 ? 'forward by +' + shift : 'backward by ' + Math.abs(shift)}. What letter do you get?`,
        options: charOpts(ALPHA[target], rng),
        answer: ALPHA[target],
        explanation: `${ALPHA[pos - 1]} (${pos}) ${shift >= 0 ? '+' : '−'} ${Math.abs(shift)}, wrapping at A and Z, gives position ${target + 1} → ${ALPHA[target]}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'number-patterns': {
      const pattern = rInt(rng, 0, 2);
      if (pattern === 0) {
        // CET classic: ×2 ± k
        const start = rInt(rng, 4, 15);
        const k = rPick(rng, [-3, -2, -1, 1, 2, 3, 5]);
        const seq = [start];
        let cur = start;
        for (let i = 0; i < 4; i++) {
          cur = cur * 2 + k;
          seq.push(cur);
        }
        const next = cur * 2 + k;
        return {
          id,
          skill,
          category: 'Number Patterns',
          difficulty: 'Hard',
          prompt: `Find the next term in the series: ${seq.join(', ')}, ?`,
          options: numOpts(next, rng, Math.max(8, Math.round(next * 0.06))),
          answer: String(next),
          explanation: `Each term follows (previous × 2 ${k >= 0 ? '+ ' + k : '− ' + Math.abs(k)}) → ${cur} × 2 ${k >= 0 ? '+' : '−'} ${Math.abs(k)} = ${next}.`,
          source: 'cet-speed-drill',
        };
      }
      // CET classic: second-level difference (n^2 + c or growing step)
      const start = rInt(rng, 11, 35);
      const d0 = rInt(rng, 5, 13);
      const inc = rInt(rng, 3, 6);
      const seq = [start];
      let cur = start;
      let d = d0;
      for (let i = 0; i < 4; i++) {
        cur += d;
        seq.push(cur);
        d += inc;
      }
      const next = cur + d;
      return {
        id,
        skill,
        category: 'Number Patterns',
        difficulty: 'Medium',
        prompt: `Find the next number in the CET-level series: ${seq.join(', ')}, ?`,
        options: numOpts(next, rng, 8),
        answer: String(next),
        explanation: `First differences (${d0}, ${d0 + inc}, ${d0 + 2 * inc}, ${d0 + 3 * inc}) increase by +${inc}. Next diff is +${d} → ${cur} + ${d} = ${next}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'alphabet-patterns': {
      const start = rInt(rng, 0, 25);
      const step = rPick(rng, [2, 3, 4]);
      const seq = [0, 1, 2, 3].map((i) => ALPHA[(start + i * step) % 26]);
      const ans = ALPHA[(start + 4 * step) % 26];
      return {
        id,
        skill,
        category: 'Alphabet Patterns',
        difficulty: 'Easy',
        prompt: `Find the next letter: ${seq.join(', ')}, ?`,
        options: charOpts(ans, rng),
        answer: ans,
        explanation: `Constant jump of +${step} positions each step → ${ans}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'alphanumeric': {
      const start = rInt(rng, 0, 10);
      const step = rPick(rng, [2, 3]);
      const num = rInt(rng, 2, 7);
      const d = rInt(rng, 2, 5);
      const seq = [0, 1, 2, 3].map((i) => `${ALPHA[(start + i * step) % 26]}${num + i * d}`);
      const ans = `${ALPHA[(start + 4 * step) % 26]}${num + 4 * d}`;
      const opts = shuffle(
        [
          ans,
          `${ALPHA[(start + 4 * step + 1) % 26]}${num + 4 * d}`,
          `${ALPHA[(start + 4 * step) % 26]}${num + 4 * d + 1}`,
          `${ALPHA[(start + 3 * step) % 26]}${num + 4 * d}`,
          `${ALPHA[(start + 4 * step) % 26]}${num + 3 * d}`,
        ],
        rng,
      );
      return {
        id,
        skill,
        category: 'Alphanumeric Patterns',
        difficulty: 'Medium',
        prompt: `Find the next term: ${seq.join(', ')}, ?`,
        options: opts,
        answer: ans,
        explanation: `Letters advance by +${step} and numbers advance by +${d} → ${ans}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'coding-decoding': {
      const words = ['MARKET', 'BRIGHT', 'SYSTEM', 'FACTOR', 'TARGET', 'NUMBER', 'SILVER', 'PLANET'];
      const w = rPick(rng, words);
      const shiftOdd = rPick(rng, [1, 2, 3]);
      const shiftEven = rPick(rng, [-1, -2, -3]);
      const enc = (str: string) =>
        str
          .split('')
          .map((c, i) => ALPHA[(ALPHA.indexOf(c) + (i % 2 === 0 ? shiftOdd : shiftEven) + 26) % 26])
          .join('');
      const target = rPick(
        rng,
        words.filter((x) => x !== w),
      );
      const ans = enc(target);
      const wrong = new Set<string>([ans]);
      for (const alt of [
        target
          .split('')
          .map((c) => ALPHA[(ALPHA.indexOf(c) + shiftOdd) % 26])
          .join(''),
        target
          .split('')
          .map((c, i) => ALPHA[(ALPHA.indexOf(c) + (i % 2 === 0 ? shiftEven : shiftOdd) + 26) % 26])
          .join(''),
        target
          .split('')
          .map((c, i) => ALPHA[(ALPHA.indexOf(c) + (i % 2 === 0 ? shiftOdd + 1 : shiftEven) + 26) % 26])
          .join(''),
        target
          .split('')
          .map((c, i) => ALPHA[(ALPHA.indexOf(c) + (i % 2 === 0 ? shiftOdd : shiftEven - 1) + 26) % 26])
          .join(''),
      ])
        wrong.add(alt);
      return {
        id,
        skill,
        category: 'Coding-Decoding',
        difficulty: 'Hard',
        prompt: `In a code language, ${w} is written as ${enc(w)}. How will ${target} be written?`,
        options: shuffle(Array.from(wrong).slice(0, 5), rng),
        answer: ans,
        explanation: `Alternating shift rule: odd positions +${shiftOdd}, even positions ${shiftEven}. Applying to ${target} gives ${ans}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'direction-sense': {
      const dirs = ['North', 'North-East', 'East', 'South-East', 'South', 'South-West', 'West', 'North-West'];
      const start = rInt(rng, 0, 7),
        a = rPick(rng, [45, 90, 135, 180, 225, 270]),
        b = rPick(rng, [45, 90, 135, 225, 270]);
      const end = (start + (a - b) / 45 + 8) % 8;
      return item(
        `Facing ${dirs[start]}, turn ${a}° clockwise and then ${b}° anticlockwise. Which direction do you face?`,
        dirs[end],
        [-1, 1, 2, -2].map((d) => dirs[(end + d + 8) % 8]),
        `Measure clockwise from north. ${start * 45}° + ${a}° − ${b}° gives ${end * 45}° after a full-turn adjustment, or ${dirs[end]}.`,
      );
    }
    case 'ranking-ordering': {
      const total = rInt(rng, 32, 58);
      const aLeft = rInt(rng, 7, 16);
      const bRight = rInt(rng, 12, Math.min(26, total - aLeft - 3));
      const bLeft = total - bRight + 1;
      const between = Math.abs(bLeft - aLeft) - 1;
      return {
        id,
        skill,
        category: 'Ranking & Ordering',
        difficulty: 'Medium',
        prompt: `In a row of ${total} students, A has rank ${aLeft} from the left and B has rank ${bRight} from the right. How many students sit between A and B?`,
        options: numOpts(between, rng, 4),
        answer: String(between),
        explanation: `B's rank from left = ${total} − ${bRight} + 1 = ${bLeft}. Students between A and B = |${bLeft} − ${aLeft}| − 1 = ${between}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'inequalities': {
      const [a, b, c, d] = shuffle([...ALPHA], rng);
      const [x, y, z] = rPick(rng, [
        ['>', '=', '≥'],
        ['≥', '>', '≥'],
        ['≥', '=', '≥'],
        ['≥', '=', '<'],
        ['<', '≤', '<'],
        ['>', '<', '>'],
        ['≤', '=', '≤'],
      ]);
      const symbol = rPick(rng, ['>', '≥', '<', '≤']);
      const possible = [-1, 0, 1].filter((v) => {
        const signs = [x, y, z];
        if (signs.every((s) => !['<', '≤'].includes(s))) return signs.includes('>') ? v > 0 : v >= 0;
        if (signs.every((s) => !['>', '≥'].includes(s))) return signs.includes('<') ? v < 0 : v <= 0;
        return true;
      });
      const truth = possible.map((v) =>
        symbol === '>' ? v > 0 : symbol === '≥' ? v >= 0 : symbol === '<' ? v < 0 : v <= 0,
      );
      const opts = ['Always true', 'Always false', 'Cannot be determined'];
      const answer = opts[truth.every(Boolean) ? 0 : truth.some(Boolean) ? 2 : 1];
      return item(
        `Given ${a} ${x} ${b} ${y} ${c} ${z} ${d}, assess the conclusion ${a} ${symbol} ${d}.`,
        answer,
        opts.filter((o) => o !== answer),
        `Possible relations between ${a} and ${d} are ${possible.map((v) => ['<', '=', '>'][v + 1]).join(' or ')}. ${possible.length === 3 ? 'The direction changes within the chain.' : possible.length === 2 ? 'Equality remains possible.' : 'A strict step rules out equality.'}`,
      );
    }
    case 'math-ops': {
      const a = rInt(rng, 10, 30);
      const b = rInt(rng, 4, 12);
      const c = rInt(rng, 2, 6);
      const ans = a + b * c;
      return {
        id,
        skill,
        category: 'Mathematical Operations',
        difficulty: 'Medium',
        prompt: `If '+' means '×' and '×' means '+', evaluate: ${a} × ${b} + ${c}`,
        options: numOpts(ans, rng, 10),
        answer: String(ans),
        explanation: `After substituting symbols: ${a} + (${b} × ${c}) = ${a} + ${b * c} = ${ans}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'continuous-patterns': {
      const n = rInt(rng, 4, 6);
      const symbols = shuffle(['a', 'b', 'c', 'd', 'e'], rng).slice(0, 3);
      const block = shuffle([...symbols, ...Array.from({ length: n - 3 }, () => rPick(rng, symbols))], rng);
      const holes = shuffle(
        Array.from({ length: n }, (_, i) => i),
        rng,
      )
        .slice(0, 4)
        .map((v, i) => v + n * (i % 3))
        .sort((a, b) => a - b);
      const pattern = Array.from({ length: n * 3 }, (_, i) => (holes.includes(i) ? '＿' : block[i % n])).join(
        ' ',
      );
      const missing = holes.map((h) => block[h % n]);
      const variants = missing.map((ch, i) =>
        missing
          .map((x, j) =>
            i === j
              ? rPick(
                  rng,
                  symbols.filter((s) => s !== ch),
                )
              : x,
          )
          .join(''),
      );
      return item(
        `A block of ${n} letters repeats. Fill the gaps from left to right.\n${pattern}`,
        missing.join(''),
        variants,
        `Match positions ${n} places apart. The block is ${block.join('')}. Gaps ${holes.map((h) => h + 1).join(', ')} need ${missing.join(', ')}.`,
        'Hard',
      );
    }
    case 'analogy': {
      const [x, y, z] = shuffle(
        Array.from({ length: 15 }, (_, i) => i + 4),
        rng,
      );
      const k = rInt(rng, 2, 9),
        square = rng() < 0.5;
      const fn = (n: number) => (square ? n * n + k : n * (n + k));
      const a = fn(z);
      return item(
        `Use the same relationship in all three pairs.\n${x} → ${fn(x)}     ${y} → ${fn(y)}     ${z} → ?`,
        String(a),
        [a - 1, a + 1, square ? z * (z + k) : z * z + k, z * z - k].map(String),
        `${square ? 'Square the input and add ' + k : 'Multiply the input by the number ' + k + ' greater than it'}. Check both examples, then apply the rule to ${z} to get ${a}.`,
      );
    }
    case 'classification': {
      const shift = rInt(rng, 2, 8),
        offset = rPick(rng, [-2, -1, 1, 2]);
      const starts = shuffle([...ALPHA], rng).slice(0, 5);
      const codes = starts.map(
        (ch, i) =>
          ch +
          letter(ALPHA.indexOf(ch) + shift) +
          letter(ALPHA.indexOf(ch) + 2 * shift + (i === 0 ? offset : 0)),
      );
      return item(
        `Which group breaks the common letter-step rule? Wrap from Z to A.\n${shuffle(codes, rng).join('   ')}`,
        codes[0],
        codes.slice(1),
        `Four groups move +${shift} twice. In ${codes[0]} the final jump is +${shift + offset}.`,
      );
    }
    case 'blood-relations': {
      const [a, b, c, d] = shuffle(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'J', 'K'], rng);
      const male = rng() < 0.5,
        parent = rng() < 0.5,
        reverse = rng() < 0.5;
      const answer = reverse ? (male ? 'Nephew' : 'Niece') : male ? 'Uncle' : 'Aunt';
      const relation = `${a} is the ${male ? 'brother' : 'sister'} of ${b}. ${b} is the ${parent ? 'mother' : 'father'} of ${c}.`;
      return item(
        (reverse
          ? `${a} is the ${male ? 'son' : 'daughter'} of ${b}. ${d} is the mother of both ${b} and ${c}.`
          : relation) + ` How is ${a} related to ${c}?`,
        answer,
        ['Cousin', 'Brother', 'Sister', 'Aunt', 'Uncle', 'Niece', 'Nephew'].filter((o) => o !== answer),
        reverse
          ? `${b} and ${c} share a mother. ${a} is the ${male ? 'son' : 'daughter'} of ${c}’s sibling, hence ${answer.toLowerCase()}.`
          : `${b} is a parent of ${c}. A parent’s ${male ? 'brother' : 'sister'} is an ${answer.toLowerCase()}.`,
      );
    }
    case 'syllogisms': {
      const [a, b, c] = shuffle(
        ['pens', 'files', 'books', 'cards', 'notes', 'keys', 'clips', 'tags', 'pins'],
        rng,
      );
      const variants = [
        [
          `All ${a} are ${b}. Some ${b} are ${c}.`,
          `Some ${a} are ${c}.`,
          `Some ${c} are ${b}.`,
          1,
          'The second premise reverses because it says “some”. Its overlap can lie entirely outside the first group.',
        ],
        [
          `Some ${a} are ${b}. No ${b} are ${c}.`,
          `Some ${a} are not ${c}.`,
          `No ${a} are ${c}.`,
          0,
          'The known overlap excludes the third class. Other members of the first class might still belong to the third.',
        ],
        [
          `Some ${a} are ${b}. All ${b} are ${c}.`,
          `Some ${c} are ${a}.`,
          `Some ${b} are ${c}.`,
          2,
          'The same witness belongs to all three sets. This establishes both existential claims.',
        ],
        [
          `Some ${a} are ${b}. Some ${b} are ${c}.`,
          `All ${a} are ${c}.`,
          `Some ${a} are ${c}.`,
          3,
          'The two “some” statements can refer to different members. No overlap between the outer sets is forced.',
        ],
      ] as const;
      const [stat, i, ii, k, why] = rPick(rng, variants);
      const options = ['Only I', 'Only II', 'Both I and II', 'Neither I nor II'];
      return item(
        `${stat}\nWhich conclusions must follow?\nI. ${i}\nII. ${ii}`,
        options[k],
        options.filter((_, j) => j !== k),
        why,
        'Hard',
      );
    }
    case 'word-formation': {
      const [base, ...words] = rPick(rng, [
        [
          'CONVERSATION',
          'VOICE',
          'STONE',
          'TRAIN',
          'REASON',
          'NOTION',
          'NATION',
          'COIN',
          'ACTION',
          'ONION',
          'CANVAS',
          'SEASON',
          'NOTATION',
        ],
        [
          'DEPARTMENT',
          'TEAM',
          'PART',
          'TREAT',
          'DREAM',
          'PARENT',
          'MEANT',
          'TEND',
          'MATE',
          'REPEAT',
          'DEMAND',
          'MANNER',
          'RENDER',
        ],
        [
          'RELATIONSHIP',
          'SHIP',
          'PAINT',
          'SHINE',
          'TRAIN',
          'HEART',
          'PLANE',
          'THIN',
          'LISTEN',
          'RATION',
          'SHELL',
          'ISLAND',
          'PILLOW',
        ],
        [
          'MASTERPIECE',
          'PEACE',
          'TEAM',
          'STEAM',
          'TRACE',
          'SPICE',
          'EASTER',
          'PRICE',
          'REST',
          'IMPACT',
          'PRESS',
          'METER',
          'TEMPER',
        ],
      ]);
      const fits = (word: string) => [...word].every((ch) => word.split(ch).length <= base.split(ch).length);
      const answer = rPick(
          rng,
          words.filter((w) => !fits(w)),
        ),
        choices = shuffle(words.filter(fits), rng).slice(0, 4);
      const ch = [...answer].find((ch) => answer.split(ch).length > base.split(ch).length)!;
      return item(
        `Which word cannot be made from ${base} without reusing letters?\n${shuffle([answer, ...choices], rng).join(' · ')}`,
        answer,
        choices,
        `Count repeated letters first. ${answer} needs ${answer.split(ch).length - 1} × ${ch}. ${base} supplies ${base.split(ch).length - 1}.`,
      );
    }
    case 'data-sufficiency': {
      const t = rInt(rng, 26, 70),
        x = rInt(rng, 3, 14);
      const choices = [
        'I alone',
        'II alone',
        'Either alone',
        'Both together only',
        'Even together insufficient',
      ];
      const facts = [
        `There are ${x - 1} people ahead of Ira.`,
        `There are ${t - x} people behind Ira.`,
        `There are ${t} people in line.`,
        `Ira is in the first half of the line.`,
        `Ira is ${x - 1} places behind the first person.`,
      ];
      const [u, v, k] = rPick(rng, [
        [0, 2, 0],
        [1, 0, 1],
        [4, 0, 2],
        [1, 2, 3],
        [2, 3, 4],
        [3, 1, 4],
        [2, 1, 3],
      ]);
      return item(
        `What is Ira’s position from the front of a single line?\nI. ${facts[u]}\nII. ${facts[v]}`,
        choices[k],
        choices.filter((_, i) => i !== k),
        k === 4
          ? 'A half-line constraint allows more than one possible rank.'
          : k === 3
            ? `Rank = total − people behind = ${t} − ${t - x} = ${x}. Neither fact gives both quantities alone.`
            : `Knowing exactly how many places separate Ira from the front gives rank ${x}. A total or a count behind alone cannot do so.`,
        'Hard',
      );
    }
    default:
      throw new Error('Unknown reasoning drill');
  }
}

function uniqueDrill(
  order: string[],
  count: number,
  rng: () => number,
  make: (s: string, r: () => number, i: number) => DrillQuestion,
) {
  const seen = new Set<string>(),
    out: DrillQuestion[] = [];
  for (let i = 0; i < count; i++) {
    for (let tries = 0; tries < 180; tries++) {
      const q = make(order[i % order.length], rng, i);
      const key =
        q.prompt +
        '|' +
        JSON.stringify(
          q.svgSpec?.kind === 'classification'
            ? Object.values(q.svgSpec.options)
                .map((t) => JSON.stringify(t))
                .sort()
            : (q.svgSpec?.shapes ?? []),
        );
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(q);
      break;
    }
  }
  return out;
}
export function generateReasoningSession(skillId: string, count: number, seed?: string) {
  const rng = makeRng(seed);
  const schedule = REASONING_DAILY_PLAN.flatMap((b) =>
    Array.from({ length: b.qs }, (_, i) => b.skills[i % b.skills.length]),
  );
  return uniqueDrill(skillId === 'mix' ? shuffle(schedule, rng) : [skillId], count, rng, genReasoningOne);
}

export interface VisualTile {
  angle: number;
  dots: number;
  solid: boolean;
}
export interface AbstractSvgSpec {
  kind: 'row' | 'single' | 'matrix' | 'analogy' | 'classification';
  shapes: VisualTile[];
  options: Record<string, VisualTile>;
}

export const ABSTRACT_SKILLS = [
  { id: 'figure-series', label: 'Figure Series', desc: 'Visual sequence recognition' },
  { id: 'figure-analogy', label: 'Figure Analogy', desc: 'Visual relationships' },
  { id: 'figure-classification', label: 'Figure Classification', desc: 'Odd figure out' },
  { id: 'figure-rotation', label: 'Figure Rotation', desc: 'Clockwise & anticlockwise' },
  { id: 'mirror-images', label: 'Mirror Images', desc: 'Reflect left to right, then turn' },
  { id: 'water-images', label: 'Water Images', desc: 'Reflect top to bottom, then turn' },
  { id: 'pattern-completion', label: 'Pattern Completion', desc: 'Complete visual patterns' },
  { id: 'mix', label: 'Mix Mode', desc: '20-Q daily visual drill' },
] as const;

export const ABSTRACT_DAILY_PLAN = [
  { label: 'Series and analogies', skills: ['figure-series', 'figure-analogy'], qs: 6, mins: 3 },
  {
    label: 'Classification and matrices',
    skills: ['figure-classification', 'pattern-completion'],
    qs: 6,
    mins: 3.5,
  },
  {
    label: 'Rotation and reflections',
    skills: ['figure-rotation', 'mirror-images', 'water-images', 'figure-rotation'],
    qs: 8,
    mins: 3.5,
  },
] as const;

function genAbstractOne(skill: string, rng: () => number, idx: number): DrillQuestion {
  const tile = (a: number, n: number, s: boolean): VisualTile => ({
    angle: ((a % 360) + 360) % 360,
    dots: ((((n - 1) % 4) + 4) % 4) + 1,
    solid: s,
  });
  const base = tile(rInt(rng, 0, 7) * 45, rInt(rng, 1, 4), rng() < 0.5);
  const step = rPick(rng, [45, 90, 135, -45, -90, -135]);
  const move = rPick(rng, [1, -1]),
    flip = rng() < 0.5;
  const advance = (t: VisualTile, k = 1) =>
    tile(t.angle + step * k, t.dots + move * k, flip && k % 2 ? t.solid === false : t.solid);
  const turn = (v: number) => `${Math.abs(v)}° ${v > 0 ? 'clockwise' : 'anticlockwise'}`;
  const rule = `Turn ${turn(step)}, ${move === 1 ? 'add' : 'remove'} one dot (cycle 1–4) and ${flip ? 'switch' : 'keep'} the fill.`;
  let answer = base,
    shapes = [base],
    kind: AbstractSvgSpec['kind'] = 'single';
  let prompt = '',
    why = '',
    choices: VisualTile[] = [];
  switch (skill) {
    case 'figure-series':
      kind = 'row';
      shapes = [0, 1, 2, 3].map((i) => advance(base, i));
      answer = advance(base, 4);
      prompt = 'Which tile continues the series? Track direction, dot count and fill.';
      why = rule;
      break;
    case 'figure-analogy': {
      kind = 'analogy';
      const other = tile(base.angle + rPick(rng, [45, 90, 135, 225]), base.dots + 2, !base.solid);
      shapes = [base, advance(base), other];
      answer = advance(other);
      prompt = 'Apply the change in the top pair to the bottom pair. Dot counts cycle from 1 to 4.';
      why = rule;
      break;
    }
    case 'pattern-completion': {
      kind = 'matrix';
      const down = rPick(rng, [90, 180, 270]);
      const cell = (r: number, c: number) =>
        advance(tile(base.angle + r * down, base.dots + 2 * r, r === 1 ? !base.solid : base.solid), c);
      shapes = Array.from({ length: 8 }, (_, i) => cell(Math.floor(i / 3), i % 3));
      answer = cell(2, 2);
      prompt = 'Complete the bottom row of the matrix. The same change applies across every row.';
      why = `Across a row, ${rule.charAt(0).toLowerCase() + rule.slice(1)} Check the last column by turning ${down}° clockwise, advancing two dots and switching fill at each downward step.`;
      break;
    }
    case 'figure-classification': {
      kind = 'classification';
      const parity = rng() < 0.5;
      const digits = shuffle([1, 2, 3, 4], rng);
      const common = digits.map((d, i) => tile(base.angle + i * step, d, (d % 2 === 0) === parity));
      const stray = rPick(rng, common);
      answer = tile(stray.angle + 180, stray.dots, !stray.solid);
      shapes = [];
      choices = [answer, ...common];
      prompt =
        'Which option breaks the rule relating the number of dots to the arrow fill? Ignore direction.';
      why = `In four tiles, an even count means ${parity ? 'solid' : 'outline'} and an odd count means ${parity ? 'outline' : 'solid'}.`;
      break;
    }
    case 'figure-rotation':
    case 'mirror-images':
    case 'water-images': {
      const mirror = skill === 'mirror-images',
        water = skill === 'water-images';
      const first = mirror
        ? -base.angle
        : water
          ? 180 - base.angle
          : base.angle + rPick(rng, [45, 90, 135, 180, 225]);
      const action = mirror
        ? 'Reflect the arrow left to right across a vertical mirror'
        : water
          ? 'Reflect the arrow top to bottom across a horizontal waterline'
          : `Rotate the arrow ${turn(first - base.angle)}`;
      prompt = `${action}, then turn it ${turn(step)}. Which result is correct? Dots stay fixed.`;
      answer = tile(first + step, base.dots, base.solid);
      why = `Measure clockwise from up. The first operation takes ${base.angle}° to ${(first + 360) % 360}°. Then turn ${turn(step)}.`;
      choices = [0, 45, -45, 90, -90, 135, -135, 180].map((a) =>
        tile(answer.angle + a, answer.dots, answer.solid),
      );
      break;
    }
    default:
      throw new Error('Unknown visual skill');
  }
  const { angle, dots, solid } = answer;
  if (!choices.length)
    choices = [
      answer,
      tile(angle + 90, dots, solid),
      tile(angle - 90, dots, solid),
      tile(angle, dots + 2, solid),
      tile(angle, dots, !solid),
    ];
  const options = Object.fromEntries(shuffle(choices.slice(0, 5), rng).map((t, i) => [ALPHA[i], t]));
  const key = Object.keys(options).find(
    (k) =>
      options[k] === answer ||
      (options[k].angle === angle && options[k].dots === dots && options[k].solid === solid),
  )!;
  return {
    id: `ar-${skill}-${idx}-${hashSeed(JSON.stringify([shapes, options]))}`,
    skill,
    category: ABSTRACT_SKILLS.find((s) => s.id === skill)!.label,
    difficulty: kind === 'single' || kind === 'classification' ? 'Medium' : 'Hard',
    prompt,
    options: Object.keys(options),
    answer: key,
    explanation: `${why} Option ${key} has a ${solid ? 'solid' : 'hollow'} arrow at ${angle}° and ${dots} dot${dots === 1 ? '' : 's'}.`,
    source: 'cet-visual-drill',
    svgSpec: { kind, shapes, options },
  };
}
export function generateAbstractSession(skillId: string, count: number, seed?: string) {
  const rng = makeRng(seed);
  const schedule = ABSTRACT_DAILY_PLAN.flatMap((b) =>
    Array.from({ length: b.qs }, (_, i) => b.skills[i % b.skills.length]),
  );
  return uniqueDrill(skillId === 'mix' ? shuffle(schedule, rng) : [skillId], count, rng, genAbstractOne);
}
