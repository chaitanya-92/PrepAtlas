import { useEffect, useMemo, useRef, useState, type ComponentType, type KeyboardEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion, useReducedMotion } from 'motion/react';
import { toast } from 'sonner';
import {
  ArrowLeftRight,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  Calendar,
  CheckCircle2,
  CornerDownLeft,
  GitBranch,
  Layers,
  Lightbulb,
  Link2,
  MessageSquareQuote,
  Plus,
  Printer,
  RotateCcw,
  Shuffle,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  SpellCheck2,
  Target,
  Timer,
  Trash2,
  Type,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { Panel, Metric, Progress } from '../shared/ui';
import { CheckField, SelectField } from '../shared/controls';
import { CONTENT_EASE } from '../shared/navigation-motion';
import { day } from '../shared/store';
import {
  DAILY_VOCAB_TARGET,
  nextWords,
  vocabProgress,
  vocabDeck,
  PRACTICEABLE_VOCAB_SKILLS,
  ROOTS_REFERENCE,
  VOCAB_COUNTS,
  VOCAB_DIFFICULTIES,
  VOCAB_MODES,
  VOCAB_SKILL_BY_ID,
  VOCAB_SKILLS,
  CET_PYQ_VOCAB_ITEMS,
  CET_PYQ_AUDIT,
  CET_PYQ_COVERAGE,
  CET_PYQ_BY_YEAR,
  CET_PYQ_BY_SLOT,
  CET_PYQ_BY_CATEGORY,
  CET_PYQ_TOP_WORDS,
  CET_PYQ_YEARS,
  CET_PYQ_SLOTS,
  CET_PYQ_CATEGORIES,
  PYQ_PRACTICE_MODES,
  filterCetPyqItems,
  prioritizePyqItems,
  createWordBankEntry,
  formatVocabSeconds,
  generateVocabSession,
  addDays,
  loadVocabStore,
  saveVocabStore,
  scheduleNextReview,
  type VocabAnswerMode,
  type VocabDifficulty,
  type VocabItem,
  type VocabMode,
  type VocabPracticeStore,
  type VocabQuestionCount,
  type VocabSessionSummary,
  type VocabSkillId,
  type PyqFilterState,
  type PyqPracticeMode,
  type WordBankEntry,
} from '../content/vocab-practice';
import './vocab-practice.css';

type TabId = 'practice' | 'pyq' | 'bank' | 'roots' | 'sheets';
type SkillIcon = ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>;

const SKILL_ICONS: Record<VocabSkillId, SkillIcon> = {
  'word-meanings': BookOpen,
  synonyms: Layers,
  antonyms: ArrowLeftRight,
  'root-words': GitBranch,
  'idioms-phrases': MessageSquareQuote,
  'phrasal-verbs': Link2,
  'confusing-words': Sparkles,
  'one-word-substitution': Target,
  'contextual-vocabulary': Type,
  collocations: Link2,
  spelling: SpellCheck2,
  mix: Shuffle,
};

interface ActiveConfig {
  skill: VocabSkillId;
  topics?: Exclude<VocabSkillId, 'mix'>[];
  difficulty: VocabDifficulty;
  mode: VocabMode;
  answerMode: VocabAnswerMode;
  count: VocabQuestionCount;
  isDaily?: boolean;
  isSrsReview?: boolean;
  learn?: boolean;
}

interface AnswerLog {
  item: VocabItem;
  userAnswer: string;
  correct: boolean;
  skipped: boolean;
  seconds: number;
}

interface ActiveSession {
  config: ActiveConfig;
  items: VocabItem[];
  index: number;
  logs: AnswerLog[];
  currentStreak: number;
  bestStreak: number;
  questionStartMs: number;
  sessionStartMs: number;
  srsWordMap?: Record<string, string>; // item.id -> wordBankEntry.id
}

export function VocabPractice({
  profile = 'main',
  onActive,
}: {
  profile?: string;
  onActive?: (active: boolean) => void;
}) {
  const reduce = useReducedMotion();
  const todayStr = day();

  const [tab, setTab] = useState<TabId>('practice');
  const [store, setStore] = useState<VocabPracticeStore>(() => loadVocabStore(profile, todayStr));

  // MAH MBA CET PYQ filters & analytics state
  const [pyqFilters, setPyqFilters] = useState<PyqFilterState>({
    year: 'all',
    slot: 'all',
    category: 'all',
    priority: 'all',
    pyqStatus: 'verified-pyq',
    repetition: 'all',
    learning: 'all',
  });
  const [pyqView, setPyqView] = useState<'drill' | 'analytics' | 'repeated'>('drill');

  // Setup modal state
  const [setupSkill, setSetupSkill] = useState<VocabSkillId | null>(null);
  const [customOpen, setCustomOpen] = useState(false);
  const [difficulty, setDifficulty] = useState<VocabDifficulty>('medium');
  const [mode, setMode] = useState<VocabMode>('timed');
  const [answerMode, setAnswerMode] = useState<VocabAnswerMode>('mcq');
  const [count, setCount] = useState<VocabQuestionCount>(20);
  const [customTopics, setCustomTopics] = useState<Exclude<VocabSkillId, 'mix'>[]>(
    () => store.lastCustomConfig?.topics ?? ['word-meanings', 'synonyms', 'antonyms', 'idioms-phrases'],
  );

  // Active drill state
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [summary, setSummary] = useState<{
    stats: VocabSessionSummary;
    logs: AnswerLog[];
    config: ActiveConfig;
  } | null>(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    skipped: boolean;
    correctAnswer: string;
    seconds: number;
  } | null>(null);
  const [elapsedTick, setElapsedTick] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  // Word bank UI state
  const [bankQuery, setBankQuery] = useState('');
  const [bankFilter, setBankFilter] = useState<'all' | 'due' | 'learning' | 'mastered'>('all');
  const [addWordOpen, setAddWordOpen] = useState(false);
  const [newWord, setNewWord] = useState('');
  const [newMeaning, setNewMeaning] = useState('');
  const [newExample, setNewExample] = useState('');
  const [newSkill, setNewSkill] = useState<Exclude<VocabSkillId, 'mix'>>('word-meanings');

  // Printable sheet state
  const [sheetSkill, setSheetSkill] = useState<VocabSkillId>('mix');
  const [sheetDifficulty, setSheetDifficulty] = useState<VocabDifficulty>('medium');
  const [sheetCount, setSheetCount] = useState<number>(20);
  const [sheetShowKey, setSheetShowKey] = useState(false);
  const [sheetSeed, setSheetSeed] = useState(() => `vocab-sheet-${todayStr}`);

  const sheetItems = useMemo(
    () =>
      generateVocabSession({
        skill: sheetSkill,
        difficulty: sheetDifficulty,
        count: sheetCount,
        seed: sheetSeed,
      }),
    [sheetSkill, sheetDifficulty, sheetCount, sheetSeed],
  );

  useEffect(() => {
    setStore(loadVocabStore(profile, todayStr));
  }, [profile, todayStr]);

  useEffect(() => {
    onActive?.(session !== null);
  }, [session, onActive]);

  useEffect(() => () => onActive?.(false), [onActive]);

  useEffect(() => {
    if (!session) return;
    const id = window.setInterval(() => {
      const now = Date.now();
      setElapsedTick(now);
      if (session.config.mode === '15m') {
        const left = 900000 - (now - session.sessionStartMs);
        if (left <= 0) finishSession(session, session.logs, true);
      }
    }, 200);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  useEffect(() => {
    if (session && session.config.answerMode === 'type') {
      inputRef.current?.focus();
    }
  }, [session?.index, session?.config.answerMode]);

  function persist(next: VocabPracticeStore) {
    setStore(next);
    saveVocabStore(profile, next);
  }

  const dueWords = useMemo(() => store.wordBank.filter((w) => w.due <= todayStr), [store.wordBank, todayStr]);

  const todayLog = store.dailyLogs[todayStr] ?? { newWords: 0, revisions: 0, mcqs: 0 };
  const dailyDone = vocabProgress(todayLog);

  const overall = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    let totalSec = 0;
    for (const s of Object.values(store.skills)) {
      if (!s) continue;
      attempted += s.attempted;
      correct += s.correct;
      totalSec += s.totalSeconds;
    }
    return {
      attempted,
      correct,
      accuracy: attempted > 0 ? Math.round((correct / attempted) * 100) : 0,
      avgSec: attempted > 0 ? totalSec / attempted : 0,
      mastered: store.wordBank.filter((w) => w.stage >= 3).length,
    };
  }, [store.skills, store.wordBank]);

  const recommendedSkill = useMemo(() => {
    const unpracticed = PRACTICEABLE_VOCAB_SKILLS.find((s) => !store.skills[s.id]?.attempted);
    if (unpracticed) return unpracticed;
    return [...PRACTICEABLE_VOCAB_SKILLS].sort((a, b) => {
      const sa = store.skills[a.id];
      const sb = store.skills[b.id];
      const accA = sa && sa.attempted ? sa.correct / sa.attempted : 0;
      const accB = sb && sb.attempted ? sb.correct / sb.attempted : 0;
      return accA - accB;
    })[0];
  }, [store.skills]);

  const seenPyqSet = useMemo(() => new Set(store.seenPyqIds ?? []), [store.seenPyqIds]);
  const missedPyqSet = useMemo(() => new Set(store.missedPyqIds ?? []), [store.missedPyqIds]);

  const filteredPyqItems = useMemo(
    () => filterCetPyqItems(CET_PYQ_VOCAB_ITEMS, pyqFilters, seenPyqSet, missedPyqSet),
    [pyqFilters, seenPyqSet, missedPyqSet],
  );

  function startPyqMode(mode: PyqPracticeMode) {
    const verified = CET_PYQ_VOCAB_ITEMS.filter((i) => i.pyqStatus === 'verified-pyq');
    let pool: VocabItem[] = verified;
    let skill: VocabSkillId = 'mix';
    let labelCount: VocabQuestionCount = 20;

    switch (mode) {
      case 'all-cet':
        pool = verified;
        labelCount = 30;
        break;
      case 'most-repeated':
        pool = verified.filter((i) => i.priority === 'P1');
        labelCount = 20;
        break;
      case 'synonyms':
        pool = verified.filter((i) => i.questionCategory === 'Synonyms');
        skill = 'synonyms';
        labelCount = 20;
        break;
      case 'antonyms':
        pool = verified.filter((i) => i.questionCategory === 'Antonyms');
        skill = 'antonyms';
        labelCount = 20;
        break;
      case 'idioms':
        pool = verified.filter((i) => i.questionCategory === 'Idioms and phrases');
        skill = 'idioms-phrases';
        labelCount = 20;
        break;
      case 'year-wise':
        pool =
          pyqFilters.year !== 'all'
            ? verified.filter((i) => (i.year ? String(i.year) : 'Unspecified') === pyqFilters.year)
            : verified.filter((i) => i.year === 2026);
        labelCount = 20;
        break;
      case 'slot-wise':
        pool =
          pyqFilters.slot !== 'all'
            ? verified.filter((i) => i.slot === pyqFilters.slot)
            : verified.filter((i) => i.year === 2026 && i.slot === 'Slot 1');
        labelCount = 10;
        break;
      case 'unseen-pyq':
        pool = verified.filter((i) => !seenPyqSet.has(i.id));
        labelCount = 20;
        break;
      case 'previously-missed':
        pool = verified.filter((i) => missedPyqSet.has(i.id));
        labelCount = 20;
        break;
      case 'mixed-cet':
      default:
        pool = filteredPyqItems.length ? filteredPyqItems : verified;
        labelCount = 20;
        break;
    }

    if (!pool.length) {
      toast.info(
        'No matching PYQs for this mode yet. Try clearing a filter or practicing All CET Vocabulary.',
      );
      return;
    }

    const ordered = prioritizePyqItems(pool, `pyq-${mode}-${Date.now()}`);
    const take = Math.min(ordered.length, labelCount);
    startDrill(
      {
        skill,
        difficulty: 'medium',
        mode: 'timed',
        answerMode: 'mcq',
        count: take as VocabQuestionCount,
      },
      ordered.slice(0, take),
    );
  }

  function startFilteredPyqDrill() {
    if (!filteredPyqItems.length) {
      toast.info('No CET PYQs match the selected filters.');
      return;
    }
    const ordered = prioritizePyqItems(filteredPyqItems, `pyq-filtered-${Date.now()}`);
    const take = Math.min(ordered.length, 30);
    startDrill(
      {
        skill: 'mix',
        difficulty: 'medium',
        mode: 'timed',
        answerMode: 'mcq',
        count: take as VocabQuestionCount,
      },
      ordered.slice(0, take),
    );
  }

  function startDrill(config: ActiveConfig, customItems?: VocabItem[], srsWordMap?: Record<string, string>) {
    const items =
      customItems ??
      generateVocabSession({
        skill: config.skill,
        topics: config.topics,
        difficulty: config.difficulty,
        count: config.count,
        seed: config.isDaily ? `daily-vocab-${todayStr}` : undefined,
      });

    if (!items.length) {
      toast.info('No matching items available.');
      return;
    }
    if (items.length < config.count) toast.info(`${items.length} distinct items available for this skill.`);
    if (config.skill === 'mix' && config.topics?.length && !config.isDaily && !config.isSrsReview) {
      persist({
        ...store,
        lastCustomConfig: {
          topics: config.topics,
          difficulty: config.difficulty,
          mode: config.mode,
          answerMode: config.answerMode,
          count: config.count,
        },
      });
    }

    const now = Date.now();
    setSetupSkill(null);
    setCustomOpen(false);
    setSummary(null);
    setTypedAnswer('');
    setShowHint(false);
    setFeedback(null);
    setElapsedTick(now);
    setSession({
      config,
      items,
      index: 0,
      logs: [],
      currentStreak: 0,
      bestStreak: 0,
      questionStartMs: now,
      sessionStartMs: now,
      srsWordMap,
    });
  }

  function startLearning() {
    const fresh = nextWords(store.wordBank, todayStr);
    const deck = fresh.length ? fresh : nextWords([], todayStr);
    const items = deck
      .filter((i) => !todayLog.learned?.includes(i.term.toLowerCase()))
      .slice(0, todayLog.newWords >= 10 ? 10 : 10 - todayLog.newWords);
    if (!fresh.length) toast.info('All new terms introduced. Today’s word set revisits earlier words.');
    if (!items.length) {
      toast.info('All available terms have been introduced. Review your bank.');
      return;
    }
    startDrill(
      {
        skill: 'mix',
        difficulty: 'medium',
        mode: 'timed',
        answerMode: 'mcq',
        count: items.length as VocabQuestionCount,
        learn: true,
      },
      items,
    );
  }
  function startDueReview(fill = false) {
    const batch = [...dueWords].sort((a, b) => a.due.localeCompare(b.due)).slice(0, 20);
    const otherMeanings = [
      'A sudden temporary setback',
      'Overly cautious and hesitant',
      'Harsh or bitterly critical',
      'Lacking clear direction or focus',
      'Excessively ornate and wordy',
      ...store.wordBank.map((w) => w.meaning),
    ];
    const deck = vocabDeck();
    const srsMap: Record<string, string> = {};
    const items: VocabItem[] = batch.map((entry, idx) => {
      const distractors = [...new Set(otherMeanings.filter((m) => m !== entry.meaning))]
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      const itemId = `srs-${entry.id}-${idx}`;
      srsMap[itemId] = entry.id;
      const original = deck.find(
        (q) => q.term.toLowerCase() === entry.word.toLowerCase() && q.answer === entry.meaning,
      );
      if (original) return { ...original, id: itemId, pyqStatus: undefined };
      return {
        id: itemId,
        skill: entry.skill ?? 'word-meanings',
        difficulty: 'medium',
        term: entry.word,
        prompt: `Recall the saved answer for “${entry.word}” (${VOCAB_SKILL_BY_ID.get(entry.skill ?? 'word-meanings')?.label}).`,
        answer: entry.meaning,
        options: [entry.meaning, ...distractors].sort(() => Math.random() - 0.5),
        hintTitle: `Spaced repetition · Stage ${entry.stage + 1}/5`,
        hintBody: entry.example || 'Recall the context where you first saved this word.',
        example: entry.example || '',
      };
    });
    if (fill && items.length < 20) {
      const extra = nextWords(store.wordBank, todayStr + '-recall').slice(0, 20 - items.length);
      items.push(...extra);
      if (items.length < 20)
        items.push(
          ...generateVocabSession({ skill: 'mix', difficulty: 'hard', count: 50, seed: 'review-' + todayStr })
            .filter((q) => !items.some((i) => i.term.toLowerCase() === q.term.toLowerCase()))
            .slice(0, 20 - items.length),
        );
    }
    startDrill(
      {
        skill: 'mix',
        difficulty: 'medium',
        mode: 'timed',
        answerMode: 'mcq',
        count: Math.min(20, items.length) as VocabQuestionCount,
        isSrsReview: true,
      },
      items,
      srsMap,
    );
  }

  function finishSession(active: ActiveSession, logs: AnswerLog[], timedOut = false) {
    const totalSeconds = Math.max(0.1, (Date.now() - active.sessionStartMs) / 1000);
    const attempted = logs.length;
    const correct = logs.filter((l) => l.correct).length;
    const avgSeconds = attempted > 0 ? totalSeconds / attempted : 0;

    const summaryItem: VocabSessionSummary = {
      id: `vocab-${Date.now()}`,
      skill: active.config.skill,
      difficulty: active.config.difficulty,
      mode: active.config.mode,
      at: new Date().toISOString(),
      attempted,
      correct,
      totalSeconds,
      avgSeconds,
      bestStreak: active.bestStreak,
      isDaily: active.config.isDaily,
    };

    const nextSkills = { ...store.skills };
    for (const log of logs) {
      const prev = nextSkills[log.item.skill] ?? {
        attempted: 0,
        correct: 0,
        totalSeconds: 0,
        bestStreak: 0,
      };
      nextSkills[log.item.skill] = {
        attempted: prev.attempted + 1,
        correct: prev.correct + (log.correct ? 1 : 0),
        totalSeconds: prev.totalSeconds + log.seconds,
        bestStreak: Math.max(prev.bestStreak, active.bestStreak),
      };
    }

    // Automatic spaced repetition update for matching word bank entries
    let nextBank = [...store.wordBank];
    if (active.srsWordMap) {
      for (const log of logs) {
        const wbId = active.srsWordMap[log.item.id];
        if (!wbId) continue;
        nextBank = nextBank.map((w) => (w.id === wbId ? scheduleNextReview(w, log.correct, todayStr) : w));
      }
    } else {
      for (const log of logs) {
        const matchIdx = nextBank.findIndex((w) => w.word.toLowerCase() === log.item.term.toLowerCase());
        if (matchIdx >= 0) {
          nextBank[matchIdx] = scheduleNextReview(nextBank[matchIdx], log.correct, todayStr);
        }
      }
    }

    const prevLog = store.dailyLogs[todayStr] ?? { newWords: 0, revisions: 0, mcqs: 0 };
    const learned = new Set(prevLog.learned ?? []);
    let added = 0;
    for (const log of logs) {
      if (!active.config.learn || log.skipped || learned.has(log.item.term.toLowerCase())) continue;
      const item = log.item;
      learned.add(item.term.toLowerCase());
      added++;
      if (!nextBank.some((w) => w.word.toLowerCase() === item.term.toLowerCase()))
        nextBank.push({
          ...createWordBankEntry({
            word: item.term,
            meaning: item.answer,
            example: item.example,
            skill: item.skill,
            todayStr,
          }),
          due: addDays(todayStr, 1),
        });
    }
    const answered = logs.filter((l) => !l.skipped).length;
    const nextDailyLogs = {
      ...store.dailyLogs,
      [todayStr]: {
        newWords: prevLog.newWords + added,
        learned: [...learned],
        revisions: prevLog.revisions + (active.config.isSrsReview ? answered : 0),
        mcqs: prevLog.mcqs + (!active.config.isSrsReview && !active.config.learn ? answered : 0),
      },
    };

    const nextDailyBest = { ...store.dailyBest };
    if (active.config.isDaily && answered === active.items.length) {
      const existing = nextDailyBest[todayStr];
      if (
        !existing ||
        correct > existing.score ||
        (correct === existing.score && totalSeconds < existing.seconds)
      ) {
        nextDailyBest[todayStr] = {
          score: correct,
          total: active.items.length,
          seconds: totalSeconds,
        };
      }
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = day(yesterday);
    let nextStreak = store.streakDays;
    if (attempted > 0) {
      if (store.lastPracticeDate === todayStr) nextStreak = Math.max(1, store.streakDays);
      else if (store.lastPracticeDate === yStr) nextStreak = store.streakDays + 1;
      else nextStreak = 1;
    }

    persist({
      ...store,
      skills: nextSkills,
      wordBank: nextBank,
      dailyLogs: nextDailyLogs,
      dailyBest: nextDailyBest,
      sessions: [summaryItem, ...store.sessions].slice(0, 40),
      streakDays: nextStreak,
      lastPracticeDate: attempted > 0 ? todayStr : store.lastPracticeDate,
      seenPyqIds: (() => {
        const s = new Set(store.seenPyqIds ?? []);
        logs.forEach((l) => {
          if (l.item.pyqStatus && l.item.pyqStatus !== 'pattern-original') s.add(l.item.id);
        });
        return Array.from(s);
      })(),
      missedPyqIds: (() => {
        const s = new Set(store.missedPyqIds ?? []);
        logs.forEach((l) => {
          if (l.item.pyqStatus && l.item.pyqStatus !== 'pattern-original') {
            if (l.correct) s.delete(l.item.id);
            else if (!l.skipped) s.add(l.item.id);
          }
        });
        return Array.from(s);
      })(),
    });

    setSession(null);
    setSummary({ stats: summaryItem, logs, config: active.config });
    if (timedOut) toast.info('15-minute sprint complete! Review your results.');
  }

  function submitCurrent(raw: string, skipped = false) {
    if (!session) return;
    const item = session.items[session.index];
    const now = Date.now();
    const seconds = Math.max(0.1, (now - session.questionStartMs) / 1000);
    const clean = raw.trim().toLowerCase();
    const target = item.answer.trim().toLowerCase();
    const isCorrect = !skipped && clean === target;

    const log: AnswerLog = {
      item,
      userAnswer: skipped ? '' : raw.trim(),
      correct: isCorrect,
      skipped,
      seconds,
    };
    const nextLogs = [...session.logs, log];
    const nextStreak = isCorrect ? session.currentStreak + 1 : 0;
    const nextBest = Math.max(session.bestStreak, nextStreak);

    setFeedback({
      correct: isCorrect,
      skipped,
      correctAnswer: item.answer,
      seconds,
    });
    setTypedAnswer('');
    setShowHint(false);

    const updated: ActiveSession = {
      ...session,
      logs: nextLogs,
      currentStreak: nextStreak,
      bestStreak: nextBest,
      index: session.index + 1,
      questionStartMs: now,
    };
    if (session.index + 1 >= session.items.length) {
      finishSession(updated, nextLogs, false);
    } else {
      setSession(updated);
    }
  }

  function toggleSaveWord(item: VocabItem) {
    const exists = store.wordBank.find((w) => w.word.toLowerCase() === item.term.toLowerCase());
    if (exists) {
      persist({
        ...store,
        wordBank: store.wordBank.filter((w) => w.id !== exists.id),
      });
      toast.success(`Removed "${item.term}" from your Word Bank`);
      return;
    }
    const entry = createWordBankEntry({
      word: item.term,
      meaning: item.answer,
      example: item.example,
      skill: item.skill,
      todayStr,
    });
    const prevLog = store.dailyLogs[todayStr] ?? { newWords: 0, revisions: 0, mcqs: 0 };
    const seen = new Set(prevLog.learned ?? []);
    const before = seen.size;
    seen.add(entry.word.toLowerCase());
    persist({
      ...store,
      wordBank: [entry, ...store.wordBank],
      dailyLogs: {
        ...store.dailyLogs,
        [todayStr]: { ...prevLog, learned: [...seen], newWords: prevLog.newWords + seen.size - before },
      },
    });
    toast.success(`Saved "${item.term}" to your Word Bank`);
  }

  function handleAddCustomWord() {
    if (!newWord.trim() || !newMeaning.trim()) {
      toast.error('Please enter both a word and its meaning.');
      return;
    }
    const entry = createWordBankEntry({
      word: newWord,
      meaning: newMeaning,
      example: newExample,
      skill: newSkill,
      todayStr,
    });
    const prevLog = store.dailyLogs[todayStr] ?? { newWords: 0, revisions: 0, mcqs: 0 };
    const seen = new Set(prevLog.learned ?? []);
    const before = seen.size;
    seen.add(entry.word.toLowerCase());
    persist({
      ...store,
      wordBank: [entry, ...store.wordBank],
      dailyLogs: {
        ...store.dailyLogs,
        [todayStr]: { ...prevLog, learned: [...seen], newWords: prevLog.newWords + seen.size - before },
      },
    });
    setNewWord('');
    setNewMeaning('');
    setNewExample('');
    setAddWordOpen(false);
    toast.success(`Added "${entry.word}" to your Word Bank`);
  }

  function handleDeleteWord(entry: WordBankEntry) {
    persist({
      ...store,
      wordBank: store.wordBank.filter((w) => w.id !== entry.id),
    });
    toast.success(`Deleted "${entry.word}"`);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter' && typedAnswer.trim()) {
      e.preventDefault();
      submitCurrent(typedAnswer, false);
    }
  }

  const filteredBank = useMemo(() => {
    const q = bankQuery.trim().toLowerCase();
    return store.wordBank.filter((w) => {
      if (bankFilter === 'due' && w.due > todayStr) return false;
      if (bankFilter === 'learning' && (w.stage >= 3 || w.due <= todayStr)) return false;
      if (bankFilter === 'mastered' && w.stage < 3) return false;
      if (!q) return true;
      return (
        w.word.toLowerCase().includes(q) ||
        w.meaning.toLowerCase().includes(q) ||
        w.example.toLowerCase().includes(q)
      );
    });
  }, [store.wordBank, bankFilter, bankQuery, todayStr]);

  const coreSkills = VOCAB_SKILLS.filter((s) => s.category === 'core');
  const usageSkills = VOCAB_SKILLS.filter((s) => s.category === 'usage');
  const combinedSkills = VOCAB_SKILLS.filter((s) => s.category === 'combined');
  const todayBest = store.dailyBest[todayStr];

  // ── Active drill view ──
  if (session) {
    const item = session.items[session.index];
    const isSprint = session.config.mode === '15m';
    const elapsedTotal = Math.max(0, (elapsedTick - session.sessionStartMs) / 1000);
    const remaining = isSprint ? Math.max(0, 900 - elapsedTotal) : elapsedTotal;
    const pct = Math.round((session.index / session.items.length) * 100);
    const isSaved = store.wordBank.some((w) => w.word.toLowerCase() === item.term.toLowerCase());
    const skillLabel = session.config.learn
      ? 'New words'
      : session.config.isSrsReview
        ? 'Spaced Repetition Review'
        : session.config.isDaily
          ? "Today's Vocab Challenge"
          : (VOCAB_SKILL_BY_ID.get(session.config.skill)?.label ?? 'Mix Mode');

    return (
      <div className="vocab-session-shell">
        <div className="vocab-session-topbar">
          <div className="vocab-session-title">
            <strong>
              {skillLabel} · {item.difficulty}
            </strong>
            <span>
              Question {session.index + 1} of {session.items.length}
              {session.currentStreak >= 2 ? ` · ${session.currentStreak} streak` : ''}
            </span>
          </div>
          <div className="vocab-session-controls">
            <button
              type="button"
              className="secondary"
              disabled={session.config.learn}
              onClick={() => toggleSaveWord(item)}
              aria-label={isSaved ? 'Remove from Word Bank' : 'Save to Word Bank'}
            >
              {isSaved ? <BookmarkCheck size={15} aria-hidden /> : <Bookmark size={15} aria-hidden />}
              {session.config.learn ? 'Auto-save' : isSaved ? 'Saved' : 'Save word'}
            </button>
            {session.config.mode !== 'untimed' && (
              <span className={'vocab-timer-pill' + (isSprint && remaining <= 60 ? ' is-urgent' : '')}>
                <Timer size={15} aria-hidden />
                {formatVocabSeconds(remaining)}
              </span>
            )}
            <button
              type="button"
              className="secondary"
              onClick={() => finishSession(session, session.logs, false)}
            >
              End
            </button>
          </div>
        </div>
        <div
          className="vocab-progress-bar"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span style={{ width: `${pct}%` }} />
        </div>

        <main className="vocab-arena">
          <span className="vocab-prompt-chip">{VOCAB_SKILL_BY_ID.get(item.skill)?.label}</span>
          <motion.div
            key={item.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduce ? { duration: 0 } : CONTENT_EASE}
            className="vocab-prompt"
          >
            {item.prompt}
          </motion.div>

          {session.config.answerMode === 'mcq' ? (
            <div className="vocab-mcq-grid">
              {item.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className="vocab-mcq-btn"
                  onClick={() => submitCurrent(opt, false)}
                >
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <div className="vocab-answer-box">
              <input
                ref={inputRef}
                type="text"
                className="vocab-input"
                placeholder="Type your answer..."
                value={typedAnswer}
                onChange={(e) => setTypedAnswer(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
              />
              <div className="vocab-action-row">
                <button
                  type="button"
                  disabled={!typedAnswer.trim()}
                  onClick={() => submitCurrent(typedAnswer, false)}
                >
                  Submit
                  <CornerDownLeft size={15} aria-hidden />
                </button>
              </div>
            </div>
          )}

          <div className="vocab-action-row">
            <button type="button" className="secondary" onClick={() => submitCurrent('', true)}>
              <SkipForward size={14} aria-hidden />
              Skip
            </button>
            <button type="button" className="secondary" onClick={() => setShowHint((v) => !v)}>
              <Lightbulb size={14} aria-hidden />
              {showHint ? 'Hide memory hook' : 'Memory hook'}
            </button>
          </div>

          {showHint && (
            <div className="vocab-hint-card">
              <strong>{item.hintTitle}</strong>
              <p>{item.hintBody}</p>
              {item.example && <span className="vocab-hint-example">&ldquo;{item.example}&rdquo;</span>}
            </div>
          )}

          {feedback && (
            <div role="status" className={'vocab-feedback ' + (feedback.correct ? 'is-good' : 'is-bad')}>
              {feedback.correct ? (
                <>
                  <CheckCircle2
                    size={14}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
                    aria-hidden
                  />
                  Correct · {feedback.correctAnswer} · {formatVocabSeconds(feedback.seconds)}
                </>
              ) : (
                <>
                  <XCircle
                    size={14}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
                    aria-hidden
                  />
                  Missed · {feedback.correctAnswer}
                  {feedback.skipped ? ' (skipped)' : ''} · {formatVocabSeconds(feedback.seconds)}
                </>
              )}
            </div>
          )}
        </main>
      </div>
    );
  }

  // ── Session summary view ──
  if (summary) {
    const acc =
      summary.stats.attempted > 0 ? Math.round((summary.stats.correct / summary.stats.attempted) * 100) : 0;
    const missed = summary.logs.filter((l) => !l.correct).map((l) => l.item);
    return (
      <div className="vocab-page">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="eyebrow">Session complete</span>
            <h1>Vocabulary Drill Summary</h1>
          </div>
          <div className="row">
            {missed.length > 0 && (
              <button
                type="button"
                className="secondary"
                onClick={() =>
                  startDrill(
                    {
                      ...summary.config,
                      isDaily: false,
                      learn: false,
                      isSrsReview: false,
                      mode: 'untimed',
                      count: missed.length as VocabQuestionCount,
                    },
                    missed,
                  )
                }
              >
                <RotateCcw size={14} aria-hidden />
                Retry {missed.length} missed
              </button>
            )}
            <button
              type="button"
              onClick={() =>
                summary.config.learn
                  ? startLearning()
                  : summary.config.isSrsReview
                    ? startDueReview(true)
                    : startDrill(summary.config)
              }
            >
              Practice again
              <ArrowRight size={14} aria-hidden />
            </button>
            <button type="button" className="secondary" onClick={() => setSummary(null)}>
              All skills
            </button>
          </div>
        </div>

        <div className="vocab-stats-row">
          <Metric
            label="Score"
            value={`${summary.stats.correct}/${summary.stats.attempted}`}
            detail={`${acc}% accuracy`}
          />
          <Metric
            label="Average speed"
            value={formatVocabSeconds(summary.stats.avgSeconds)}
            detail="target: 15–18s/q"
          />
          <Metric
            label="Total time"
            value={formatVocabSeconds(summary.stats.totalSeconds)}
            detail="completed"
          />
          <Metric label="Best streak" value={summary.stats.bestStreak} detail="consecutive correct" />
        </div>

        <Panel>
          <h2>Question review</h2>
          <div className="vocab-review-list">
            {summary.logs.map((l, idx) => (
              <div key={l.item.id + '-' + idx} className="vocab-review-item">
                <span>
                  <strong>{l.item.term}</strong> — {l.item.answer}
                </span>
                <span className="muted">
                  {l.skipped ? 'Skipped' : l.correct ? 'Right' : `You: ${l.userAnswer}`}
                </span>
                <span className="mono muted">{formatVocabSeconds(l.seconds)}</span>
                <span className={l.correct ? 'good' : 'bad'}>{l.correct ? 'Correct' : 'Missed'}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    );
  }

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={reduce ? { duration: 0 } : CONTENT_EASE}
      className="vocab-page"
    >
      {/* Top tab switcher */}
      <div className="vocab-tabs-wrap no-print">
        <div className="vocab-tabs" role="tablist" aria-label="Vocabulary practice views">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'practice'}
            className={'vocab-tab' + (tab === 'practice' ? ' is-active' : '')}
            onClick={() => setTab('practice')}
          >
            <Zap size={14} aria-hidden />
            Practice
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'pyq'}
            className={'vocab-tab' + (tab === 'pyq' ? ' is-active' : '')}
            onClick={() => setTab('pyq')}
          >
            <Target size={14} aria-hidden />
            CET PYQs
            <span className="vocab-tab-count">{CET_PYQ_AUDIT.verifiedPyqRecords}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'bank'}
            className={'vocab-tab' + (tab === 'bank' ? ' is-active' : '')}
            onClick={() => setTab('bank')}
          >
            <Bookmark size={14} aria-hidden />
            Word Bank
            {dueWords.length > 0 && <span className="vocab-tab-count">{dueWords.length}</span>}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'roots'}
            className={'vocab-tab' + (tab === 'roots' ? ' is-active' : '')}
            onClick={() => setTab('roots')}
          >
            <GitBranch size={14} aria-hidden />
            Roots &amp; Tricks
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'sheets'}
            className={'vocab-tab' + (tab === 'sheets' ? ' is-active' : '')}
            onClick={() => setTab('sheets')}
          >
            <Printer size={14} aria-hidden />
            Sheets
          </button>
        </div>
      </div>

      {tab === 'practice' && (
        <>
          <header className="vocab-hero">
            <span className="vocab-badge">
              <Zap size={12} aria-hidden />
              15-Min Daily Routine
            </span>
            <h1>Vocabulary Practice</h1>
            <p className="vocab-hero-sub">Aim for 19/20 or better at 15–18 seconds per question.</p>
            <p className="vocab-hero-desc">Learn 10 words, review 20 and answer 20 mixed questions.</p>
            <button
              type="button"
              onClick={() =>
                todayLog.newWords < 10
                  ? startLearning()
                  : todayLog.revisions < 20
                    ? startDueReview(true)
                    : startDrill({
                        skill: 'mix',
                        difficulty: 'medium',
                        mode: 'timed',
                        answerMode: 'mcq',
                        count: 20,
                        isDaily: true,
                      })
              }
            >
              {todayLog.newWords < 10
                ? 'Start word set'
                : todayLog.revisions < 20
                  ? 'Start recall'
                  : 'Start mixed questions'}
              <ArrowRight size={15} aria-hidden />
            </button>
          </header>

          {/* Daily & Custom Challenge cards */}
          <section className="vocab-challenge-grid">
            <div className="vocab-challenge-card">
              <div>
                <span className="vocab-challenge-eyebrow">
                  <Calendar size={12} aria-hidden />
                  Daily
                </span>
                <h2>Today&apos;s Vocab Challenge</h2>
                <p>20 MCQs · 11 skills · Aim for 6 minutes</p>
                <div className="vocab-challenge-meta">
                  {todayBest
                    ? `Today's best: ${todayBest.score}/${todayBest.total} in ${formatVocabSeconds(todayBest.seconds)}`
                    : 'Original questions and past-paper vocabulary.'}
                </div>
              </div>
              <button
                type="button"
                className="vocab-challenge-btn"
                onClick={() =>
                  startDrill({
                    skill: 'mix',
                    difficulty: 'medium',
                    mode: 'timed',
                    answerMode: 'mcq',
                    count: 20,
                    isDaily: true,
                  })
                }
              >
                Start Challenge
                <ArrowRight size={14} aria-hidden />
              </button>
            </div>

            <div className="vocab-challenge-card">
              <div>
                <span className="vocab-challenge-eyebrow">
                  <SlidersHorizontal size={12} aria-hidden />
                  Custom
                </span>
                <h2>Custom Challenge</h2>
                <p>Pick your topics, difficulty, answer mode and count.</p>
                <div className="vocab-challenge-meta">
                  Last setup:{' '}
                  {store.lastCustomConfig
                    ? `${store.lastCustomConfig.count} questions · ${store.lastCustomConfig.topics.length} topics`
                    : `${count} questions · ${customTopics.length} topics`}
                </div>
              </div>
              <button type="button" className="vocab-challenge-btn" onClick={() => setCustomOpen(true)}>
                Create Challenge
                <ArrowRight size={14} aria-hidden />
              </button>
            </div>
          </section>

          {/* Daily 15-min / 50-item target tracker */}
          <Panel>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ marginBottom: 2 }}>Daily target — 15 minutes</h2>
                <small>
                  {dailyDone} / {DAILY_VOCAB_TARGET.total} today · Review due words first, then practise extra
                  recall.
                </small>
              </div>
              <button type="button" className="secondary" onClick={() => startDueReview(true)}>
                <RotateCcw size={14} aria-hidden />
                Review 20 · {Math.min(20, dueWords.length)} due
              </button>
            </div>
            <div className="vocab-target-grid">
              <div className="vocab-target-item">
                <div className="vocab-target-item-head">
                  <button type="button" className="secondary" onClick={startLearning}>
                    Learn {Math.max(0, 10 - todayLog.newWords) || 'more'} words
                  </button>
                  <span className="mono">
                    {todayLog.newWords}/{DAILY_VOCAB_TARGET.newWords}
                  </span>
                </div>
                <Progress
                  value={todayLog.newWords}
                  max={DAILY_VOCAB_TARGET.newWords}
                  label="New words target"
                />
              </div>
              <div className="vocab-target-item">
                <div className="vocab-target-item-head">
                  <strong>Recall</strong>
                  <span className="mono">
                    {todayLog.revisions}/{DAILY_VOCAB_TARGET.revisions}
                  </span>
                </div>
                <Progress
                  value={todayLog.revisions}
                  max={DAILY_VOCAB_TARGET.revisions}
                  label="Previous revision target"
                />
              </div>
              <div className="vocab-target-item">
                <div className="vocab-target-item-head">
                  <strong>Vocabulary MCQs</strong>
                  <span className="mono">
                    {todayLog.mcqs}/{DAILY_VOCAB_TARGET.mcqs}
                  </span>
                </div>
                <Progress
                  value={todayLog.mcqs}
                  max={DAILY_VOCAB_TARGET.mcqs}
                  label="Vocabulary MCQs target"
                />
              </div>
            </div>
          </Panel>

          {/* Compact stats row */}
          <section className="vocab-stats-row">
            <Metric label="Streak" value={`${store.streakDays}d`} detail="daily practice" />
            <Metric label="Word bank" value={store.wordBank.length} detail={`${dueWords.length} due today`} />
            <Metric
              label="Accuracy"
              value={`${overall.accuracy}%`}
              detail={`${overall.correct}/${overall.attempted} right`}
            />
            <Metric label="Avg speed" value={formatVocabSeconds(overall.avgSec)} detail="per question" />
          </section>

          {/* Recommended */}
          <Panel className="vocab-banner-card">
            <div className="vocab-banner-copy">
              <span className="eyebrow" style={{ marginBottom: 2 }}>
                <Sparkles
                  size={12}
                  style={{ display: 'inline', verticalAlign: '-1px', marginRight: 5 }}
                  aria-hidden
                />
                Recommended for you
              </span>
              <h2>Start with {recommendedSkill.label}</h2>
              <p>A quick drill to lock your accuracy baseline and add weak terms to your Word Bank.</p>
              {recommendedSkill.learnFirst && (
                <span className="vocab-learn-first">
                  <Lightbulb size={13} aria-hidden />
                  Tip: {recommendedSkill.learnFirst}
                </span>
              )}
            </div>
            <button type="button" onClick={() => setSetupSkill(recommendedSkill.id)}>
              Practice Now
              <ArrowRight size={14} aria-hidden />
            </button>
          </Panel>

          {/* Core skills */}
          <section className="vocab-section" ref={skillsRef}>
            <div className="vocab-section-title">
              <h2>Core vocabulary</h2>
              <span className="muted">4 foundation drills</span>
            </div>
            <div className="vocab-skill-grid">
              {coreSkills.map((skill) => {
                const Icon = SKILL_ICONS[skill.id];
                const stat = store.skills[skill.id as Exclude<VocabSkillId, 'mix'>];
                const acc = stat && stat.attempted ? Math.round((stat.correct / stat.attempted) * 100) : null;
                return (
                  <article key={skill.id} className="vocab-skill-card">
                    <div>
                      <div className="vocab-skill-head">
                        <div className="vocab-skill-icon">
                          <Icon size={18} strokeWidth={2} aria-hidden />
                        </div>
                        {stat && stat.attempted > 0 && (
                          <span className="vocab-skill-stat">
                            {acc}% · {formatVocabSeconds(stat.totalSeconds / stat.attempted)}
                          </span>
                        )}
                      </div>
                      <h3 style={{ marginTop: 10 }}>{skill.label}</h3>
                      <p>{skill.shortDesc}</p>
                      {acc !== null && <Progress value={acc} max={100} label={`${skill.label} accuracy`} />}
                    </div>
                    <button type="button" className="vocab-skill-cta" onClick={() => setSetupSkill(skill.id)}>
                      Practice <ArrowRight size={14} aria-hidden />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Usage & accuracy skills */}
          <section className="vocab-section">
            <div className="vocab-section-title">
              <h2>Usage &amp; accuracy</h2>
              <span className="muted">7 exam-pattern drills</span>
            </div>
            <div className="vocab-skill-grid">
              {usageSkills.map((skill) => {
                const Icon = SKILL_ICONS[skill.id];
                const stat = store.skills[skill.id as Exclude<VocabSkillId, 'mix'>];
                const acc = stat && stat.attempted ? Math.round((stat.correct / stat.attempted) * 100) : null;
                return (
                  <article key={skill.id} className="vocab-skill-card">
                    <div>
                      <div className="vocab-skill-head">
                        <div className="vocab-skill-icon">
                          <Icon size={18} strokeWidth={2} aria-hidden />
                        </div>
                        {stat && stat.attempted > 0 && (
                          <span className="vocab-skill-stat">
                            {acc}% · {formatVocabSeconds(stat.totalSeconds / stat.attempted)}
                          </span>
                        )}
                      </div>
                      <h3 style={{ marginTop: 10 }}>{skill.label}</h3>
                      <p>{skill.shortDesc}</p>
                      {acc !== null && <Progress value={acc} max={100} label={`${skill.label} accuracy`} />}
                    </div>
                    <button type="button" className="vocab-skill-cta" onClick={() => setSetupSkill(skill.id)}>
                      Practice <ArrowRight size={14} aria-hidden />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Combined */}
          <section className="vocab-section">
            <div className="vocab-section-title">
              <h2>Combined</h2>
            </div>
            <div className="vocab-skill-grid">
              {combinedSkills.map((skill) => {
                const Icon = SKILL_ICONS[skill.id];
                return (
                  <article key={skill.id} className="vocab-skill-card">
                    <div>
                      <div className="vocab-skill-head">
                        <div className="vocab-skill-icon">
                          <Icon size={18} strokeWidth={2} aria-hidden />
                        </div>
                      </div>
                      <h3 style={{ marginTop: 10 }}>{skill.label}</h3>
                      <p>{skill.shortDesc}</p>
                    </div>
                    <button type="button" className="vocab-skill-cta" onClick={() => setSetupSkill(skill.id)}>
                      Practice <ArrowRight size={14} aria-hidden />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>
        </>
      )}

      {tab === 'pyq' && (
        <div className="vocab-pyq-wrap">
          <header className="vocab-hero">
            <span className="vocab-badge">
              <Target size={12} aria-hidden />
              MAH MBA CET 2017–2026 Verified Corpus
            </span>
            <h1>CET Vocabulary PYQ Bank</h1>
            <p className="vocab-hero-sub">
              {CET_PYQ_AUDIT.verifiedPyqRecords} verified actual PYQs ({CET_PYQ_AUDIT.quarantinedRecords}{' '}
              quarantined for conflicting source keys).
            </p>
            <p className="vocab-hero-desc">
              Strictly MAH MBA CET only — CAT, XAT, CMAT, SNAP, NMAT, SSC &amp; banking questions excluded.
              PrepAtlas&apos;s {CET_PYQ_AUDIT.existingPrepAtlasPatternOriginalsReused} existing
              pattern-original questions stay strictly separate in the Practice tab.
            </p>
          </header>

          {/* Compact evidence metrics */}
          <div className="vocab-pyq-kpis">
            <Metric
              label="Verified PYQs"
              value={String(CET_PYQ_AUDIT.verifiedPyqRecords)}
              detail={`${CET_PYQ_AUDIT.slotWiseCoreRecords2023_2026} slot-wise (2023–26)`}
            />
            <Metric
              label="Unique words"
              value={String(CET_PYQ_AUDIT.uniqueDirectlyTestedWords)}
              detail={`P1: ${CET_PYQ_AUDIT.p1WordsCount} · P2: ${CET_PYQ_AUDIT.p2WordsCount}`}
            />
            <Metric
              label="Repeated exact"
              value={`${CET_PYQ_AUDIT.repeatedExactWords} (${CET_PYQ_AUDIT.exactWordRepetitionPct}%)`}
              detail={`${CET_PYQ_AUDIT.crossYearRepeatedWords} cross-year`}
            />
            <Metric
              label="Unseen PYQs"
              value={String(Math.max(0, CET_PYQ_AUDIT.verifiedPyqRecords - seenPyqSet.size))}
              detail={`${missedPyqSet.size} missed`}
            />
          </div>

          {/* Sub-view switcher */}
          <div className="vocab-pyq-subtabs">
            <button
              type="button"
              className={'vocab-pyq-subtab' + (pyqView === 'drill' ? ' is-active' : '')}
              onClick={() => setPyqView('drill')}
            >
              Practice Modes &amp; Filters
            </button>
            <button
              type="button"
              className={'vocab-pyq-subtab' + (pyqView === 'repeated' ? ' is-active' : '')}
              onClick={() => setPyqView('repeated')}
            >
              Top Repeated Words ({CET_PYQ_TOP_WORDS.length})
            </button>
            <button
              type="button"
              className={'vocab-pyq-subtab' + (pyqView === 'analytics' ? ' is-active' : '')}
              onClick={() => setPyqView('analytics')}
            >
              Coverage &amp; Analytics
            </button>
          </div>

          {pyqView === 'drill' && (
            <>
              <Panel className="vocab-pyq-modes-panel">
                <div className="vocab-pyq-panel-head">
                  <h2>Dedicated CET Practice Modes</h2>
                  <span className="vocab-pyq-hint">
                    Auto-prioritizes P1 (multi-paper) → P2 (single-paper)
                  </span>
                </div>
                <div className="vocab-pyq-modes-grid">
                  {PYQ_PRACTICE_MODES.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className="vocab-pyq-mode-card"
                      onClick={() => startPyqMode(m.id)}
                    >
                      <strong>{m.label}</strong>
                      <span>{m.desc}</span>
                    </button>
                  ))}
                </div>
              </Panel>

              <Panel className="vocab-pyq-filter-panel">
                <div className="vocab-pyq-panel-head">
                  <h2>Filter PYQ Database</h2>
                  <div className="vocab-pyq-filter-actions">
                    <button
                      type="button"
                      className="vocab-btn-ghost"
                      onClick={() =>
                        setPyqFilters({
                          year: 'all',
                          slot: 'all',
                          category: 'all',
                          priority: 'all',
                          pyqStatus: 'verified-pyq',
                          repetition: 'all',
                          learning: 'all',
                        })
                      }
                    >
                      Reset
                    </button>
                    <button type="button" className="vocab-btn-primary" onClick={startFilteredPyqDrill}>
                      Drill Filtered ({filteredPyqItems.length})
                    </button>
                  </div>
                </div>
                <div className="vocab-pyq-filters-grid">
                  <label className="vocab-pyq-filter-field">
                    <span>Year</span>
                    <select
                      value={pyqFilters.year}
                      onChange={(e) => setPyqFilters((f) => ({ ...f, year: e.target.value }))}
                    >
                      <option value="all">All Years</option>
                      {CET_PYQ_YEARS.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="vocab-pyq-filter-field">
                    <span>Slot</span>
                    <select
                      value={pyqFilters.slot}
                      onChange={(e) => setPyqFilters((f) => ({ ...f, slot: e.target.value }))}
                    >
                      <option value="all">All Slots</option>
                      {CET_PYQ_SLOTS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="vocab-pyq-filter-field">
                    <span>Category</span>
                    <select
                      value={pyqFilters.category}
                      onChange={(e) => setPyqFilters((f) => ({ ...f, category: e.target.value }))}
                    >
                      <option value="all">All Categories</option>
                      {CET_PYQ_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="vocab-pyq-filter-field">
                    <span>Priority</span>
                    <select
                      value={pyqFilters.priority}
                      onChange={(e) => setPyqFilters((f) => ({ ...f, priority: e.target.value }))}
                    >
                      <option value="all">All (P1 &amp; P2)</option>
                      <option value="P1">P1 — Multi-paper</option>
                      <option value="P2">P2 — Single-paper</option>
                    </select>
                  </label>
                  <label className="vocab-pyq-filter-field">
                    <span>PYQ Status</span>
                    <select
                      value={pyqFilters.pyqStatus}
                      onChange={(e) =>
                        setPyqFilters((f) => ({
                          ...f,
                          pyqStatus: e.target.value as PyqFilterState['pyqStatus'],
                        }))
                      }
                    >
                      <option value="verified-pyq">Verified PYQs</option>
                      <option value="quarantined">Quarantined (Conflicting Key)</option>
                      <option value="all">All PYQ Records</option>
                    </select>
                  </label>
                  <label className="vocab-pyq-filter-field">
                    <span>Repetition</span>
                    <select
                      value={pyqFilters.repetition}
                      onChange={(e) =>
                        setPyqFilters((f) => ({
                          ...f,
                          repetition: e.target.value as PyqFilterState['repetition'],
                        }))
                      }
                    >
                      <option value="all">All</option>
                      <option value="repeated">Repeated (2+)</option>
                      <option value="single">Single (1)</option>
                    </select>
                  </label>
                  <label className="vocab-pyq-filter-field">
                    <span>Learning Status</span>
                    <select
                      value={pyqFilters.learning}
                      onChange={(e) =>
                        setPyqFilters((f) => ({
                          ...f,
                          learning: e.target.value as PyqFilterState['learning'],
                        }))
                      }
                    >
                      <option value="all">All</option>
                      <option value="unseen">Unseen</option>
                      <option value="missed">Previously Missed</option>
                      <option value="mastered">Mastered</option>
                    </select>
                  </label>
                </div>

                <div className="vocab-pyq-list">
                  {filteredPyqItems.slice(0, 60).map((it) => (
                    <div
                      key={it.id}
                      className={'vocab-pyq-row' + (it.pyqStatus === 'quarantined' ? ' is-quarantined' : '')}
                    >
                      <div className="vocab-pyq-row-main">
                        <div className="vocab-pyq-row-head">
                          <strong>{it.term}</strong>
                          <span className={'vocab-pyq-pill is-' + (it.priority ?? 'P2').toLowerCase()}>
                            {it.priority}
                          </span>
                          {it.pyqStatus === 'quarantined' && (
                            <span className="vocab-pyq-pill is-quarantined">Quarantined</span>
                          )}
                          {(it.repetitionCount ?? 1) >= 2 && (
                            <span className="vocab-pyq-pill is-repeat">{it.repetitionCount}×</span>
                          )}
                        </div>
                        <p className="vocab-pyq-row-meta">
                          {it.questionCategory} · {it.year ?? 'New Type'} {it.slot} ({it.questionNumber}) ·
                          Ans: <b>{it.answer}</b>
                        </p>
                        {it.conflictNote && <p className="vocab-pyq-conflict">{it.conflictNote}</p>}
                      </div>
                      <div className="vocab-pyq-row-actions">
                        {it.sourceUrl && (
                          <a
                            href={it.sourceUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="vocab-pyq-src-link"
                          >
                            Source
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                  {filteredPyqItems.length > 60 && (
                    <p className="vocab-pyq-hint">
                      Showing first 60 of {filteredPyqItems.length} matching records. Use filters or click
                      Drill Filtered to practice all.
                    </p>
                  )}
                  {filteredPyqItems.length === 0 && (
                    <p className="vocab-pyq-hint">No CET PYQs match these filters.</p>
                  )}
                </div>
              </Panel>
            </>
          )}

          {pyqView === 'repeated' && (
            <Panel className="vocab-pyq-panel">
              <div className="vocab-pyq-panel-head">
                <h2>Most Frequently Tested CET Words</h2>
                <button
                  type="button"
                  className="vocab-btn-primary"
                  onClick={() => startPyqMode('most-repeated')}
                >
                  Drill All P1 Words ({CET_PYQ_AUDIT.p1WordsCount})
                </button>
              </div>
              <div className="vocab-pyq-table-wrap">
                <table className="vocab-pyq-table">
                  <thead>
                    <tr>
                      <th>Word</th>
                      <th>Priority</th>
                      <th>Count</th>
                      <th>Years / Slots</th>
                      <th>Family</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CET_PYQ_TOP_WORDS.slice(0, 50).map((w) => (
                      <tr key={w.word}>
                        <td>
                          <strong>{w.word}</strong>
                        </td>
                        <td>
                          <span className={'vocab-pyq-pill is-' + w.priority.toLowerCase()}>
                            {w.priority}
                          </span>
                        </td>
                        <td>{w.occurrences}</td>
                        <td>{w.papers.join(', ')}</td>
                        <td>{w.wordFamily}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
          )}

          {pyqView === 'analytics' && (
            <div className="vocab-pyq-analytics-grid">
              <Panel>
                <h2>By Year</h2>
                <ul className="vocab-pyq-stat-list">
                  {Object.entries(CET_PYQ_BY_YEAR).map(([y, c]) => (
                    <li key={y}>
                      <span>{y}</span>
                      <strong>{c}</strong>
                    </li>
                  ))}
                </ul>
              </Panel>
              <Panel>
                <h2>By Category</h2>
                <ul className="vocab-pyq-stat-list">
                  {Object.entries(CET_PYQ_BY_CATEGORY).map(([cat, c]) => (
                    <li key={cat}>
                      <span>{cat}</span>
                      <strong>{c}</strong>
                    </li>
                  ))}
                </ul>
              </Panel>
              <Panel>
                <h2>By Year &amp; Slot</h2>
                <ul className="vocab-pyq-stat-list is-compact">
                  {Object.entries(CET_PYQ_BY_SLOT).map(([sl, c]) => (
                    <li key={sl}>
                      <span>{sl}</span>
                      <strong>{c}</strong>
                    </li>
                  ))}
                </ul>
              </Panel>
              <Panel>
                <h2>Coverage &amp; Data Hygiene</h2>
                <ul className="vocab-pyq-stat-list">
                  <li>
                    <span>Slots covered (2023–26)</span>
                    <strong>{CET_PYQ_COVERAGE.slotsCovered2023_2026}</strong>
                  </li>
                  <li>
                    <span>Missing years (no verbatim text)</span>
                    <strong>{CET_PYQ_COVERAGE.missingYears.join(', ')}</strong>
                  </li>
                  <li>
                    <span>Duplicates removed</span>
                    <strong>{CET_PYQ_AUDIT.duplicatesRemovedCount}</strong>
                  </li>
                  <li>
                    <span>Non-CET (SNAP) excluded</span>
                    <strong>{CET_PYQ_AUDIT.nonCetExcludedCount}</strong>
                  </li>
                  <li>
                    <span>P3 option words extracted</span>
                    <strong>{CET_PYQ_AUDIT.p3OptionWordsExtracted}</strong>
                  </li>
                  <li>
                    <span>P4 RC passage words</span>
                    <strong>{CET_PYQ_AUDIT.p4RcPassageWords}</strong>
                  </li>
                  <li>
                    <span>PrepAtlas pattern-originals</span>
                    <strong>{CET_PYQ_AUDIT.existingPrepAtlasPatternOriginalsReused}</strong>
                  </li>
                </ul>
                <p className="vocab-pyq-hint">{CET_PYQ_COVERAGE.missingSlotsNote}</p>
              </Panel>
            </div>
          )}
        </div>
      )}

      {tab === 'bank' && (
        <section className="vocab-section">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div>
              <h1>Personal Vocabulary Bank</h1>
              <p className="muted" style={{ margin: 0 }}>
                Automatic spaced repetition schedules reviews at 1, 2, 4, 8, and 15 days.
              </p>
            </div>
            <div className="row">
              <button
                type="button"
                className="secondary"
                disabled={dueWords.length === 0}
                onClick={() => startDueReview()}
              >
                <RotateCcw size={14} aria-hidden />
                Review 20 · {Math.min(20, dueWords.length)} due
              </button>
              <button type="button" onClick={() => setAddWordOpen(true)}>
                <Plus size={14} aria-hidden />
                Add word
              </button>
            </div>
          </div>

          <div className="vocab-toolbar">
            <div className="vocab-search-wrap">
              <input
                type="search"
                placeholder="Search saved words or meanings..."
                aria-label="Search vocabulary bank"
                value={bankQuery}
                onChange={(e) => setBankQuery(e.target.value)}
              />
            </div>
            <div className="row" style={{ gap: 6 }}>
              {(['all', 'due', 'learning', 'mastered'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  className={'vocab-pill' + (bankFilter === f ? ' is-selected' : '')}
                  onClick={() => setBankFilter(f)}
                >
                  {f === 'all'
                    ? `All (${store.wordBank.length})`
                    : f === 'due'
                      ? `Due (${dueWords.length})`
                      : f === 'mastered'
                        ? `Mastered (${overall.mastered})`
                        : 'Learning'}
                </button>
              ))}
            </div>
          </div>

          <div className="vocab-bank-list">
            {filteredBank.length === 0 ? (
              <Panel>
                <p className="empty">
                  No matching words yet. Save words during drills or click &ldquo;Add word&rdquo;.
                </p>
              </Panel>
            ) : (
              filteredBank.map((entry) => {
                const isDue = entry.due <= todayStr;
                const isMastered = entry.stage >= 3;
                return (
                  <article key={entry.id} className="vocab-bank-card">
                    <div>
                      <h3 style={{ margin: 0 }}>{entry.word}</h3>
                      <p style={{ margin: '4px 0' }}>{entry.meaning}</p>
                      {entry.example && (
                        <small className="muted" style={{ fontStyle: 'italic' }}>
                          &ldquo;{entry.example}&rdquo;
                        </small>
                      )}
                      <div className="vocab-bank-meta">
                        <span
                          className={
                            'vocab-stage-pill' + (isDue ? ' is-due' : isMastered ? ' is-mastered' : '')
                          }
                        >
                          {isDue ? 'Due today' : isMastered ? 'Mastered' : `Stage ${entry.stage + 1}/5`}
                        </span>
                        <span>Next: {entry.due}</span>
                        <span>
                          {entry.correct}/{entry.attempts} correct
                        </span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Delete ${entry.word}`}
                      onClick={() => handleDeleteWord(entry)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </article>
                );
              })
            )}
          </div>
        </section>
      )}

      {tab === 'roots' && (
        <section className="vocab-section">
          <div>
            <h1>Roots &amp; Memory Hooks</h1>
            <p className="muted" style={{ margin: 0 }}>
              High-frequency Latin and Greek roots to decode unfamiliar exam vocabulary fast.
            </p>
          </div>
          <div className="vocab-roots-grid">
            {ROOTS_REFERENCE.map((r) => (
              <Panel key={r.root}>
                <div className="vocab-root-chip">{r.root}</div>
                <strong style={{ display: 'block', margin: '6px 0 4px' }}>{r.meaning}</strong>
                <small>{r.examples}</small>
              </Panel>
            ))}
          </div>
        </section>
      )}

      {tab === 'sheets' && (
        <section className="vocab-section">
          <div className="no-print">
            <h1>Printable Vocabulary Sheets</h1>
            <p className="muted" style={{ margin: '0 0 12px' }}>
              Generate pen-and-paper recall sheets with an optional answer key.
            </p>
            <Panel>
              <div className="vocab-sheet-controls">
                <div style={{ minWidth: 190 }}>
                  <SelectField
                    label="Skill"
                    value={sheetSkill}
                    options={VOCAB_SKILLS.map((s) => ({ value: s.id, label: s.label }))}
                    onChange={(v) => setSheetSkill(v as VocabSkillId)}
                  />
                </div>
                <div style={{ minWidth: 140 }}>
                  <SelectField
                    label="Difficulty"
                    value={sheetDifficulty}
                    options={VOCAB_DIFFICULTIES.map((d) => ({ value: d.id, label: d.label }))}
                    onChange={(v) => setSheetDifficulty(v as VocabDifficulty)}
                  />
                </div>
                <div style={{ minWidth: 120 }}>
                  <SelectField
                    label="Items"
                    value={String(sheetCount)}
                    options={['10', '20', '30'].map((v) => ({ value: v, label: `${v} items` }))}
                    onChange={(v) => setSheetCount(Number(v))}
                  />
                </div>
                <div style={{ marginBottom: 14 }}>
                  <CheckField checked={sheetShowKey} onChange={setSheetShowKey} label="Show answer key" />
                </div>
                <div className="row" style={{ marginBottom: 10 }}>
                  <button
                    type="button"
                    className="secondary"
                    onClick={() => setSheetSeed(`vocab-${Date.now()}`)}
                  >
                    <RotateCcw size={14} aria-hidden />
                    Regenerate
                  </button>
                  <button type="button" onClick={() => window.print()}>
                    <Printer size={14} aria-hidden />
                    Print / Save PDF
                  </button>
                </div>
              </div>
            </Panel>
          </div>

          <Panel>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <div>
                <h2 style={{ marginBottom: 2 }}>
                  {VOCAB_SKILL_BY_ID.get(sheetSkill)?.label} Sheet ·{' '}
                  {VOCAB_DIFFICULTIES.find((d) => d.id === sheetDifficulty)?.label}
                </h2>
                <small>
                  {sheetItems.length} items · {todayStr}
                </small>
              </div>
              <small className="muted">PrepAtlas Vocabulary</small>
            </div>
            <div className="vocab-sheet-list">
              {sheetItems.map((it, i) => (
                <div key={it.id} className="vocab-sheet-row">
                  <span>
                    {i + 1}. {it.prompt}
                  </span>
                  <span className="vocab-sheet-blank">{sheetShowKey ? it.answer : '\u00A0'}</span>
                </div>
              ))}
            </div>
          </Panel>
        </section>
      )}

      {/* Setup Modal */}
      <Dialog.Root open={setupSkill !== null} onOpenChange={(open) => !open && setSetupSkill(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content vocab-dialog-content">
            {setupSkill && (
              <>
                <div className="vocab-dialog-head">
                  <div>
                    <Dialog.Title className="dialog-title">
                      {VOCAB_SKILL_BY_ID.get(setupSkill)?.label} Practice
                    </Dialog.Title>
                    <Dialog.Description className="dialog-description">
                      {VOCAB_SKILL_BY_ID.get(setupSkill)?.shortDesc}
                    </Dialog.Description>
                  </div>
                  <Dialog.Close asChild>
                    <button type="button" className="icon-btn" aria-label="Close">
                      <X size={16} />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="vocab-option-group">
                  <span className="vocab-option-label">Difficulty</span>
                  <div className="vocab-pill-row">
                    {VOCAB_DIFFICULTIES.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        className={'vocab-pill' + (difficulty === d.id ? ' is-selected' : '')}
                        onClick={() => setDifficulty(d.id)}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="vocab-option-group">
                  <span className="vocab-option-label">Mode</span>
                  <div className="vocab-pill-row three-col">
                    {VOCAB_MODES.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={'vocab-pill' + (mode === m.id ? ' is-selected' : '')}
                        onClick={() => setMode(m.id)}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="vocab-option-group">
                  <span className="vocab-option-label">Answer mode</span>
                  <div className="vocab-pill-row two-col">
                    <button
                      type="button"
                      className={'vocab-pill' + (answerMode === 'mcq' ? ' is-selected' : '')}
                      onClick={() => setAnswerMode('mcq')}
                    >
                      Choose from options
                    </button>
                    <button
                      type="button"
                      className={'vocab-pill' + (answerMode === 'type' ? ' is-selected' : '')}
                      onClick={() => setAnswerMode('type')}
                    >
                      Type answer
                    </button>
                  </div>
                </div>

                <div className="vocab-option-group">
                  <span className="vocab-option-label">Questions</span>
                  <div className="vocab-pill-row">
                    {VOCAB_COUNTS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        className={'vocab-pill' + (count === c ? ' is-selected' : '')}
                        onClick={() => setCount(c)}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="vocab-start-btn"
                  onClick={() => startDrill({ skill: setupSkill, difficulty, mode, answerMode, count })}
                >
                  <Timer size={15} aria-hidden />
                  Start Practice
                </button>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Custom Challenge Modal */}
      <Dialog.Root open={customOpen} onOpenChange={setCustomOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content vocab-dialog-content">
            <div className="vocab-dialog-head">
              <div>
                <Dialog.Title className="dialog-title">Custom Challenge</Dialog.Title>
                <Dialog.Description className="dialog-description">
                  Pick any combination of the 11 vocabulary skills.
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button type="button" className="icon-btn" aria-label="Close">
                  <X size={16} />
                </button>
              </Dialog.Close>
            </div>

            <div className="vocab-option-group">
              <span className="vocab-option-label">Topics ({customTopics.length} selected)</span>
              <div className="vocab-topic-chips">
                {PRACTICEABLE_VOCAB_SKILLS.map((s) => {
                  const selected = customTopics.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={'vocab-pill' + (selected ? ' is-selected' : '')}
                      onClick={() =>
                        setCustomTopics((prev) =>
                          prev.includes(s.id)
                            ? prev.length > 1
                              ? prev.filter((x) => x !== s.id)
                              : prev
                            : [...prev, s.id],
                        )
                      }
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="vocab-option-group">
              <span className="vocab-option-label">Questions</span>
              <div className="vocab-pill-row">
                {VOCAB_COUNTS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={'vocab-pill' + (count === c ? ' is-selected' : '')}
                    onClick={() => setCount(c)}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="vocab-start-btn"
              onClick={() =>
                startDrill({
                  skill: 'mix',
                  topics: customTopics,
                  difficulty,
                  mode,
                  answerMode,
                  count,
                })
              }
            >
              <Timer size={15} aria-hidden />
              Start Custom Challenge
            </button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Add Word Modal */}
      <Dialog.Root open={addWordOpen} onOpenChange={setAddWordOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content vocab-dialog-content">
            <div className="vocab-dialog-head">
              <div>
                <Dialog.Title className="dialog-title">Add to Word Bank</Dialog.Title>
                <Dialog.Description className="dialog-description">
                  New words automatically enter your spaced repetition schedule.
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button type="button" className="icon-btn" aria-label="Close">
                  <X size={16} />
                </button>
              </Dialog.Close>
            </div>

            <label>
              Word or phrase
              <input
                type="text"
                placeholder="e.g. Perspicacious"
                value={newWord}
                onChange={(e) => setNewWord(e.target.value)}
              />
            </label>
            <label>
              Meaning
              <input
                type="text"
                placeholder="e.g. Having sharp insight and understanding"
                value={newMeaning}
                onChange={(e) => setNewMeaning(e.target.value)}
              />
            </label>
            <label>
              Example sentence (optional)
              <textarea
                rows={2}
                placeholder="Use it in a short sentence..."
                value={newExample}
                onChange={(e) => setNewExample(e.target.value)}
              />
            </label>
            <SelectField
              label="Category"
              value={newSkill}
              options={PRACTICEABLE_VOCAB_SKILLS.map((s) => ({ value: s.id, label: s.label }))}
              onChange={(v) => setNewSkill(v as Exclude<VocabSkillId, 'mix'>)}
            />
            <button type="button" className="vocab-start-btn" onClick={handleAddCustomWord}>
              <Plus size={15} aria-hidden />
              Save to Word Bank
            </button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </motion.div>
  );
}
