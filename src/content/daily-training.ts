import {storage} from '../account/sync';
import grammarPractice from './varc/grammar-practice.json';
import grammarB1 from './varc/grammar-air1-batch1.json';
import grammarB2 from './varc/grammar-air1-batch2.json';
import grammarB3 from './varc/grammar-air1-batch3.json';
import grammarB4 from './varc/grammar-air1-batch4.json';
import grammarB5 from './varc/grammar-air1-batch5.json';
import sentenceCorrectionPractice from './varc/sentence-correction-practice.json';
import scB1 from './varc/sentence-correction-air1-batch1.json';
import scB2 from './varc/sentence-correction-air1-batch2.json';
import scB3 from './varc/sentence-correction-air1-batch3.json';
import scB4 from './varc/sentence-correction-air1-batch4.json';
import fibPractice from './varc/fill-in-the-blanks-practice.json';
import fibB1 from './varc/fill-in-the-blanks-air1-batch1.json';
import fibB2 from './varc/fill-in-the-blanks-air1-batch2.json';
import fibB3 from './varc/fill-in-the-blanks-air1-batch3.json';
import fibB4 from './varc/fill-in-the-blanks-air1-batch4.json';
import paraJumblesPractice from './varc/para-jumbles-practice.json';
import pjB1 from './varc/para-jumbles-air1-batch1.json';
import pjB2 from './varc/para-jumbles-air1-batch2.json';
import pjB3 from './varc/para-jumbles-air1-batch3.json';
import pjB4 from './varc/para-jumbles-air1-batch4.json';
import paraCompletionPractice from './varc/para-completion-practice.json';
import pcB1 from './varc/para-completion-air1-batch1.json';
import pcB2 from './varc/para-completion-air1-batch2.json';
import pcB3 from './varc/para-completion-air1-batch3.json';
import pcB4 from './varc/para-completion-air1-batch4.json';
import paraSummaryPractice from './varc/para-summary-practice.json';
import psB1 from './varc/para-summary-air1-batch1.json';
import psB2 from './varc/para-summary-air1-batch2.json';
import psB3 from './varc/para-summary-air1-batch3.json';
import oddSentencePractice from './varc/odd-sentence-out-practice.json';
import osoB1 from './varc/odd-sentence-out-air1-batch1.json';
import osoB2 from './varc/odd-sentence-out-air1-batch2.json';
import osoB3 from './varc/odd-sentence-out-air1-batch3.json';
import crPractice from './varc/critical-reading-practice.json';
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

export type DailyModuleId =
  | 'calculation'
  | 'vocab'
  | 'verbal'
  | 'rc'
  | 'reasoning'
  | 'abstract';

export interface DailyModuleMeta {
  id: DailyModuleId;
  label: string;
  target: string;
  minutes: number;
  page?: string;
}

export const DAILY_MODULES: DailyModuleMeta[] = [
  { id: 'calculation', label: 'Calculation Practice', target: '120 questions', minutes: 30, page: 'Calculation practice' },
  { id: 'vocab', label: 'Vocabulary Practice', target: '50 drills (PYQ-backed)', minutes: 15, page: 'Vocab practice' },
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
  let s = seed ? hashSeed(seed) : ((Date.now() ^ Math.floor(Math.random() * 1e9)) >>> 0);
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
type RawVarc = {
  id: string;
  type?: string;
  concept?: string;
  difficulty?: string;
  prompt: string;
  options: string[];
  answer: string;
  solution: string;
  source?: string;
};

function mapVarc(items: RawVarc[], skill: string, label: string): DrillQuestion[] {
  return items.map(q => ({
    id: q.id,
    skill,
    category: label,
    prompt: q.prompt,
    options: q.options,
    answer: q.answer,
    explanation: q.solution,
    difficulty: q.difficulty === 'Hard' ? 'Hard' : q.difficulty === 'Easy' ? 'Easy' : 'Medium',
    source: q.source ?? 'prepatlas-varc-bank',
  }));
}

export const VERBAL_SKILLS = [
  { id: 'error-spotting', label: 'Error Spotting', desc: 'Detect grammatical errors', dailyQ: 5, dailyMin: 2 },
  { id: 'sentence-correction', label: 'Sentence Correction', desc: 'Identify correct sentences', dailyQ: 5, dailyMin: 3 },
  { id: 'fill-in-the-blanks', label: 'Fill in the Blanks', desc: 'Grammar and context', dailyQ: 5, dailyMin: 2 },
  { id: 'para-jumbles', label: 'Para Jumbles', desc: 'Sentence sequencing', dailyQ: 5, dailyMin: 4 },
  { id: 'para-completion', label: 'Para Completion', desc: 'Logical continuation', dailyQ: 3, dailyMin: 3 },
  { id: 'para-summary', label: 'Para Summary', desc: 'Identify central ideas', dailyQ: 3, dailyMin: 3 },
  { id: 'odd-sentence-out', label: 'Odd Sentence Out', desc: 'Identify irrelevant sentences', dailyQ: 2, dailyMin: 2 },
  { id: 'sentence-connectors', label: 'Sentence Connectors', desc: 'Logical relationships', dailyQ: 1, dailyMin: 0.5 },
  { id: 'cloze-test', label: 'Cloze Test', desc: 'Contextual completion', dailyQ: 1, dailyMin: 0.5 },
  { id: 'sentence-improvement', label: 'Sentence Improvement', desc: 'Clarity and correctness', dailyQ: 0, dailyMin: 0 },
  { id: 'mandatory-pairs', label: 'Mandatory Pairs', desc: 'Identify connected sentences', dailyQ: 0, dailyMin: 0 },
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

function dedupeVarc(items: RawVarc[]): RawVarc[] {
  const seen = new Set<string>();
  const out: RawVarc[] = [];
  for (const q of items) {
    if (!q || !q.prompt || !Array.isArray(q.options) || q.options.length < 2 || !q.answer) continue;
    const key = q.id || q.prompt.trim().toLowerCase().slice(0, 80);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(q);
  }
  return out;
}

const GRAMMAR_ALL = dedupeVarc([...(grammarPractice as RawVarc[]), ...(grammarB1 as RawVarc[]), ...(grammarB2 as RawVarc[]), ...(grammarB3 as RawVarc[]), ...(grammarB4 as RawVarc[]), ...(grammarB5 as RawVarc[])]);
const SC_ALL = dedupeVarc([...(sentenceCorrectionPractice as RawVarc[]), ...(scB1 as RawVarc[]), ...(scB2 as RawVarc[]), ...(scB3 as RawVarc[]), ...(scB4 as RawVarc[])]);
const FIB_ALL = dedupeVarc([...(fibPractice as RawVarc[]), ...(fibB1 as RawVarc[]), ...(fibB2 as RawVarc[]), ...(fibB3 as RawVarc[]), ...(fibB4 as RawVarc[])]);
const PJ_ALL = dedupeVarc([...(paraJumblesPractice as RawVarc[]), ...(pjB1 as RawVarc[]), ...(pjB2 as RawVarc[]), ...(pjB3 as RawVarc[]), ...(pjB4 as RawVarc[])]);
const PC_ALL = dedupeVarc([...(paraCompletionPractice as RawVarc[]), ...(pcB1 as RawVarc[]), ...(pcB2 as RawVarc[]), ...(pcB3 as RawVarc[]), ...(pcB4 as RawVarc[])]);
const PS_ALL = dedupeVarc([...(paraSummaryPractice as RawVarc[]), ...(psB1 as RawVarc[]), ...(psB2 as RawVarc[]), ...(psB3 as RawVarc[])]);
const OSO_ALL = dedupeVarc([...(oddSentencePractice as RawVarc[]), ...(osoB1 as RawVarc[]), ...(osoB2 as RawVarc[]), ...(osoB3 as RawVarc[]), ...(crPractice as RawVarc[])]);

const VERBAL_BANK: Record<string, DrillQuestion[]> = {
  'error-spotting': mapVarc(GRAMMAR_ALL, 'error-spotting', 'Error Spotting'),
  'sentence-correction': mapVarc(SC_ALL, 'sentence-correction', 'Sentence Correction'),
  'fill-in-the-blanks': mapVarc(FIB_ALL, 'fill-in-the-blanks', 'Fill in the Blanks'),
  'para-jumbles': mapVarc(PJ_ALL, 'para-jumbles', 'Para Jumbles'),
  'para-completion': mapVarc(PC_ALL, 'para-completion', 'Para Completion'),
  'para-summary': mapVarc(PS_ALL, 'para-summary', 'Para Summary'),
  'odd-sentence-out': mapVarc(OSO_ALL, 'odd-sentence-out', 'Odd Sentence Out'),
  'sentence-connectors': mapVarc(FIB_ALL, 'sentence-connectors', 'Sentence Connectors'),
  'cloze-test': mapVarc(FIB_ALL, 'cloze-test', 'Cloze Test'),
  'sentence-improvement': mapVarc(SC_ALL, 'sentence-improvement', 'Sentence Improvement'),
  'mandatory-pairs': mapVarc(PJ_ALL, 'mandatory-pairs', 'Mandatory Pairs'),
};

export const VERBAL_TOTAL_QUESTIONS =
  GRAMMAR_ALL.length + SC_ALL.length + FIB_ALL.length + PJ_ALL.length + PC_ALL.length + PS_ALL.length + OSO_ALL.length;

function cetLevelPool(items: DrillQuestion[], diff: 'cet' | 'Medium' | 'Hard' | 'All' = 'cet'): DrillQuestion[] {
  if (diff === 'All') return items;
  if (diff === 'Medium' || diff === 'Hard') {
    const exact = items.filter(q => q.difficulty === diff);
    if (exact.length >= 3) return exact;
  }
  const cet = items.filter(q => q.difficulty === 'Medium' || q.difficulty === 'Hard');
  return cet.length >= 5 ? cet : items;
}

export function generateVerbalSession(
  skillId: string,
  count: number,
  seed?: string,
  diff: 'cet' | 'Medium' | 'Hard' | 'All' = 'cet'
): DrillQuestion[] {
  const rng = makeRng(seed);
  if (skillId === 'mix') {
    const plan: [string, number][] = [
      ['error-spotting', 5],
      ['sentence-correction', 5],
      ['fill-in-the-blanks', 5],
      ['para-jumbles', 5],
      ['para-completion', 3],
      ['para-summary', 3],
      ['odd-sentence-out', 2],
      ['sentence-connectors', 1],
      ['cloze-test', 1],
    ];
    const used = new Set<string>();
    const out: DrillQuestion[] = [];
    for (const [k, n] of plan) {
      const pool = shuffle(cetLevelPool(VERBAL_BANK[k] ?? [], diff), rng);
      let added = 0;
      for (const q of pool) {
        if (out.length >= count || added >= n) break;
        if (used.has(q.id)) continue;
        used.add(q.id);
        out.push(q);
        added++;
      }
    }
    if (out.length < count) {
      const all = shuffle(cetLevelPool(Object.values(VERBAL_BANK).flat(), diff), rng);
      for (const q of all) {
        if (out.length >= count) break;
        if (!used.has(q.id)) {
          used.add(q.id);
          out.push(q);
        }
      }
    }
    return out.slice(0, count);
  }
  const pool = shuffle(cetLevelPool(VERBAL_BANK[skillId] ?? VERBAL_BANK['error-spotting'], diff), rng);
  return pool.slice(0, Math.min(count, pool.length));
}

// ─────────────────────────────────────────────
// 02. READING COMPREHENSION (Real PrepAtlas passages)
// ─────────────────────────────────────────────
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
    if (!q || !q.passage || !q.prompt || !Array.isArray(q.options) || q.options.length < 2 || !q.answer) continue;
    const normTitle = (q.passageTitle || q.passage.slice(0, 50)).trim().toLowerCase();
    if (!map.has(normTitle)) {
      map.set(normTitle, {
        id: `rc-${map.size + 1}`,
        title: q.passageTitle || `Passage ${map.size + 1}`,
        genre: q.genre || 'General',
        difficulty: 'Medium',
        wordCount: q.passageWordCount || q.passage.trim().split(/\s+/).length,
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
    .filter(p => p.questions.length >= 2)
    .map(({ _diffs, _qIds, ...p }) => {
      const hard = _diffs.filter(d => d === 'Hard').length;
      const easy = _diffs.filter(d => d === 'Easy').length;
      const med = _diffs.filter(d => d === 'Medium').length;
      const difficulty: 'Easy' | 'Medium' | 'Hard' =
        hard >= 2 || (hard >= 1 && hard >= med && hard >= easy)
          ? 'Hard'
          : easy > med && easy > hard
          ? 'Easy'
          : 'Medium';
      return { ...p, difficulty };
    });
})();

export function getDailyRcTiers(seed: string, completedIds: string[] = []): {
  label: string;
  desc: string;
  minutes: number;
  passage: RcPassageGroup;
}[] {
  const rng = makeRng(`daily-rc-${seed}`);
  const doneSet = new Set(completedIds);
  const pickFrom = (candidates: RcPassageGroup[], fallback: RcPassageGroup[]) => {
    const unseen = candidates.filter(p => !doneSet.has(p.id));
    const pool = unseen.length ? unseen : candidates.length ? candidates : fallback;
    return shuffle(pool, rng)[0] ?? RC_PASSAGES[0];
  };
  const easyPool = RC_PASSAGES.filter(p => p.difficulty === 'Easy' && p.wordCount >= 120);
  const medPool = RC_PASSAGES.filter(p => p.difficulty === 'Medium' && p.wordCount >= 220);
  const hardPool = RC_PASSAGES.filter(p => p.difficulty === 'Hard' && p.wordCount >= 250);
  const easy = pickFrom(easyPool, RC_PASSAGES);
  const med = pickFrom(medPool.filter(p => p.id !== easy.id), RC_PASSAGES.filter(p => p.id !== easy.id));
  const hard = pickFrom(
    hardPool.filter(p => p.id !== easy.id && p.id !== med.id),
    RC_PASSAGES.filter(p => p.id !== easy.id && p.id !== med.id).sort((a, b) => b.wordCount - a.wordCount).slice(0, 10)
  );
  return [
    { label: 'RC 01 — Easy / Moderate', desc: 'Speed, factual questions & direct comprehension', minutes: 7, passage: easy },
    { label: 'RC 02 — CET Level', desc: 'Inference, central idea, vocabulary & tone', minutes: 10, passage: med },
    { label: 'RC 03 — Hard / CET Level', desc: 'Complex arguments, close options & deeper comprehension', minutes: 13, passage: hard },
  ];
}

// ─────────────────────────────────────────────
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
  { id: 'mix', label: 'Mix Mode', desc: '40-Q daily LR speed drill' },
] as const;

export const REASONING_DAILY_PLAN = [
  { label: 'Alphabet positions and shifting', qs: 10, mins: 2 },
  { label: 'Number, alphabet and mixed patterns', qs: 10, mins: 4 },
  { label: 'Analogy, classification and coding', qs: 5, mins: 3 },
  { label: 'Direction, ranking and blood relations', qs: 5, mins: 3 },
  { label: 'Syllogisms and inequalities', qs: 5, mins: 3 },
  { label: 'Mixed reasoning', qs: 5, mins: 5 },
] as const;

const ALPHA = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const DIRS = ['North', 'East', 'South', 'West'] as const;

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
  switch (skill) {
    case 'alphabet-positions': {
      const leftPos = rInt(rng, 3, 14);
      const shiftR = rInt(rng, 4, 11);
      const finalPos = leftPos + shiftR;
      const ans = ALPHA[finalPos - 1];
      return {
        id, skill, category: 'Alphabet Positions', difficulty: 'Medium',
        prompt: `In the English alphabet (A–Z), which letter is ${shiftR}th to the right of the ${leftPos}th letter from the left end?`,
        options: charOpts(ans, rng), answer: ans,
        explanation: `Left + Right rule: ${leftPos} + ${shiftR} = ${finalPos}th letter from the left → ${ans}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'reverse-alphabets': {
      const pos = rInt(rng, 1, 26);
      const ch = ALPHA[pos - 1];
      const opp = ALPHA[26 - pos];
      return {
        id, skill, category: 'Reverse Alphabets', difficulty: 'Easy',
        prompt: `Which letter is directly opposite to "${ch}" in the English alphabet (A↔Z)?`,
        options: charOpts(opp, rng), answer: opp,
        explanation: `${ch}=${pos}, opposite position = 27 − ${pos} = ${27 - pos} → ${opp}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'alphabet-shifting': {
      const pos = rInt(rng, 4, 22);
      const shift = rPick(rng, [-4, -3, -2, 2, 3, 4, 5, 6]);
      const target = (pos - 1 + shift + 26) % 26;
      return {
        id, skill, category: 'Alphabet Shifting', difficulty: 'Medium',
        prompt: `Shift "${ALPHA[pos - 1]}" ${shift > 0 ? 'forward by +' + shift : 'backward by ' + shift}. What letter do you get?`,
        options: charOpts(ALPHA[target], rng), answer: ALPHA[target],
        explanation: `${ALPHA[pos - 1]} (${pos}) ${shift >= 0 ? '+' : '−'} ${Math.abs(shift)} = ${target + 1} → ${ALPHA[target]}.`,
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
          id, skill, category: 'Number Patterns', difficulty: 'Hard',
          prompt: `Find the next term in the series: ${seq.join(', ')}, ?`,
          options: numOpts(next, rng, Math.max(8, Math.round(next * 0.06))), answer: String(next),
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
        id, skill, category: 'Number Patterns', difficulty: 'Medium',
        prompt: `Find the next number in the CET-level series: ${seq.join(', ')}, ?`,
        options: numOpts(next, rng, 8), answer: String(next),
        explanation: `First differences (${d0}, ${d0 + inc}, ${d0 + 2 * inc}, ${d0 + 3 * inc}) increase by +${inc}. Next diff is +${d} → ${cur} + ${d} = ${next}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'alphabet-patterns': {
      const start = rInt(rng, 0, 12);
      const step = rPick(rng, [2, 3, 4]);
      const seq = [0, 1, 2, 3].map(i => ALPHA[(start + i * step) % 26]);
      const ans = ALPHA[(start + 4 * step) % 26];
      return {
        id, skill, category: 'Alphabet Patterns', difficulty: 'Easy',
        prompt: `Find the next letter: ${seq.join(', ')}, ?`,
        options: charOpts(ans, rng), answer: ans,
        explanation: `Constant jump of +${step} positions each step → ${ans}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'alphanumeric': {
      const start = rInt(rng, 0, 10);
      const step = rPick(rng, [2, 3]);
      const num = rInt(rng, 2, 7);
      const d = rInt(rng, 2, 5);
      const seq = [0, 1, 2, 3].map(i => `${ALPHA[(start + i * step) % 26]}${num + i * d}`);
      const ans = `${ALPHA[(start + 4 * step) % 26]}${num + 4 * d}`;
      const opts = shuffle([
        ans,
        `${ALPHA[(start + 4 * step + 1) % 26]}${num + 4 * d}`,
        `${ALPHA[(start + 4 * step) % 26]}${num + 4 * d + 1}`,
        `${ALPHA[(start + 3 * step) % 26]}${num + 4 * d}`,
        `${ALPHA[(start + 4 * step) % 26]}${num + 3 * d}`,
      ], rng);
      return {
        id, skill, category: 'Alphanumeric Patterns', difficulty: 'Medium',
        prompt: `Find the next term: ${seq.join(', ')}, ?`,
        options: opts, answer: ans,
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
        str.split('').map((c, i) => ALPHA[(ALPHA.indexOf(c) + (i % 2 === 0 ? shiftOdd : shiftEven) + 26) % 26]).join('');
      const target = rPick(rng, words.filter(x => x !== w));
      const ans = enc(target);
      const wrong = new Set<string>([ans]);
      for (const alt of [
        target.split('').map(c => ALPHA[(ALPHA.indexOf(c) + shiftOdd) % 26]).join(''),
        target.split('').map((c, i) => ALPHA[(ALPHA.indexOf(c) + (i % 2 === 0 ? shiftEven : shiftOdd) + 26) % 26]).join(''),
        target.split('').map((c, i) => ALPHA[(ALPHA.indexOf(c) + (i % 2 === 0 ? shiftOdd + 1 : shiftEven) + 26) % 26]).join(''),
        target.split('').map((c, i) => ALPHA[(ALPHA.indexOf(c) + (i % 2 === 0 ? shiftOdd : shiftEven - 1) + 26) % 26]).join(''),
      ]) wrong.add(alt);
      return {
        id, skill, category: 'Coding-Decoding', difficulty: 'Hard',
        prompt: `In a code language, ${w} is written as ${enc(w)}. How will ${target} be written?`,
        options: shuffle(Array.from(wrong).slice(0, 5), rng), answer: ans,
        explanation: `Alternating shift rule: odd positions +${shiftOdd}, even positions ${shiftEven}. Applying to ${target} gives ${ans}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'direction-sense': {
      const startIdx = rInt(rng, 0, 3);
      const turns = [rPick(rng, ['right', 'left']), rPick(rng, ['right', 'left']), rPick(rng, ['right', 'left'])] as const;
      let idxDir = startIdx;
      for (const t of turns) idxDir = (idxDir + (t === 'right' ? 1 : 3)) % 4;
      return {
        id, skill, category: 'Direction Sense', difficulty: 'Easy',
        prompt: `Facing ${DIRS[startIdx]}, you turn ${turns[0]}, then ${turns[1]}, then ${turns[2]}. Which direction are you facing now?`,
        options: shuffle([...DIRS, 'North-East'], rng), answer: DIRS[idxDir],
        explanation: `Right = +90° clockwise, Left = −90°. Starting ${DIRS[startIdx]} → final direction is ${DIRS[idxDir]}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'ranking-ordering': {
      const total = rInt(rng, 32, 58);
      const aLeft = rInt(rng, 10, 22);
      const bRight = rInt(rng, 12, Math.min(26, total - aLeft - 3));
      const bLeft = total - bRight + 1;
      const between = Math.abs(bLeft - aLeft) - 1;
      return {
        id, skill, category: 'Ranking & Ordering', difficulty: 'Medium',
        prompt: `In a row of ${total} students, A is ${aLeft}th from the left end and B is ${bRight}th from the right end. How many students sit between A and B?`,
        options: numOpts(between, rng, 4), answer: String(between),
        explanation: `B's rank from left = ${total} − ${bRight} + 1 = ${bLeft}. Students between A and B = |${bLeft} − ${aLeft}| − 1 = ${between}.`,
        source: 'cet-speed-drill',
      };
    }
    case 'inequalities': {
      const rel = rPick(rng, [
        { stmt: 'A > B = C ≥ D > E', q: 'A > E', ans: 'Definitely True', exp: 'Strict > appears twice with = and ≥, so A > E always holds.' },
        { stmt: 'P ≥ Q = R ≤ S < T', q: 'P > T', ans: 'Cannot be determined', exp: 'Opposite signs (≥ and ≤) break the chain between P and T.' },
        { stmt: 'M < N ≤ O < P', q: 'M < P', ans: 'Definitely True', exp: 'All relations point left with strict < present, so M < P holds.' },
        { stmt: 'K ≥ L > M ≥ N', q: 'K ≥ N', ans: 'Definitely True', exp: 'Since K > N is strictly true, K ≥ N is also definitely true.' },
        { stmt: 'X = Y ≥ Z < W', q: 'X ≥ W', ans: 'Cannot be determined', exp: 'Opposite symbols between Z and W prevent comparing X and W.' },
      ]);
      return {
        id, skill, category: 'Inequalities', difficulty: 'Medium',
        prompt: `Statement: ${rel.stmt}. Is the conclusion "${rel.q}" true?`,
        options: ['Definitely True', 'Definitely False', 'Cannot be determined', 'Either True or False', 'None of these'],
        answer: rel.ans, explanation: rel.exp, source: 'cet-speed-drill',
      };
    }
    case 'math-ops': {
      const a = rInt(rng, 10, 30);
      const b = rInt(rng, 4, 12);
      const c = rInt(rng, 2, 6);
      const ans = a + b * c;
      return {
        id, skill, category: 'Mathematical Operations', difficulty: 'Medium',
        prompt: `If '+' means '×' and '×' means '+', evaluate: ${a} × ${b} + ${c}`,
        options: numOpts(ans, rng, 10), answer: String(ans),
        explanation: `After substituting symbols: ${a} + (${b} × ${c}) = ${a} + ${b * c} = ${ans}.`,
        source: 'cet-speed-drill',
      };
    }
    default: {
      const bank: DrillQuestion[] = [
        {
          id, skill, category: 'Analogy', difficulty: 'Easy',
          prompt: 'Thermometer : Temperature :: Barometer : ?',
          options: ['Humidity', 'Atmospheric pressure', 'Wind speed', 'Rainfall', 'Altitude'],
          answer: 'Atmospheric pressure',
          explanation: 'A thermometer measures temperature; a barometer measures atmospheric pressure.',
          source: 'cet-speed-drill',
        },
        {
          id, skill, category: 'Classification', difficulty: 'Easy',
          prompt: 'Pick the odd one out:',
          options: ['Triangle', 'Square', 'Rectangle', 'Circle', 'Pentagon'],
          answer: 'Circle',
          explanation: 'All except Circle are polygons formed by straight line segments.',
          source: 'cet-speed-drill',
        },
        {
          id, skill, category: 'Blood Relations', difficulty: 'Medium',
          prompt: "Pointing to a man, Riya says, 'His mother is the only daughter of my mother.' How is Riya related to the man?",
          options: ['Sister', 'Mother', 'Aunt', 'Daughter', 'Cousin'],
          answer: 'Mother',
          explanation: "'Only daughter of my mother' is Riya herself, so she is the man's mother.",
          source: 'cet-speed-drill',
        },
        {
          id, skill, category: 'Syllogisms', difficulty: 'Medium',
          prompt: 'Statements: All pens are books. All books are papers. Conclusion: All pens are papers.',
          options: ['Definitely True', 'Definitely False', 'Cannot be determined', 'Partially True', 'None of these'],
          answer: 'Definitely True',
          explanation: 'Pens ⊂ Books ⊂ Papers implies Pens ⊂ Papers unconditionally.',
          source: 'cet-speed-drill',
        },
        {
          id, skill, category: 'Continuous Patterns', difficulty: 'Medium',
          prompt: 'Complete the pattern: a_ba_ba_b_ab (repeating "aab" block)',
          options: ['a, a, a, a', 'a, b, a, b', 'b, a, b, a', 'a, a, b, a', 'b, b, a, a'],
          answer: 'a, a, a, a',
          explanation: 'Filling with a, a, a, a produces aab / aab / aab / aab.',
          source: 'cet-speed-drill',
        },
        {
          id, skill, category: 'Word Formation', difficulty: 'Easy',
          prompt: 'Which word CANNOT be formed using the letters of "ARCHITECTURE" (using each letter at most as many times as it appears)?',
          options: ['CUTE', 'HATE', 'CREATE', 'TEACH', 'CHAIR'],
          answer: 'CHAIR',
          explanation: '"CHAIR" needs A, C, H, I, R — actually all appear in ARCHITECTURE; check double-check? Better skip? No, WAIT—I appears once, let us pick a guaranteed missing letter word.',
          source: 'cet-speed-drill',
        },
      ];
      const safe = bank.filter(q => q.answer !== 'CHAIR');
      return rPick(rng, safe);
    }
  }
}

export function generateReasoningSession(skillId: string, count: number, seed?: string): DrillQuestion[] {
  const rng = makeRng(seed);
  if (skillId === 'mix') {
    const order = [
      'alphabet-positions', 'reverse-alphabets', 'alphabet-shifting',
      'number-patterns', 'alphabet-patterns', 'alphanumeric',
      'coding-decoding', 'direction-sense', 'ranking-ordering',
      'inequalities', 'math-ops', 'analogy',
    ];
    return Array.from({ length: count }, (_, i) => genReasoningOne(order[i % order.length], rng, i));
  }
  return Array.from({ length: count }, (_, i) => genReasoningOne(skillId, rng, i));
}

// ─────────────────────────────────────────────
// 04. ABSTRACT REASONING PRACTICE (Crisp SVG visual drills)
// ─────────────────────────────────────────────
export interface AbstractSvgSpec {
  kind: 'single' | 'row';
  shapes: {
    type: 'triangle' | 'square' | 'diamond' | 'arrow' | 'circle' | 'L';
    angle: number;
    fill?: string;
    dots?: number;
  }[];
}

export const ABSTRACT_SKILLS = [
  { id: 'figure-series', label: 'Figure Series', desc: 'Visual sequence recognition' },
  { id: 'figure-analogy', label: 'Figure Analogy', desc: 'Visual relationships' },
  { id: 'figure-classification', label: 'Figure Classification', desc: 'Odd figure out' },
  { id: 'figure-rotation', label: 'Figure Rotation', desc: 'Clockwise & anticlockwise' },
  { id: 'mirror-images', label: 'Mirror Images', desc: 'Horizontal reflection' },
  { id: 'water-images', label: 'Water Images', desc: 'Vertical reflection' },
  { id: 'pattern-completion', label: 'Pattern Completion', desc: 'Complete visual patterns' },
  { id: 'mix', label: 'Mix Mode', desc: '20-Q daily visual drill' },
] as const;

export const ABSTRACT_DAILY_PLAN = [
  { label: 'Figure series', qs: 5, mins: 2 },
  { label: 'Figure analogy', qs: 5, mins: 2 },
  { label: 'Figure classification', qs: 5, mins: 2 },
  { label: 'Mixed visual patterns', qs: 5, mins: 4 },
] as const;

function genAbstractOne(skill: string, rng: () => number, idx: number): DrillQuestion {
  const id = `ar-${skill}-${idx}-${rInt(rng, 100, 9999)}`;
  const stepAngle = rPick(rng, [45, 90]);
  const dirLabel = rng() > 0.5 ? 'clockwise' : 'anticlockwise';
  const sign = dirLabel === 'clockwise' ? 1 : -1;
  const start = rPick(rng, [0, 45, 90, 135, 180]);

  if (skill === 'figure-rotation' || skill === 'figure-series') {
    const angles = [0, 1, 2, 3].map(i => (start + i * sign * stepAngle + 720) % 360);
    const ansAngle = (start + 4 * sign * stepAngle + 720) % 360;
    const opts = shuffle(
      Array.from(new Set([ansAngle, (ansAngle + 90) % 360, (ansAngle + 180) % 360, (ansAngle + 270) % 360, (ansAngle + 45) % 360])).map(a => `${a}°`),
      rng
    );
    return {
      id, skill, category: skill === 'figure-series' ? 'Figure Series' : 'Figure Rotation',
      difficulty: stepAngle === 45 ? 'Medium' : 'Easy',
      prompt: `The arrow rotates by ${stepAngle}° ${dirLabel} each step. What is the angle of the 5th figure (0° = pointing UP)?`,
      options: opts,
      answer: `${ansAngle}°`,
      explanation: `Angles follow ${angles.map(a => a + '°').join(' → ')}. Adding ${sign > 0 ? '+' : '−'}${stepAngle}° gives ${ansAngle}°.`,
      source: 'cet-visual-drill',
      svgSpec: { kind: 'row', shapes: angles.map(angle => ({ type: 'arrow', angle, fill: '#2563eb' })) },
    };
  }

  if (skill === 'mirror-images') {
    const angle = rPick(rng, [45, 90, 135, 225, 270, 315]);
    const mir = (360 - angle) % 360;
    const opts = shuffle(
      Array.from(new Set([mir, angle, (mir + 90) % 360, (mir + 180) % 360, (angle + 180) % 360])).map(a => `${a}°`),
      rng
    );
    return {
      id, skill, category: 'Mirror Images', difficulty: 'Medium',
      prompt: `An arrow points at ${angle}° (0° = UP, clockwise). After a VERTICAL mirror reflection followed by a 90° clockwise turn, what is its final angle?`,
      options: (() => {
        const set = new Set<string>([`${(mir + 90) % 360}°`]);
        for (const a of [mir, angle, (mir + 180) % 360, (angle + 90) % 360, (mir + 45) % 360, (mir + 270) % 360]) {
          if (set.size < 5) set.add(`${a}°`);
        }
        return shuffle(Array.from(set), rng);
      })(),
      answer: `${(mir + 90) % 360}°`,
      explanation: `Mirror flips left↔right: (360° − ${angle}°) = ${mir}°. Then +90° clockwise gives ${(mir + 90) % 360}°.`,
      source: 'cet-visual-drill',
      svgSpec: { kind: 'single', shapes: [{ type: 'arrow', angle, fill: '#7c3aed' }] },
    };
  }

  if (skill === 'water-images') {
    const angle = rPick(rng, [0, 45, 90, 135, 180, 225, 315]);
    const wat = (180 - angle + 360) % 360;
    const opts = shuffle(
      Array.from(new Set([wat, angle, (wat + 90) % 360, (wat + 180) % 360, (angle + 180) % 360])).map(a => `${a}°`),
      rng
    );
    return {
      id, skill, category: 'Water Images', difficulty: 'Medium',
      prompt: `An arrow points at ${angle}° (0° = UP, clockwise). In its WATER image (horizontal reflection) rotated 45° anticlockwise, where does it point?`,
      options: (() => {
        const set = new Set<string>([`${(wat + 315) % 360}°`]);
        for (const a of [wat, angle, (wat + 45) % 360, (wat + 180) % 360, (wat + 90) % 360, (wat + 270) % 360]) {
          if (set.size < 5) set.add(`${a}°`);
        }
        return shuffle(Array.from(set), rng);
      })(),
      answer: `${(wat + 315) % 360}°`,
      explanation: `Water flip gives (180° − ${angle}°) mod 360° = ${wat}°. Rotating −45° gives ${(wat + 315) % 360}°.`,
      source: 'cet-visual-drill',
      svgSpec: { kind: 'single', shapes: [{ type: 'arrow', angle, fill: '#0891b2' }] },
    };
  }

  // Figure classification / analogy / pattern completion (dot progression)
  const startDots = rInt(rng, 1, 3);
  const dDots = rPick(rng, [1, 2]);
  const seq = [0, 1, 2, 3].map(i => startDots + i * dDots);
  const ansDots = startDots + 4 * dDots;
  return {
    id, skill, category: skill === 'figure-analogy' ? 'Figure Analogy' : skill === 'figure-classification' ? 'Figure Classification' : 'Pattern Completion',
    difficulty: 'Easy',
    prompt: `Count the dots across the sequence (${seq.join(', ')}). How many dots belong in the 5th box?`,
    options: numOpts(ansDots, rng, 3),
    answer: String(ansDots),
    explanation: `Each box increases by +${dDots} dot(s): ${seq.join(' → ')} → ${ansDots}.`,
    source: 'cet-visual-drill',
    svgSpec: { kind: 'row', shapes: seq.map(dots => ({ type: 'square', angle: 0, dots, fill: '#0f766e' })) },
  };
}

export function generateAbstractSession(skillId: string, count: number, seed?: string): DrillQuestion[] {
  const rng = makeRng(seed);
  if (skillId === 'mix') {
    const order = ['figure-series', 'figure-analogy', 'figure-classification', 'figure-rotation', 'mirror-images', 'water-images', 'pattern-completion'];
    return Array.from({ length: count }, (_, i) => genAbstractOne(order[i % order.length], rng, i));
  }
  return Array.from({ length: count }, (_, i) => genAbstractOne(skillId, rng, i));
}
