import { storage } from '../account/sync';
import {
  CET_PYQ_ITEMS,
  CET_PYQ_AUDIT,
  CET_PYQ_COVERAGE,
  CET_PYQ_BY_YEAR,
  CET_PYQ_BY_SLOT,
  CET_PYQ_BY_CATEGORY,
  CET_PYQ_TOP_WORDS,
  CET_PYQ_P3_OPTIONS,
  CET_PYQ_YEARS,
  CET_PYQ_SLOTS,
  CET_PYQ_CATEGORIES,
  type PyqStatus,
  type VocabPriority,
} from './vocab-pyq-dataset';

export {
  CET_PYQ_ITEMS,
  CET_PYQ_AUDIT,
  CET_PYQ_COVERAGE,
  CET_PYQ_BY_YEAR,
  CET_PYQ_BY_SLOT,
  CET_PYQ_BY_CATEGORY,
  CET_PYQ_TOP_WORDS,
  CET_PYQ_P3_OPTIONS,
  CET_PYQ_YEARS,
  CET_PYQ_SLOTS,
  CET_PYQ_CATEGORIES,
  type PyqStatus,
  type VocabPriority,
};

export type VocabCategory = 'core' | 'usage' | 'combined';

export type VocabSkillId =
  | 'word-meanings'
  | 'synonyms'
  | 'antonyms'
  | 'root-words'
  | 'idioms-phrases'
  | 'phrasal-verbs'
  | 'confusing-words'
  | 'one-word-substitution'
  | 'contextual-vocabulary'
  | 'collocations'
  | 'spelling'
  | 'mix';

export type VocabDifficulty = 'easy' | 'medium' | 'hard' | 'expert';
export type VocabMode = 'untimed' | 'timed' | '15m';
export type VocabAnswerMode = 'mcq' | 'type';
export type VocabQuestionCount = 10 | 20 | 30 | 50;

export interface VocabSkillMeta {
  id: VocabSkillId;
  label: string;
  shortDesc: string;
  category: VocabCategory;
  learnFirst?: string;
}

export interface VocabItem {
  id: string;
  skill: Exclude<VocabSkillId, 'mix'>;
  difficulty: VocabDifficulty;
  prompt: string;
  term: string;
  answer: string;
  options: string[];
  hintTitle: string;
  hintBody: string;
  example: string;
  typeAnswerAllowed?: boolean;
  pyqStatus?: PyqStatus;
  verificationStatus?: string;
  priority?: VocabPriority;
  questionCategory?: string;
  year?: number | null;
  slot?: string;
  questionNumber?: string;
  sourceUrl?: string;
  repetitionCount?: number;
  wordFamily?: string;
  conflictNote?: string;
}

export interface VocabSkillStats {
  attempted: number;
  correct: number;
  totalSeconds: number;
  bestStreak: number;
}

export interface WordBankEntry {
  id: string;
  word: string;
  meaning: string;
  example: string;
  skill?: Exclude<VocabSkillId, 'mix'>;
  stage: number; // 0..4 (Leitner spaced repetition stages)
  due: string; // YYYY-MM-DD
  attempts: number;
  correct: number;
  addedAt: string;
  lastReviewedAt?: string;
}

export interface DailyVocabLog {
  learned?: string[];
  newWords: number;
  revisions: number;
  mcqs: number;
}

export interface VocabSessionSummary {
  id: string;
  skill: VocabSkillId;
  difficulty: VocabDifficulty;
  mode: VocabMode;
  at: string;
  attempted: number;
  correct: number;
  totalSeconds: number;
  avgSeconds: number;
  bestStreak: number;
  isDaily?: boolean;
}

export interface VocabPracticeStore {
  skills: Partial<Record<Exclude<VocabSkillId, 'mix'>, VocabSkillStats>>;
  sessions: VocabSessionSummary[];
  wordBank: WordBankEntry[];
  dailyLogs: Record<string, DailyVocabLog>;
  dailyBest: Record<string, { score: number; total: number; seconds: number }>;
  streakDays: number;
  lastPracticeDate: string;
  seenPyqIds?: string[];
  missedPyqIds?: string[];
  lastCustomConfig?: {
    topics: Exclude<VocabSkillId, 'mix'>[];
    difficulty: VocabDifficulty;
    mode: VocabMode;
    answerMode: VocabAnswerMode;
    count: VocabQuestionCount;
  };
}

export const DAILY_VOCAB_TARGET = {
  newWords: 10,
  revisions: 20,
  mcqs: 20,
  total: 50,
  minutes: 15,
};

export const SRS_INTERVALS_DAYS = [1, 2, 4, 8, 15] as const;

export const VOCAB_SKILLS: VocabSkillMeta[] = [
  // Core Vocabulary
  {
    id: 'word-meanings',
    label: 'Word Meanings',
    shortDesc: 'Master high-frequency exam vocabulary and precise definitions.',
    category: 'core',
    learnFirst: 'Focus on tone (+ / − / neutral) before memorizing exact glosses',
  },
  {
    id: 'synonyms',
    label: 'Synonyms',
    shortDesc: 'Pick the closest meaning under tight CET timing.',
    category: 'core',
    learnFirst: 'Eliminate opposite-tone choices first',
  },
  {
    id: 'antonyms',
    label: 'Antonyms',
    shortDesc: 'Spot exact opposites without getting trapped by near-synonyms.',
    category: 'core',
    learnFirst: 'Flip the polarity of prefixes (bene↔mal, eu↔dys)',
  },
  {
    id: 'root-words',
    label: 'Root Words',
    shortDesc: 'Decode unfamiliar words fast via Latin & Greek roots.',
    category: 'core',
    learnFirst: 'Group families like luc/lum, dict, spec, bene, mal',
  },
  // Usage & Accuracy
  {
    id: 'idioms-phrases',
    label: 'Idioms & Phrases',
    shortDesc: 'Nail figurative expressions asked in Verbal Ability.',
    category: 'usage',
    learnFirst: 'Visualize the literal image to lock the figurative meaning',
  },
  {
    id: 'phrasal-verbs',
    label: 'Phrasal Verbs',
    shortDesc: 'Distinguish subtle verb + preposition meanings.',
    category: 'usage',
    learnFirst: 'Track how particles shift action (off, out, up, through)',
  },
  {
    id: 'confusing-words',
    label: 'Confusing Words',
    shortDesc: 'Eliminate homophone and look-alike traps in seconds.',
    category: 'usage',
    learnFirst: 'Anchor each pair with a one-line contrast cue',
  },
  {
    id: 'one-word-substitution',
    label: 'One-word Substitution',
    shortDesc: 'Map precise phrases to a single exact term.',
    category: 'usage',
    learnFirst: 'Spot endings: -phobe, -phile, -logy, -cide, -ism',
  },
  {
    id: 'contextual-vocabulary',
    label: 'Contextual Vocabulary',
    shortDesc: 'Infer meaning and fit from sentence clues and contrast.',
    category: 'usage',
    learnFirst: 'Use pivot words (although, however, yet, thus)',
  },
  {
    id: 'collocations',
    label: 'Collocations',
    shortDesc: 'Lock in natural verb-noun and adjective-noun pairings.',
    category: 'usage',
    learnFirst: 'Listen for natural exam English (make a decision, take a risk)',
  },
  {
    id: 'spelling',
    label: 'Spelling',
    shortDesc: 'Catch tricky double letters and silent vowels instantly.',
    category: 'usage',
    learnFirst: 'Chunk syllables: oc-cur-rence, ac-com-mo-date',
  },
  // Combined
  {
    id: 'mix',
    label: 'Mix Mode',
    shortDesc: 'Random drills across all 11 vocabulary skills.',
    category: 'combined',
    learnFirst: 'Build fast switching between meaning, usage, and accuracy',
  },
];

export const VOCAB_SKILL_BY_ID = new Map(VOCAB_SKILLS.map((s) => [s.id, s]));
export const PRACTICEABLE_VOCAB_SKILLS = VOCAB_SKILLS.filter(
  (s): s is VocabSkillMeta & { id: Exclude<VocabSkillId, 'mix'> } => s.id !== 'mix',
);

export const VOCAB_DIFFICULTIES: { id: VocabDifficulty; label: string }[] = [
  { id: 'easy', label: 'Easy' },
  { id: 'medium', label: 'Medium' },
  { id: 'hard', label: 'Hard' },
  { id: 'expert', label: 'Expert' },
];

export const VOCAB_MODES: { id: VocabMode; label: string }[] = [
  { id: 'untimed', label: 'Untimed' },
  { id: 'timed', label: 'Timed' },
  { id: '15m', label: '15 Min Sprint' },
];

export const VOCAB_COUNTS: VocabQuestionCount[] = [10, 20, 30, 50];

// Curated high-yield competitive exam vocabulary bank across all 11 skills
export const VOCAB_BANK: VocabItem[] = [
  // ── Word Meanings ──
  {
    id: 'wm-1',
    skill: 'word-meanings',
    difficulty: 'easy',
    term: 'Pragmatic',
    prompt: 'What does "pragmatic" mean?',
    answer: 'Practical and realistic',
    options: ['Practical and realistic', 'Overly emotional', 'Secretive and sly', 'Stubbornly idealistic'],
    hintTitle: 'Root: pragma (deed/fact)',
    hintBody: 'Focused on what actually works in practice rather than pure theory.',
    example: 'She took a pragmatic approach to revision and focused on high-weightage chapters first.',
  },
  {
    id: 'wm-2',
    skill: 'word-meanings',
    difficulty: 'easy',
    term: 'Candid',
    prompt: 'What does "candid" mean?',
    answer: 'Truthful and straightforward',
    options: ['Truthful and straightforward', 'Polite but evasive', 'Calm and sleepy', 'Extremely careful'],
    hintTitle: 'Root: candere (to shine/white)',
    hintBody: 'Clear, unguarded, and open without hidden motives.',
    example: 'His candid feedback on the mock test exposed the real timing bottleneck.',
  },
  {
    id: 'wm-3',
    skill: 'word-meanings',
    difficulty: 'medium',
    term: 'Ephemeral',
    prompt: 'What does "ephemeral" mean?',
    answer: 'Lasting for a very short time',
    options: [
      'Lasting for a very short time',
      'Permanently fixed',
      'Difficult to understand',
      'Widely celebrated',
    ],
    hintTitle: 'Greek: epi + hemera (for a day)',
    hintBody: 'Literally lasting only a day — fleeting or transient.',
    example: 'Hype around an easy mock score is ephemeral if fundamentals are weak.',
  },
  {
    id: 'wm-4',
    skill: 'word-meanings',
    difficulty: 'medium',
    term: 'Ubiquitous',
    prompt: 'What does "ubiquitous" mean?',
    answer: 'Present everywhere at once',
    options: ['Present everywhere at once', 'Rare and priceless', 'Easily offended', 'Outdated and old'],
    hintTitle: 'Latin: ubique (everywhere)',
    hintBody: 'Think of smartphones — you see them everywhere.',
    example: 'Percentage calculations are ubiquitous across DI and Arithmetic sets.',
  },
  {
    id: 'wm-5',
    skill: 'word-meanings',
    difficulty: 'hard',
    term: 'Laconic',
    prompt: 'What does "laconic" mean?',
    answer: 'Using very few words',
    options: ['Using very few words', 'Speaking with great anger', 'Lacking confidence', 'Overly cheerful'],
    hintTitle: 'Origin: Laconia (Sparta)',
    hintBody: 'Spartans were famous for blunt, ultra-brief replies.',
    example: 'The mentor gave a laconic verdict: "Cut errors first."',
  },
  {
    id: 'wm-6',
    skill: 'word-meanings',
    difficulty: 'hard',
    term: 'Fastidious',
    prompt: 'What does "fastidious" mean?',
    answer: 'Very attentive to detail; hard to please',
    options: [
      'Very attentive to detail; hard to please',
      'Moving at high speed',
      'Careless with facts',
      'Easygoing and relaxed',
    ],
    hintTitle: 'Tone: precise / fussy',
    hintBody: 'Not about being "fast" — it means meticulous and exacting.',
    example: 'Fastidious checking of units prevents silly losses in Quant.',
  },
  {
    id: 'wm-7',
    skill: 'word-meanings',
    difficulty: 'expert',
    term: 'Equivocal',
    prompt: 'What does "equivocal" mean?',
    answer: 'Open to multiple interpretations; ambiguous',
    options: [
      'Open to multiple interpretations; ambiguous',
      'Spoken with equal volume',
      'Completely undeniable',
      'Harshly critical',
    ],
    hintTitle: 'Root: equi (equal) + voc (voice)',
    hintBody: 'Two voices equally plausible — intentionally unclear.',
    example: 'The official notice was equivocal about the exact shift timing.',
  },
  {
    id: 'wm-8',
    skill: 'word-meanings',
    difficulty: 'expert',
    term: 'Sycophant',
    prompt: 'What does "sycophant" mean?',
    answer: 'A flatterer seeking personal gain',
    options: ['A flatterer seeking personal gain', 'A quiet scholar', 'A fierce critic', 'A generous donor'],
    hintTitle: 'Tone: strongly negative',
    hintBody: 'Someone who excessively praises powerful people to gain favor.',
    example: 'Strong leaders surround themselves with critics, not sycophants.',
  },

  // ── Synonyms ──
  {
    id: 'syn-1',
    skill: 'synonyms',
    difficulty: 'easy',
    term: 'Diligent',
    prompt: 'Choose the closest synonym of "diligent":',
    answer: 'Industrious',
    options: ['Industrious', 'Indifferent', 'Impulsive', 'Frivolous'],
    hintTitle: 'Tone: positive work ethic',
    hintBody: 'Shows steady, careful effort every day.',
    example: 'Diligent daily practice beats weekend cramming.',
  },
  {
    id: 'syn-2',
    skill: 'synonyms',
    difficulty: 'easy',
    term: 'Reluctant',
    prompt: 'Choose the closest synonym of "reluctant":',
    answer: 'Hesitant',
    options: ['Hesitant', 'Eager', 'Reckless', 'Certain'],
    hintTitle: 'Tone: unwilling / slow to act',
    hintBody: 'Holding back before agreeing or acting.',
    example: 'Many aspirants are reluctant to analyze their worst mocks.',
  },
  {
    id: 'syn-3',
    skill: 'synonyms',
    difficulty: 'medium',
    term: 'Lucid',
    prompt: 'Choose the closest synonym of "lucid":',
    answer: 'Clear',
    options: ['Clear', 'Obscure', 'Harsh', 'Hasty'],
    hintTitle: 'Root: luc/lum (light)',
    hintBody: 'Easy to understand because it is well-lit and transparent.',
    example: 'A lucid explanation cuts solving time in half.',
  },
  {
    id: 'syn-4',
    skill: 'synonyms',
    difficulty: 'medium',
    term: 'Benevolent',
    prompt: 'Choose the closest synonym of "benevolent":',
    answer: 'Charitable',
    options: ['Charitable', 'Hostile', 'Stingy', 'Arrogant'],
    hintTitle: 'Root: bene (good) + vol (wish)',
    hintBody: 'Wishing good for others — kind and generous.',
    example: 'The benevolent alumnus funded free mock tests for students.',
  },
  {
    id: 'syn-5',
    skill: 'synonyms',
    difficulty: 'hard',
    term: 'Mitigate',
    prompt: 'Choose the closest synonym of "mitigate":',
    answer: 'Alleviate',
    options: ['Alleviate', 'Aggravate', 'Fabricate', 'Postpone'],
    hintTitle: 'Root: mitis (mild/soft)',
    hintBody: 'Make something less severe, painful, or risky.',
    example: 'Daily calculation drills mitigate time pressure in the final section.',
  },
  {
    id: 'syn-6',
    skill: 'synonyms',
    difficulty: 'hard',
    term: 'Tenacious',
    prompt: 'Choose the closest synonym of "tenacious":',
    answer: 'Persistent',
    options: ['Persistent', 'Fragile', 'Timid', 'Wasteful'],
    hintTitle: 'Root: ten (hold)',
    hintBody: 'Holding firmly to a goal without letting go.',
    example: 'Tenacious revision turned her weakest topic into a scoring area.',
  },
  {
    id: 'syn-7',
    skill: 'synonyms',
    difficulty: 'expert',
    term: 'Obfuscate',
    prompt: 'Choose the closest synonym of "obfuscate":',
    answer: 'Cloud',
    options: ['Cloud', 'Clarify', 'Validate', 'Accelerate'],
    hintTitle: 'Root: fusc (dark)',
    hintBody: 'Make something unclear, muddy, or hard to read.',
    example: 'Jargon can obfuscate a surprisingly simple arithmetic trick.',
  },
  {
    id: 'syn-8',
    skill: 'synonyms',
    difficulty: 'expert',
    term: 'Venerate',
    prompt: 'Choose the closest synonym of "venerate":',
    answer: 'Revere',
    options: ['Revere', 'Mock', 'Neglect', 'Imitate'],
    hintTitle: 'Tone: deep respect',
    hintBody: 'To regard someone or something with great awe and honor.',
    example: 'Mathematicians venerate elegant proofs over brute-force algebra.',
  },

  // ── Antonyms ──
  {
    id: 'ant-1',
    skill: 'antonyms',
    difficulty: 'easy',
    term: 'Abundant',
    prompt: 'Choose the best antonym of "abundant":',
    answer: 'Scarce',
    options: ['Scarce', 'Plentiful', 'Vivid', 'Generous'],
    hintTitle: 'Flip the quantity',
    hintBody: 'Abundant = plentiful; opposite = in short supply.',
    example: 'Time is scarce during the last ten minutes of the exam.',
  },
  {
    id: 'ant-2',
    skill: 'antonyms',
    difficulty: 'easy',
    term: 'Optimistic',
    prompt: 'Choose the best antonym of "optimistic":',
    answer: 'Pessimistic',
    options: ['Pessimistic', 'Confident', 'Practical', 'Cheerful'],
    hintTitle: 'Latin: optimum (best) ↔ pessimum (worst)',
    hintBody: 'Expecting the worst instead of the best outcome.',
    example: 'Stay realistic rather than pessimistic after one tough mock.',
  },
  {
    id: 'ant-3',
    skill: 'antonyms',
    difficulty: 'medium',
    term: 'Gregarious',
    prompt: 'Choose the best antonym of "gregarious":',
    answer: 'Solitary',
    options: ['Solitary', 'Sociable', 'Talkative', 'Loyal'],
    hintTitle: 'Root: grex (flock/herd)',
    hintBody: 'Gregarious means loving company; opposite = preferring to be alone.',
    example: 'Though gregarious by nature, he kept solitary mornings for deep study.',
  },
  {
    id: 'ant-4',
    skill: 'antonyms',
    difficulty: 'medium',
    term: 'Eloquence',
    prompt: 'Choose the best antonym of "eloquence":',
    answer: 'Inarticulateness',
    options: ['Inarticulateness', 'Fluency', 'Clarity', 'Persuasion'],
    hintTitle: 'Root: loqu (speak)',
    hintBody: 'Eloquence = smooth, expressive speech; flip to clumsy speech.',
    example: 'Nerves can turn eloquence into inarticulateness during interviews.',
  },
  {
    id: 'ant-5',
    skill: 'antonyms',
    difficulty: 'hard',
    term: 'Verbose',
    prompt: 'Choose the best antonym of "verbose":',
    answer: 'Concise',
    options: ['Concise', 'Wordy', 'Loud', 'Detailed'],
    hintTitle: 'Root: verbum (word)',
    hintBody: 'Verbose uses too many words; opposite = brief and clear.',
    example: 'Replace verbose notes with concise one-line formulas.',
  },
  {
    id: 'ant-6',
    skill: 'antonyms',
    difficulty: 'hard',
    term: 'Altruistic',
    prompt: 'Choose the best antonym of "altruistic":',
    answer: 'Selfish',
    options: ['Selfish', 'Selfless', 'Humble', 'Generous'],
    hintTitle: 'Root: alter (other)',
    hintBody: 'Caring for others vs caring only for oneself.',
    example: 'The motive sounded altruistic, yet turned out purely selfish.',
  },
  {
    id: 'ant-7',
    skill: 'antonyms',
    difficulty: 'expert',
    term: 'Transient',
    prompt: 'Choose the best antonym of "transient":',
    answer: 'Permanent',
    options: ['Permanent', 'Fleeting', 'Brief', 'Unstable'],
    hintTitle: 'Root: trans (across) + ire (go)',
    hintBody: 'Passing through quickly vs staying permanently.',
    example: 'Speed gains fade unless drills build permanent recall.',
  },
  {
    id: 'ant-8',
    skill: 'antonyms',
    difficulty: 'expert',
    term: 'Acquiesce',
    prompt: 'Choose the best antonym of "acquiesce":',
    answer: 'Resist',
    options: ['Resist', 'Comply', 'Accept', 'Yield'],
    hintTitle: 'Root: quies (quiet/rest)',
    hintBody: 'Acquiesce = quietly give in; opposite = push back actively.',
    example: 'Do not acquiesce to careless mistakes — resist the urge to rush blindly.',
  },

  // ── Root Words ──
  {
    id: 'rt-1',
    skill: 'root-words',
    difficulty: 'easy',
    term: 'bene-',
    prompt: 'The Latin root "bene-" means:',
    answer: 'Good / well',
    options: ['Good / well', 'Bad / evil', 'Fast / quick', 'Under / below'],
    hintTitle: 'Examples: benefit, benevolent, benediction',
    hintBody: 'Bene = good, paired directly opposite mal = bad.',
    example: 'Beneficial habits compound every single week.',
    typeAnswerAllowed: true,
  },
  {
    id: 'rt-2',
    skill: 'root-words',
    difficulty: 'easy',
    term: 'chron-',
    prompt: 'The Greek root "chron-" means:',
    answer: 'Time',
    options: ['Time', 'Sound', 'Place', 'Light'],
    hintTitle: 'Examples: chronology, synchronize, chronic',
    hintBody: 'Anything measuring or ordered by time uses chron-.',
    example: 'Review your mock errors in chronological order.',
    typeAnswerAllowed: true,
  },
  {
    id: 'rt-3',
    skill: 'root-words',
    difficulty: 'medium',
    term: 'spec / spect',
    prompt: 'The Latin root "spec / spect" means:',
    answer: 'To look / see',
    options: ['To look / see', 'To write', 'To speak', 'To bend'],
    hintTitle: 'Examples: inspect, perspective, spectator',
    hintBody: 'Looking closely or viewing from an angle.',
    example: 'Retrospect helps turn past losses into future accuracy.',
    typeAnswerAllowed: true,
  },
  {
    id: 'rt-4',
    skill: 'root-words',
    difficulty: 'medium',
    term: 'mal-',
    prompt: 'The Latin root "mal-" means:',
    answer: 'Bad / ill',
    options: ['Bad / ill', 'Many / much', 'Self', 'New'],
    hintTitle: 'Examples: malfunction, malice, dismal',
    hintBody: 'Signals negativity, harm, or poor quality.',
    example: 'A malevolent intent contrasts sharply with a benevolent one.',
    typeAnswerAllowed: true,
  },
  {
    id: 'rt-5',
    skill: 'root-words',
    difficulty: 'hard',
    term: 'loqu / loc',
    prompt: 'The Latin root "loqu / loc" means:',
    answer: 'To speak',
    options: ['To speak', 'To move', 'To know', 'To carry'],
    hintTitle: 'Examples: eloquent, loquacious, soliloquy',
    hintBody: 'Words about speech and talking.',
    example: 'A loquacious speaker uses far more words than necessary.',
    typeAnswerAllowed: true,
  },
  {
    id: 'rt-6',
    skill: 'root-words',
    difficulty: 'hard',
    term: 'phil-',
    prompt: 'The Greek root "phil-" means:',
    answer: 'Love / fondness',
    options: ['Love / fondness', 'Fear', 'Heat', 'Life'],
    hintTitle: 'Examples: philanthropist, bibliophile, philosophy',
    hintBody: 'Opposite of -phobe (fear/aversion).',
    example: 'A bibliophile collects and treasures books.',
    typeAnswerAllowed: true,
  },
  {
    id: 'rt-7',
    skill: 'root-words',
    difficulty: 'expert',
    term: 'eu-',
    prompt: 'The Greek prefix "eu-" means:',
    answer: 'Good / pleasant',
    options: ['Good / pleasant', 'Out / away', 'Against', 'Without'],
    hintTitle: 'Examples: euphoria, euphemism, eulogy',
    hintBody: 'Contrast with dys- (bad/difficult), as in utopia vs dystopia.',
    example: 'A eulogy speaks warmly in praise of someone.',
    typeAnswerAllowed: true,
  },

  // ── Idioms & Phrases ──
  {
    id: 'id-1',
    skill: 'idioms-phrases',
    difficulty: 'easy',
    term: 'Hit the nail on the head',
    prompt: 'What does "hit the nail on the head" mean?',
    answer: 'Identify the exact point or cause',
    options: [
      'Identify the exact point or cause',
      'Make a careless blunder',
      'Finish work too late',
      'Avoid a tough question',
    ],
    hintTitle: 'Visual cue',
    hintBody: 'Striking dead-center with precision.',
    example: 'Your diagnosis of slow fraction conversion hit the nail on the head.',
  },
  {
    id: 'id-2',
    skill: 'idioms-phrases',
    difficulty: 'easy',
    term: 'Break the ice',
    prompt: 'What does "break the ice" mean?',
    answer: 'Start conversation and ease tension',
    options: [
      'Start conversation and ease tension',
      'End a friendship abruptly',
      'Cancel a planned event',
      'Solve a math puzzle',
    ],
    hintTitle: 'Social cue',
    hintBody: 'Warming up an awkward or silent room.',
    example: 'A quick joke broke the ice before the group discussion started.',
  },
  {
    id: 'id-3',
    skill: 'idioms-phrases',
    difficulty: 'medium',
    term: 'Burn the midnight oil',
    prompt: 'What does "burn the midnight oil" mean?',
    answer: 'Work or study late into the night',
    options: [
      'Work or study late into the night',
      'Waste money recklessly',
      'Argue over small details',
      'Ignore important advice',
    ],
    hintTitle: 'Lamp imagery',
    hintBody: 'Oil lamps burned past midnight meant late-night study.',
    example: 'Consistent daytime focus beats burning the midnight oil before exams.',
  },
  {
    id: 'id-4',
    skill: 'idioms-phrases',
    difficulty: 'medium',
    term: 'Bite the bullet',
    prompt: 'What does "bite the bullet" mean?',
    answer: 'Face a difficult task with courage',
    options: [
      'Face a difficult task with courage',
      'Quit at the first obstacle',
      'Speak without thinking',
      'Delay a simple chore',
    ],
    hintTitle: 'Historical cue',
    hintBody: 'Enduring something unpleasant that cannot be avoided.',
    example: 'I decided to bite the bullet and drill cube roots until they stuck.',
  },
  {
    id: 'id-5',
    skill: 'idioms-phrases',
    difficulty: 'hard',
    term: 'Cutting corners',
    prompt: 'What does "cutting corners" mean?',
    answer: 'Doing something cheaply or carelessly to save effort',
    options: [
      'Doing something cheaply or carelessly to save effort',
      'Finding an elegant mathematical proof',
      'Turning sharply while driving',
      'Taking a fair break',
    ],
    hintTitle: 'Tone: negative shortcut',
    hintBody: 'Skipping vital steps at the cost of quality.',
    example: 'Cutting corners in mock analysis hides recurring error patterns.',
  },
  {
    id: 'id-6',
    skill: 'idioms-phrases',
    difficulty: 'hard',
    term: 'Call it a day',
    prompt: 'What does "call it a day" mean?',
    answer: 'Stop working for the rest of the day',
    options: [
      'Stop working for the rest of the day',
      'Start a brand-new project',
      'Argue about a deadline',
      'Celebrate prematurely',
    ],
    hintTitle: 'Routine cue',
    hintBody: 'Wrapping up a finished study or work block.',
    example: 'After 50 calculation drills and 20 vocab MCQs, call it a day.',
  },
  {
    id: 'id-7',
    skill: 'idioms-phrases',
    difficulty: 'expert',
    term: 'A blessing in disguise',
    prompt: 'What does "a blessing in disguise" mean?',
    answer: 'Something seeming bad that turns out beneficial',
    options: [
      'Something seeming bad that turns out beneficial',
      'A hidden penalty',
      'An obvious advantage',
      'A false promise',
    ],
    hintTitle: 'Contrast cue',
    hintBody: 'Unpleasant at first, valuable in hindsight.',
    example: 'A tough early mock was a blessing in disguise because it forced better pacing.',
  },

  // ── Phrasal Verbs ──
  {
    id: 'pv-1',
    skill: 'phrasal-verbs',
    difficulty: 'easy',
    term: 'Put off',
    prompt: 'What does the phrasal verb "put off" mean?',
    answer: 'Postpone',
    options: ['Postpone', 'Cancel forever', 'Put on clothes', 'Start early'],
    hintTitle: 'Particle: off = push away',
    hintBody: 'Push a task off to a later time.',
    example: 'Do not put off reviewing your error log until Sunday.',
  },
  {
    id: 'pv-2',
    skill: 'phrasal-verbs',
    difficulty: 'easy',
    term: 'Brush up on',
    prompt: 'What does "brush up on" mean?',
    answer: 'Refresh or revise an existing skill',
    options: [
      'Refresh or revise an existing skill',
      'Clean the desk',
      'Forget completely',
      'Ignore politely',
    ],
    hintTitle: 'Revision cue',
    hintBody: 'Lightly polishing knowledge you already learned once.',
    example: 'Spend ten minutes brushing up on roots and confusing pairs.',
  },
  {
    id: 'pv-3',
    skill: 'phrasal-verbs',
    difficulty: 'medium',
    term: 'Call off',
    prompt: 'What does "call off" mean?',
    answer: 'Cancel',
    options: ['Cancel', 'Delay briefly', 'Invite over', 'Announce loudly'],
    hintTitle: 'Contrast with put off',
    hintBody: 'Put off = postpone; call off = cancel altogether.',
    example: 'They had to call off the outdoor meetup due to heavy rain.',
  },
  {
    id: 'pv-4',
    skill: 'phrasal-verbs',
    difficulty: 'medium',
    term: 'Look into',
    prompt: 'What does "look into" mean?',
    answer: 'Investigate carefully',
    options: ['Investigate carefully', 'Admire briefly', 'Look upward', 'Search a dictionary'],
    hintTitle: 'Particle: into = deep inside',
    hintBody: 'Examine the root cause of a problem.',
    example: 'Look into why your accuracy drops after question 120.',
  },
  {
    id: 'pv-5',
    skill: 'phrasal-verbs',
    difficulty: 'hard',
    term: 'Turn down',
    prompt: 'What does "turn down" mean (in an offer context)?',
    answer: 'Reject or refuse',
    options: ['Reject or refuse', 'Accept happily', 'Improve slightly', 'Hand over'],
    hintTitle: 'Context clue',
    hintBody: 'Declining an offer, request, or proposal.',
    example: 'He turned down the distraction to protect his morning study slot.',
  },
  {
    id: 'pv-6',
    skill: 'phrasal-verbs',
    difficulty: 'hard',
    term: 'Carry out',
    prompt: 'What does "carry out" mean?',
    answer: 'Execute or complete a task',
    options: ['Execute or complete a task', 'Move outside', 'Leave behind', 'Postpone indefinitely'],
    hintTitle: 'Action cue',
    hintBody: 'Following through from plan to execution.',
    example: 'Carry out a timed 15-minute vocab drill every morning.',
  },

  // ── Confusing Words ──
  {
    id: 'cw-1',
    skill: 'confusing-words',
    difficulty: 'easy',
    term: 'Affect vs Effect',
    prompt: 'The new pacing strategy will positively ___ my score.',
    answer: 'affect',
    options: ['affect', 'effect', 'efface', 'afflict'],
    hintTitle: 'RAVEN rule',
    hintBody: 'Affect = Verb (action); Effect = Noun (result).',
    example: 'Sleep affects focus; better focus is the effect.',
  },
  {
    id: 'cw-2',
    skill: 'confusing-words',
    difficulty: 'easy',
    term: 'Accept vs Except',
    prompt: 'I solved every question ___ the last caselet.',
    answer: 'except',
    options: ['except', 'accept', 'expect', 'aspect'],
    hintTitle: 'Prefix: ex- = out',
    hintBody: 'Except excludes; accept receives.',
    example: 'Accept the mistake, review it, and move on.',
  },
  {
    id: 'cw-3',
    skill: 'confusing-words',
    difficulty: 'medium',
    term: 'Principal vs Principle',
    prompt: 'Honesty in self-analysis is a core ___ of AIR 1 prep.',
    answer: 'principle',
    options: ['principle', 'principal', 'principally', 'precedent'],
    hintTitle: 'Memory hook: rule = -le',
    hintBody: 'Principle = rule/belief (-le); Principal = head or main amount.',
    example: 'The school principal upheld every principle of fairness.',
  },
  {
    id: 'cw-4',
    skill: 'confusing-words',
    difficulty: 'medium',
    term: 'Compliment vs Complement',
    prompt: 'Speed drills ___ your conceptual lessons perfectly.',
    answer: 'complement',
    options: ['complement', 'compliment', 'compliance', 'complaint'],
    hintTitle: 'Memory hook: comple-te',
    hintBody: 'Complement (with an e) completes/pairs well; compliment (with an i) praises.',
    example: 'Thanks for the compliment — practice complements theory.',
  },
  {
    id: 'cw-5',
    skill: 'confusing-words',
    difficulty: 'hard',
    term: 'Elicit vs Illicit',
    prompt: 'The passage tries to ___ a clear contrast between two views.',
    answer: 'elicit',
    options: ['elicit', 'illicit', 'explicit', 'implicit'],
    hintTitle: 'Verb vs adjective',
    hintBody: 'Elicit = draw out (verb); illicit = illegal/forbidden (adjective).',
    example: 'Targeted questions elicit deeper understanding.',
  },
  {
    id: 'cw-6',
    skill: 'confusing-words',
    difficulty: 'hard',
    term: 'Allusion vs Illusion',
    prompt: 'The author made a subtle ___ to classical literature.',
    answer: 'allusion',
    options: ['allusion', 'illusion', 'elusion', 'delusion'],
    hintTitle: 'Reference vs trick',
    hintBody: 'Allusion = indirect reference; illusion = deceptive appearance.',
    example: 'An easy mock can create the illusion of full readiness.',
  },

  // ── One-word Substitution ──
  {
    id: 'ows-1',
    skill: 'one-word-substitution',
    difficulty: 'easy',
    term: 'Omniscient',
    prompt: 'One who knows everything:',
    answer: 'Omniscient',
    options: ['Omniscient', 'Omnipotent', 'Optimist', 'Orator'],
    hintTitle: 'omni (all) + sci (know)',
    hintBody: 'Potent = power; scient = knowledge.',
    example: 'The novel uses an omniscient narrator.',
  },
  {
    id: 'ows-2',
    skill: 'one-word-substitution',
    difficulty: 'easy',
    term: 'Philanthropist',
    prompt: 'A person who actively promotes human welfare through charity:',
    answer: 'Philanthropist',
    options: ['Philanthropist', 'Misanthrope', 'Pessimist', 'Cynic'],
    hintTitle: 'phil (love) + anthrop (human)',
    hintBody: 'Opposite of misanthrope (hater of humankind).',
    example: 'The philanthropist endowed scholarships across Maharashtra.',
  },
  {
    id: 'ows-3',
    skill: 'one-word-substitution',
    difficulty: 'medium',
    term: 'Stoic',
    prompt: 'A person who endures pain or hardship without showing complaint:',
    answer: 'Stoic',
    options: ['Stoic', 'Volatile', 'Fragile', 'Cynical'],
    hintTitle: 'Tone: calm endurance',
    hintBody: 'Steady and unshaken under pressure.',
    example: 'Stay stoic when a tricky puzzle eats two minutes — move on cleanly.',
  },
  {
    id: 'ows-4',
    skill: 'one-word-substitution',
    difficulty: 'medium',
    term: 'Ambiguous',
    prompt: 'Having more than one possible meaning or interpretation:',
    answer: 'Ambiguous',
    options: ['Ambiguous', 'Explicit', 'Literal', 'Redundant'],
    hintTitle: 'ambi- (both) + ag (drive)',
    hintBody: 'Can be driven in two directions.',
    example: 'Avoid ambiguous assumptions in data sufficiency questions.',
  },
  {
    id: 'ows-5',
    skill: 'one-word-substitution',
    difficulty: 'hard',
    term: 'Polyglot',
    prompt: 'A person who knows and uses several languages:',
    answer: 'Polyglot',
    options: ['Polyglot', 'Polymath', 'Pedagogue', 'Prodigy'],
    hintTitle: 'poly (many) + glot (tongue)',
    hintBody: 'Polymath = broad expertise; polyglot = many languages.',
    example: 'The polyglot interpreter switched smoothly between four languages.',
  },
  {
    id: 'ows-6',
    skill: 'one-word-substitution',
    difficulty: 'expert',
    term: 'Panacea',
    prompt: 'A remedy or solution supposed to cure all difficulties:',
    answer: 'Panacea',
    options: ['Panacea', 'Placebo', 'Paradox', 'Paradigm'],
    hintTitle: 'pan (all) + akos (cure)',
    hintBody: 'Often used skeptically — no single shortcut is a panacea.',
    example: 'Speed tricks help, but they are not a panacea for weak concepts.',
  },

  // ── Contextual Vocabulary ──
  {
    id: 'ctx-1',
    skill: 'contextual-vocabulary',
    difficulty: 'easy',
    term: 'Resilient',
    prompt: 'Although the first mock score was low, she stayed ___ and improved steadily.',
    answer: 'resilient',
    options: ['resilient', 'apathetic', 'arrogant', 'erratic'],
    hintTitle: 'Pivot word: Although',
    hintBody: 'Contrast demands a positive bounce-back quality after a low score.',
    example: 'Resilient learners recover fast from setbacks.',
  },
  {
    id: 'ctx-2',
    skill: 'contextual-vocabulary',
    difficulty: 'medium',
    term: 'Meticulous',
    prompt: 'Because he kept a ___ error log, he rarely repeated the same mistake twice.',
    answer: 'meticulous',
    options: ['meticulous', 'haphazard', 'negligent', 'brief'],
    hintTitle: 'Cause-and-effect clue',
    hintBody: 'Rarely repeating mistakes signals careful, thorough tracking.',
    example: 'Meticulous review separates 99th percentile from 99.99.',
  },
  {
    id: 'ctx-3',
    skill: 'contextual-vocabulary',
    difficulty: 'medium',
    term: 'Plausible',
    prompt: 'At first glance the shortcut looked ___, yet testing it on edge cases proved it wrong.',
    answer: 'plausible',
    options: ['plausible', 'absurd', 'impossible', 'trivial'],
    hintTitle: 'Pivot word: yet',
    hintBody: 'Before "yet", the shortcut must seem believable/reasonable.',
    example: 'A plausible distractor traps students who skip checking units.',
  },
  {
    id: 'ctx-4',
    skill: 'contextual-vocabulary',
    difficulty: 'hard',
    term: 'Prudent',
    prompt: 'It is ___ to skip a time-sink puzzle early rather than jeopardize twenty easier marks.',
    answer: 'prudent',
    options: ['prudent', 'reckless', 'naive', 'impulsive'],
    hintTitle: 'Judgment clue',
    hintBody: 'Wise, careful decision-making with foresight.',
    example: 'Prudent question selection maximizes total score.',
  },
  {
    id: 'ctx-5',
    skill: 'contextual-vocabulary',
    difficulty: 'expert',
    term: 'Trenchant',
    prompt: 'Her ___ critique cut straight through the fluff and pinpointed the flawed premise.',
    answer: 'trenchant',
    options: ['trenchant', 'vague', 'timid', 'rambling'],
    hintTitle: 'Context clue: cut straight through',
    hintBody: 'Sharp, incisive, and powerfully clear.',
    example: 'Trenchant feedback saves hours of directionless revision.',
  },

  // ── Collocations ──
  {
    id: 'col-1',
    skill: 'collocations',
    difficulty: 'easy',
    term: 'make a decision',
    prompt: 'Choose the most natural collocation: "___ a decision"',
    answer: 'make',
    options: ['make', 'do', 'create', 'perform'],
    hintTitle: 'Natural verb-noun pair',
    hintBody: 'Standard English always says "make a decision".',
    example: 'Make a decision quickly and stick to the plan.',
  },
  {
    id: 'col-2',
    skill: 'collocations',
    difficulty: 'easy',
    term: 'take a risk',
    prompt: 'Choose the most natural collocation: "___ a risk"',
    answer: 'take',
    options: ['take', 'make', 'do', 'hold'],
    hintTitle: 'Exam English pairing',
    hintBody: 'We "take a risk" or "run a risk", not "make a risk".',
    example: 'Take a calculated risk only when you can eliminate two options.',
  },
  {
    id: 'col-3',
    skill: 'collocations',
    difficulty: 'medium',
    term: 'draw a conclusion',
    prompt: 'Choose the most natural collocation: "___ a conclusion"',
    answer: 'draw',
    options: ['draw', 'pull', 'build', 'throw'],
    hintTitle: 'Reasoning idiom',
    hintBody: 'Standard academic English pairs "draw" with "conclusion".',
    example: 'Do not draw a conclusion from a single mock test.',
  },
  {
    id: 'col-4',
    skill: 'collocations',
    difficulty: 'medium',
    term: 'pay attention',
    prompt: 'Choose the most natural collocation: "___ attention"',
    answer: 'pay',
    options: ['pay', 'give', 'put', 'send'],
    hintTitle: 'Everyday pairing',
    hintBody: '"Pay attention to" is the fixed English collocation.',
    example: 'Pay attention to sign flips in inequalities.',
  },
  {
    id: 'col-5',
    skill: 'collocations',
    difficulty: 'hard',
    term: 'pose a threat',
    prompt: 'Choose the most natural collocation: "___ a threat"',
    answer: 'pose',
    options: ['pose', 'do', 'hand', 'build'],
    hintTitle: 'Formal usage',
    hintBody: '"Pose a threat / challenge / question" is standard formal phrasing.',
    example: 'Overconfidence can pose a threat to accuracy on easy questions.',
  },
  {
    id: 'col-6',
    skill: 'collocations',
    difficulty: 'hard',
    term: 'strong correlation',
    prompt: 'Choose the most natural collocation: "a ___ correlation"',
    answer: 'strong',
    options: ['strong', 'heavy', 'tall', 'loud'],
    hintTitle: 'Adjective-noun pair',
    hintBody: 'Data writing uses "strong/weak correlation", never "heavy".',
    example: 'There is a strong correlation between daily drills and speed.',
  },

  // ── Spelling ──
  {
    id: 'sp-1',
    skill: 'spelling',
    difficulty: 'easy',
    term: 'Occurrence',
    prompt: 'Choose the correctly spelled word:',
    answer: 'occurrence',
    options: ['occurrence', 'occurence', 'ocurrence', 'occurrance'],
    hintTitle: 'Double c, double r, -ence',
    hintBody: 'Split it: oc-cur-rence.',
    example: 'Careless errors became a rare occurrence.',
    typeAnswerAllowed: true,
  },
  {
    id: 'sp-2',
    skill: 'spelling',
    difficulty: 'easy',
    term: 'Separate',
    prompt: 'Choose the correctly spelled word:',
    answer: 'separate',
    options: ['separate', 'seperate', 'seperete', 'saparate'],
    hintTitle: 'Memory hook: "a rat" inside',
    hintBody: 'sep-A-rat-e — never "seperate".',
    example: 'Keep a separate notebook for formulas and errors.',
    typeAnswerAllowed: true,
  },
  {
    id: 'sp-3',
    skill: 'spelling',
    difficulty: 'medium',
    term: 'Accommodate',
    prompt: 'Choose the correctly spelled word:',
    answer: 'accommodate',
    options: ['accommodate', 'accomodate', 'acommodate', 'accommodete'],
    hintTitle: 'Two c’s, two m’s',
    hintBody: 'Think: room enough for double c and double m.',
    example: 'The schedule can accommodate 15 minutes of daily vocab.',
    typeAnswerAllowed: true,
  },
  {
    id: 'sp-4',
    skill: 'spelling',
    difficulty: 'medium',
    term: 'Maintenance',
    prompt: 'Choose the correctly spelled word:',
    answer: 'maintenance',
    options: ['maintenance', 'maintainance', 'maintenence', 'maintanance'],
    hintTitle: 'Starts main-ten-, not maintain-',
    hintBody: 'Chunk it as main-ten-ance.',
    example: 'Spaced repetition is low-effort maintenance for vocabulary.',
    typeAnswerAllowed: true,
  },
  {
    id: 'sp-5',
    skill: 'spelling',
    difficulty: 'hard',
    term: 'Perseverance',
    prompt: 'Choose the correctly spelled word:',
    answer: 'perseverance',
    options: ['perseverance', 'perserverance', 'perseverence', 'perseveranse'],
    hintTitle: 'Think: severe + ance',
    hintBody: 'Per-sever-ance — only one "r" before "v".',
    example: 'Perseverance matters more than raw speed on day one.',
    typeAnswerAllowed: true,
  },
  {
    id: 'sp-6',
    skill: 'spelling',
    difficulty: 'expert',
    term: 'Supersede',
    prompt: 'Choose the correctly spelled word:',
    answer: 'supersede',
    options: ['supersede', 'supercede', 'superscede', 'superceed'],
    hintTitle: 'Ends in -sede (not -cede)',
    hintBody: 'Only English word ending in -sede.',
    example: 'Updated exam notices supersede tentative dates.',
    typeAnswerAllowed: true,
  },
];

// Deterministic PRNG for daily seeded drills
function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seed?: string): () => number {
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

function shuffle<T>(items: T[], rng: () => number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Context first. The clue explains why the near alternative fails.
const contextWords = [
  ['tentative', 'provisional', 'conclusive', 'The date is tentative until inspectors approve the venue.'],
  [
    'equivocal',
    'open to multiple interpretations',
    'unmistakable',
    'Her equivocal reply could be read as either consent or refusal.',
  ],
  [
    'untenable',
    'impossible to defend',
    'unpopular but sound',
    'The timestamp made his account of the journey untenable.',
  ],
  ['sporadic', 'irregular', 'continuous', 'Sporadic showers interrupted an otherwise dry month.'],
  [
    'tacit',
    'understood without being said',
    'stated explicitly',
    'No vote took place, but the proposal received tacit approval.',
  ],
  [
    'specious',
    'plausible but misleading',
    'carefully verified',
    'The specious argument relied on a change in the definition of success.',
  ],
  ['conspicuous', 'easily noticed', 'secret', 'An empty chair was conspicuous in the crowded hall.'],
  [
    'perfunctory',
    'done with little care',
    'meticulous',
    'His perfunctory inspection took seconds and missed a large crack.',
  ],
  [
    'reconcile',
    'bring into agreement',
    'keep separate',
    'She tried to reconcile the conflicting versions of the ledger.',
  ],
  [
    'corroborate',
    'support with further evidence',
    'disprove',
    'The camera footage helped corroborate the witness’s account.',
  ],
  ['exacerbate', 'make worse', 'relieve', 'Closing the second gate would exacerbate congestion.'],
  [
    'forestall',
    'prevent in advance',
    'repair afterwards',
    'The town cleared the drains to forestall flooding.',
  ],
  [
    'concede',
    'admit reluctantly',
    'deny outright',
    'Even the critic had to concede that the programme had helped.',
  ],
  [
    'scrutinise',
    'examine closely',
    'accept uncritically',
    'The auditor will scrutinise every invoice before clearing payment.',
  ],
  ['preclude', 'rule out', 'make likely', 'A lack of space would preclude the use of a large crane.'],
  [
    'vindicate',
    'show to be justified',
    'prove mistaken',
    'The later findings would vindicate the earlier warning.',
  ],
  ['defer', 'postpone', 'cancel permanently', 'The board will defer its decision until Friday.'],
  ['allay', 'ease', 'intensify', 'The inspection report helped allay fears about safety.'],
  [
    'inadvertent',
    'unintentional',
    'calculated',
    'The omission was inadvertent and was corrected as soon as it was noticed.',
  ],
  ['onerous', 'burdensome', 'effortless', 'The onerous paperwork took the staff a week to finish.'],
  [
    'anomalous',
    'departing from the usual pattern',
    'representative',
    'One anomalous value stood far outside the normal range.',
  ],
  [
    'disparate',
    'markedly different',
    'closely similar',
    'The museum brought together disparate traditions from three continents.',
  ],
  ['cursory', 'quick and superficial', 'thorough', 'A cursory glance at the index missed the second entry.'],
  [
    'incongruous',
    'out of place',
    'well suited',
    'A brass band seemed incongruous in the silent reading room.',
  ],
  [
    'cogent',
    'clear and convincing',
    'weakly reasoned',
    'A cogent case built on independently checked figures persuaded the panel.',
  ],
  [
    'plausible',
    'apparently reasonable',
    'proved beyond doubt',
    'A plausible explanation still needs to be tested.',
  ],
  [
    'arbitrary',
    'based on no consistent rule',
    'carefully standardised',
    'With no agreed criteria, the selection seemed arbitrary.',
  ],
  [
    'negligible',
    'too small to matter',
    'decisive',
    'The price difference was negligible compared with the delivery fee.',
  ],
  [
    'impartial',
    'free from favouritism',
    'uninformed',
    'An impartial judge must give both sides an equal hearing.',
  ],
  ['reluctant', 'unwilling', 'eager', 'She was reluctant to sign before reading the final clause.'],
];
const usage: VocabItem[] = contextWords.map(([term, meaning, trap, example], i) => {
  const verb = i >= 8 && i < 18;
  const other = contextWords.filter(([w], j) => w !== term && (j >= 8 && j < 18) === verb);
  const opts = shuffle(other, createRng('ctx-' + i)).slice(0, 3);
  return {
    id: 'usage-' + term,
    skill: 'contextual-vocabulary',
    difficulty: i % 3 === 0 ? 'medium' : 'hard',
    term,
    prompt: example + '\nWhat does “' + term + '” mean here?',
    answer: meaning,
    options: [meaning, trap, ...opts.map((x) => x[1])],
    hintTitle: 'Read the surrounding clause',
    hintBody: `“${term}” means ${meaning}. The sentence does not support “${trap}”.`,
    example,
  };
});
// Short usage contrasts, kept separate from the past-paper archive.
const applications: Array<[VocabItem['skill'], string, string, string, string, string, string]> = [
  [
    'root-words',
    'aud',
    'In audible and auditorium, the root aud relates to…',
    'hearing',
    'speaking',
    'seeing',
    'An audience listens.',
  ],
  [
    'root-words',
    'dict',
    'What does dict suggest in dictate and predict?',
    'say',
    'count',
    'carry',
    'A prediction says something in advance.',
  ],
  [
    'root-words',
    'graph',
    'What does graph mean in autograph and biography?',
    'write',
    'measure',
    'move',
    'An autograph is something written by the person.',
  ],
  [
    'root-words',
    'port',
    'The common sense of port in transport and portable is…',
    'carry',
    'stop',
    'divide',
    'A portable tool can be carried.',
  ],
  [
    'root-words',
    'cred',
    'What idea links credible and incredulous?',
    'belief',
    'growth',
    'time',
    'A credible witness is believable.',
  ],
  [
    'phrasal-verbs',
    'phase out',
    'The factory will phase out the older model over two years. What will it do?',
    'discontinue it gradually',
    'repair it at once',
    'promote it abroad',
    'The two-year transition signals a gradual end.',
  ],
  [
    'phrasal-verbs',
    'rule out',
    'The test failed to rule out an infection. What could it not do?',
    'exclude that possibility',
    'prove the cause',
    'identify a cure',
    'An infection remains possible.',
  ],
  [
    'phrasal-verbs',
    'back up',
    'Can you back up your claim with records?',
    'support it with evidence',
    'withdraw it',
    'delay it',
    'The records would support the claim.',
  ],
  [
    'phrasal-verbs',
    'play down',
    'The company tried to play down the delay. What did it do?',
    'made it seem less serious',
    'extended it',
    'announced it earlier',
    'Playing something down minimises its importance.',
  ],
  [
    'phrasal-verbs',
    'fall through',
    'The sale fell through when the buyer withdrew. What happened?',
    'the deal failed',
    'the price doubled',
    'the deal closed',
    'Withdrawal prevented completion.',
  ],
  [
    'confusing-words',
    'stationary / stationery',
    'The truck remained ___ while the goods were unloaded.',
    'stationary',
    'stationery',
    'stationarily',
    'Stationary means still. Stationery refers to writing materials.',
  ],
  [
    'confusing-words',
    'discreet / discrete',
    'The dataset contains four ___ categories with no overlap.',
    'discrete',
    'discreet',
    'discretionary',
    'Discrete means separate. Discreet means tactful.',
  ],
  [
    'confusing-words',
    'cite / sight',
    'Please ___ the original study in your report.',
    'cite',
    'sight',
    'site',
    'Cite means refer to a source.',
  ],
  [
    'confusing-words',
    'ensure / insure',
    'Check the latch to ___ that the gate stays shut.',
    'ensure',
    'insure against',
    'assure of',
    'Ensure means make certain.',
  ],
  [
    'confusing-words',
    'adapt / adopt',
    'We must ___ the existing text for a much younger audience.',
    'adapt',
    'adept',
    'adopt from',
    'Adapt means modify to suit new conditions.',
  ],
  [
    'one-word-substitution',
    'Iconoclast',
    'Someone who challenges cherished beliefs or institutions is an…',
    'Iconoclast',
    'Archivist',
    'Apologist',
    'An iconoclast attacks established beliefs.',
  ],
  [
    'one-word-substitution',
    'Epitaph',
    'An inscription in memory of a person on a tomb is an…',
    'Epitaph',
    'Epigraph',
    'Epilogue',
    'An epitaph commemorates the deceased.',
  ],
  [
    'one-word-substitution',
    'Bibliophile',
    'Someone who loves books is a…',
    'Bibliophile',
    'Bibliographer',
    'Cartographer',
    'A bibliographer compiles lists of books. A bibliophile loves them.',
  ],
  [
    'one-word-substitution',
    'Anachronism',
    'A wristwatch in a drama set in ancient Rome is an…',
    'Anachronism',
    'Analogy',
    'Anecdote',
    'An anachronism belongs to a different period.',
  ],
  [
    'one-word-substitution',
    'Retraction',
    'The formal withdrawal of a published claim is a…',
    'Retraction',
    'Recollection',
    'Rebuttal',
    'A rebuttal argues against a claim. A retraction withdraws it.',
  ],
  [
    'collocations',
    'bear in mind',
    'Please ___ in mind that prices may change.',
    'bear',
    'keep up',
    'carry',
    'Bear in mind means remember or consider.',
  ],
  [
    'collocations',
    'meet a deadline',
    'We hired an editor to help us ___ the deadline.',
    'meet',
    'attend',
    'arrive',
    'Meet a deadline means finish by the specified time.',
  ],
  [
    'collocations',
    'raise concerns',
    'Inspectors may ___ concerns about the design.',
    'raise',
    'rise',
    'arise',
    'Raise takes an object. Rise and arise do not.',
  ],
  [
    'collocations',
    'take precedence',
    'Emergency calls ___ precedence over routine enquiries.',
    'take',
    'make',
    'put',
    'Take precedence means have priority.',
  ],
  [
    'collocations',
    'heavy rain',
    'The fixture was cancelled after ___ rain flooded the field.',
    'heavy',
    'strong',
    'high',
    'Heavy rain is the usual combination.',
  ],
  [
    'spelling',
    'Conscientious',
    'Choose the correct spelling for careful and diligent.',
    'Conscientious',
    'Consciencious',
    'Consientious',
    'Look for the sequence sci followed by entious.',
  ],
  [
    'spelling',
    'Privilege',
    'Which spelling means a special right?',
    'Privilege',
    'Priviledge',
    'Privelege',
    'There is no d in privilege.',
  ],
  [
    'spelling',
    'Questionnaire',
    'Choose the correct spelling of a written survey form.',
    'Questionnaire',
    'Questionaire',
    'Questionnair',
    'Remember the double n and final e.',
  ],
  [
    'spelling',
    'Liaison',
    'Choose the correct spelling for a working link between groups.',
    'Liaison',
    'Liason',
    'Liasion',
    'The vowel sequence after l is i-a-i.',
  ],
  [
    'spelling',
    'Indispensable',
    'Which spelling means absolutely necessary?',
    'Indispensable',
    'Indispensible',
    'Indispencable',
    'The ending is sable, as in dispensable.',
  ],
];
const usageBank: VocabItem[] = applications.map(([skill, term, prompt, answer, b, c, why], index) => ({
  id: 'contrast-' + index,
  skill,
  term,
  prompt,
  answer,
  difficulty: index % 2 ? 'hard' : 'medium',
  hintTitle: 'Usage clue',
  hintBody: why,
  example: why,
  options: [
    answer,
    b,
    c,
    ...(skill === 'spelling'
      ? [answer.slice(0, -2) + answer.at(-1) + answer.at(-2)]
      : applications
          .filter((row) => row[0] === skill && row[1] !== term)
          .slice(0, 1)
          .map((row) => row[3])),
  ],
}));

// Some source keys refer to a whole option set or pair, so cannot stand alone on a recall card.
const unsuitable = new Set(['INITIAL', 'HARMONY', 'SALACITY', 'VITUPERATIVE', 'RIGMAROLE', 'RAPID']);
export function vocabDeck() {
  return [
    ...VOCAB_BANK,
    ...usage,
    ...usageBank,
    ...CET_PYQ_VOCAB_ITEMS.filter(
      (i) =>
        !unsuitable.has(i.term.toUpperCase()) &&
        !/[:–]|(?:all|none) of (?:the )?above/i.test(i.answer) &&
        i.pyqStatus === 'verified-pyq' &&
        !i.conflictNote &&
        i.options.includes(i.answer) &&
        i.options.length >= 4 &&
        new Set(i.options).size === i.options.length,
    ),
  ];
}
export function nextWords(bank: WordBankEntry[], date: string) {
  const known = new Set(bank.map((w) => w.word.toLowerCase()));
  const seen = new Set<string>();
  return shuffle(
    vocabDeck().filter(
      (i) =>
        ['word-meanings', 'synonyms', 'idioms-phrases', 'phrasal-verbs'].includes(i.skill) ||
        i.id.startsWith('usage-'),
    ),
    createRng('learn' + date),
  ).filter((i) => {
    const term = i.term.toLowerCase();
    if (!term || known.has(term) || seen.has(term) || term === i.answer.toLowerCase()) return false;
    seen.add(term);
    return true;
  });
}
export function vocabProgress(log: DailyVocabLog) {
  return Math.min(log.newWords, 10) + Math.min(log.revisions, 20) + Math.min(log.mcqs, 20);
}
export function generateVocabSession(config: {
  skill: VocabSkillId;
  topics?: Exclude<VocabSkillId, 'mix'>[];
  difficulty: VocabDifficulty;
  count: number;
  seed?: string;
}): VocabItem[] {
  const rng = createRng(config.seed);
  const date = config.seed?.match(/^daily-vocab-(\d{4}-\d\d-\d\d)$/)?.[1];
  const daily = config.seed?.startsWith('daily-vocab-');
  const pool = vocabDeck();
  const groups = PRACTICEABLE_VOCAB_SKILLS.filter((s) =>
    config.skill === 'mix' ? !config.topics?.length || config.topics.includes(s.id) : config.skill === s.id,
  ).map((s) => {
    const deck = shuffle(
      pool.filter((i) => i.skill === s.id),
      date ? createRng('daily-' + s.id) : rng,
    );
    if (date && deck.length) {
      const offset = (Math.floor(Date.parse(date) / 86400000) * 2) % deck.length;
      return deck.slice(offset).concat(deck.slice(0, offset));
    }
    return daily
      ? deck
      : deck.sort(
          (a, b) => Number(a.difficulty === config.difficulty) - Number(b.difficulty === config.difficulty),
        );
  });
  const output: VocabItem[] = [],
    seen = new Set<string>();
  while (output.length < config.count && groups.some((g) => g.length)) {
    for (const group of shuffle(groups, rng)) {
      while (group.length && output.length < config.count) {
        const item = group.pop()!,
          key = item.term.trim().toLowerCase();
        if (seen.has(key)) continue;
        seen.add(key);
        output.push({ ...item, options: item.pyqStatus ? item.options : shuffle(item.options, rng) });
        break;
      }
    }
  }
  return output;
}

export function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + days);
  return [
    dt.getFullYear(),
    String(dt.getMonth() + 1).padStart(2, '0'),
    String(dt.getDate()).padStart(2, '0'),
  ].join('-');
}

export function scheduleNextReview(entry: WordBankEntry, correct: boolean, todayStr: string): WordBankEntry {
  const nextStage = correct ? Math.min(SRS_INTERVALS_DAYS.length - 1, entry.stage + 1) : 0;
  const interval = SRS_INTERVALS_DAYS[nextStage];
  return {
    ...entry,
    stage: nextStage,
    due: addDays(todayStr, correct ? interval : 1),
    attempts: entry.attempts + 1,
    correct: entry.correct + (correct ? 1 : 0),
    lastReviewedAt: new Date().toISOString(),
  };
}

export function createWordBankEntry(params: {
  word: string;
  meaning: string;
  example: string;
  skill?: Exclude<VocabSkillId, 'mix'>;
  todayStr: string;
}): WordBankEntry {
  return {
    id: `wb-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    word: params.word.trim(),
    meaning: params.meaning.trim(),
    example: params.example.trim(),
    skill: params.skill,
    stage: 0,
    due: params.todayStr,
    attempts: 0,
    correct: 0,
    addedAt: new Date().toISOString(),
  };
}

export function formatVocabSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0.0s';
  if (sec < 60) return `${sec.toFixed(1)}s`;
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export function getSeededStarterWords(todayStr: string): WordBankEntry[] {
  return [
    {
      id: 'starter-pragmatic',
      word: 'Pragmatic',
      meaning: 'Practical and realistic',
      example: 'Take a pragmatic approach to mock selection.',
      skill: 'word-meanings',
      stage: 0,
      due: todayStr,
      attempts: 0,
      correct: 0,
      addedAt: new Date().toISOString(),
    },
    {
      id: 'starter-ephemeral',
      word: 'Ephemeral',
      meaning: 'Lasting for a very short time',
      example: 'A lucky guess score is ephemeral without solid fundamentals.',
      skill: 'word-meanings',
      stage: 1,
      due: addDays(todayStr, 1),
      attempts: 1,
      correct: 1,
      addedAt: new Date().toISOString(),
    },
    {
      id: 'starter-mitigate',
      word: 'Mitigate',
      meaning: 'Make less severe or alleviate',
      example: 'Daily drills mitigate time pressure during mocks.',
      skill: 'synonyms',
      stage: 0,
      due: todayStr,
      attempts: 0,
      correct: 0,
      addedAt: new Date().toISOString(),
    },
  ];
}

export function loadVocabStore(profile: string, todayStr: string): VocabPracticeStore {
  const defaults: VocabPracticeStore = {
    skills: {},
    sessions: [],
    wordBank: getSeededStarterWords(todayStr),
    dailyLogs: {},
    dailyBest: {},
    streakDays: 0,
    lastPracticeDate: '',
  };
  try {
    const raw = storage.getItem(`prepatlas.vocab-practice.${profile}`);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return { ...defaults, ...parsed };
  } catch {
    return defaults;
  }
}

export function saveVocabStore(profile: string, store: VocabPracticeStore) {
  try {
    storage.setItem(`prepatlas.vocab-practice.${profile}`, JSON.stringify(store));
  } catch {
    // Graceful no-op when storage quota is unavailable
  }
}

export const ROOTS_REFERENCE = [
  { root: 'bene- / bon-', meaning: 'good, well', examples: 'benefit, benevolent, benediction' },
  { root: 'mal-', meaning: 'bad, evil, poor', examples: 'malice, malfunction, dismal' },
  { root: 'luc- / lum-', meaning: 'light, clear', examples: 'lucid, illuminate, translucent' },
  { root: 'spec- / spect-', meaning: 'look, see', examples: 'inspect, perspective, retrospect' },
  { root: 'loqu- / loc-', meaning: 'speak', examples: 'eloquent, loquacious, soliloquy' },
  { root: 'chron-', meaning: 'time', examples: 'chronology, synchronize, chronic' },
  { root: 'phil- / -phile', meaning: 'love, fondness', examples: 'philanthropist, bibliophile, philosophy' },
  { root: '-phobe / phobia', meaning: 'fear, aversion', examples: 'claustrophobia, xenophobia' },
  { root: 'omni-', meaning: 'all, every', examples: 'omniscient, omnipotent, omnipresent' },
  { root: 'eu- / dys-', meaning: 'good / bad', examples: 'euphoria, eulogy / dystopia, dysfunction' },
  { root: 'ambi- / amphi-', meaning: 'both', examples: 'ambiguous, ambivalent, amphibian' },
  { root: 'ten- / tain-', meaning: 'hold', examples: 'tenacious, retain, sustain' },
];

export const CET_PYQ_VOCAB_ITEMS: VocabItem[] = CET_PYQ_ITEMS.map((item) => ({
  id: item.id,
  skill: (VOCAB_SKILL_BY_ID.has(item.skill as VocabSkillId) && item.skill !== 'mix'
    ? item.skill
    : 'synonyms') as Exclude<VocabSkillId, 'mix'>,
  difficulty: item.difficulty,
  prompt: item.prompt,
  term: item.term,
  answer: item.answer,
  options: item.options,
  hintTitle: item.hintTitle,
  hintBody: item.hintBody,
  example: item.example,
  typeAnswerAllowed: item.typeAnswerAllowed,
  pyqStatus: item.pyqStatus,
  verificationStatus: item.verificationStatus,
  priority: item.priority,
  questionCategory: item.questionCategory,
  year: item.year,
  slot: item.slot,
  questionNumber: item.questionNumber,
  sourceUrl: item.sourceUrl,
  repetitionCount: item.repetitionCount,
  wordFamily: item.wordFamily,
  conflictNote: item.conflictNote,
}));

export type PyqPracticeMode =
  | 'all-cet'
  | 'most-repeated'
  | 'synonyms'
  | 'antonyms'
  | 'idioms'
  | 'year-wise'
  | 'slot-wise'
  | 'unseen-pyq'
  | 'previously-missed'
  | 'mixed-cet';

export const PYQ_PRACTICE_MODES: { id: PyqPracticeMode; label: string; desc: string }[] = [
  { id: 'all-cet', label: 'All CET Vocabulary', desc: 'All verified 2022–2026 MAH MBA CET PYQs' },
  { id: 'most-repeated', label: 'Most Repeated (P1)', desc: 'Words tested across multiple CET papers/slots' },
  { id: 'synonyms', label: 'Synonyms', desc: 'Direct synonym PYQs from actual CET papers' },
  { id: 'antonyms', label: 'Antonyms', desc: 'Direct antonym PYQs from actual CET papers' },
  { id: 'idioms', label: 'Idioms & Phrases', desc: 'Verified CET idioms & contextual phrases' },
  { id: 'year-wise', label: 'Year-wise Practice', desc: 'Practice by specific exam year (2022–2026)' },
  { id: 'slot-wise', label: 'Slot-wise Practice', desc: 'Target an individual exam slot' },
  { id: 'unseen-pyq', label: 'Unseen PYQs', desc: 'Verified questions you have not attempted yet' },
  { id: 'previously-missed', label: 'Previously Missed', desc: 'Re-drill CET PYQs you got wrong earlier' },
  { id: 'mixed-cet', label: 'Mixed CET Vocabulary', desc: 'Priority-weighted P1 → P2 shuffle' },
];

export interface PyqFilterState {
  year: string;
  slot: string;
  category: string;
  priority: string;
  pyqStatus: 'verified-pyq' | 'quarantined' | 'all';
  repetition: 'all' | 'repeated' | 'single';
  learning: 'all' | 'unseen' | 'missed' | 'mastered';
}

export function filterCetPyqItems(
  items: VocabItem[],
  filters: PyqFilterState,
  seenIds: Set<string>,
  missedIds: Set<string>,
): VocabItem[] {
  return items.filter((it) => {
    if (filters.pyqStatus !== 'all' && it.pyqStatus !== filters.pyqStatus) return false;
    const yearStr = it.year ? String(it.year) : 'Unspecified';
    if (filters.year !== 'all' && yearStr !== filters.year) return false;
    if (filters.slot !== 'all' && it.slot !== filters.slot) return false;
    if (filters.category !== 'all' && it.questionCategory !== filters.category) return false;
    if (filters.priority !== 'all' && it.priority !== filters.priority) return false;
    if (filters.repetition === 'repeated' && (it.repetitionCount ?? 1) < 2) return false;
    if (filters.repetition === 'single' && (it.repetitionCount ?? 1) >= 2) return false;
    const isSeen = seenIds.has(it.id);
    const isMissed = missedIds.has(it.id);
    if (filters.learning === 'unseen' && isSeen) return false;
    if (filters.learning === 'missed' && !isMissed) return false;
    if (filters.learning === 'mastered' && (!isSeen || isMissed)) return false;
    return true;
  });
}

export function prioritizePyqItems(items: VocabItem[], seed?: string): VocabItem[] {
  const rng = createRng(seed);
  const p1 = shuffle(
    items.filter((i) => i.priority === 'P1'),
    rng,
  );
  const p2 = shuffle(
    items.filter((i) => i.priority === 'P2'),
    rng,
  );
  const rest = shuffle(
    items.filter((i) => i.priority !== 'P1' && i.priority !== 'P2'),
    rng,
  );
  return [...p1, ...p2, ...rest].map((base) => ({
    ...base,
    options: shuffle(base.options, rng),
  }));
}
