import { useEffect, useMemo, useRef, useState, type ComponentType, type KeyboardEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion, useReducedMotion } from 'motion/react';
import { toast } from 'sonner';
import {
  ArrowLeftRight,
  ArrowRight,
  Box,
  Calendar,
  CheckCircle2,
  CornerDownLeft,
  Divide,
  Grid3X3,
  Hash,
  Lightbulb,
  Minus,
  Parentheses,
  Percent,
  Plus,
  Printer,
  Radical,
  RotateCcw,
  Shuffle,
  Sigma,
  SkipForward,
  SlidersHorizontal,
  Sparkles,
  Superscript,
  Table2,
  Timer,
  X,
  XCircle,
  Zap,
} from 'lucide-react';
import { Panel, Metric, Progress } from '../shared/ui';
import { CheckField, SelectField } from '../shared/controls';
import { CONTENT_EASE } from '../shared/navigation-motion';
import { day } from '../shared/store';
import {
  CALC_SKILLS,
  calculationDay,
  calculationRounds,
  DIFFICULTY_OPTIONS,
  MODE_OPTIONS,
  PRACTICEABLE_SKILLS,
  QUESTION_COUNT_OPTIONS,
  QUICK_TRICKS_LIBRARY,
  SKILL_BY_ID,
  checkAnswer,
  formatSeconds,
  generateSessionQuestions,
  loadCalcStore,
  saveCalcStore,
  type CalcAnswerMode,
  type CalcDifficulty,
  type CalcMode,
  type CalcPracticeStore,
  type CalcQuestion,
  type CalcQuestionCount,
  type CalcSessionSummary,
  type CalcSkillId,
} from '../content/calculation-practice';
import './calculation-practice.css';

type TabId = 'practice' | 'tricks' | 'sheets';
type SkillIcon = ComponentType<{ size?: number; strokeWidth?: number; 'aria-hidden'?: boolean }>;

const SKILL_ICONS: Record<CalcSkillId, SkillIcon> = {
  addition: Plus,
  subtraction: Minus,
  multiplication: X,
  division: Divide,
  bodmas: Parentheses,
  squares: Superscript,
  percentage: Percent,
  fractions: Divide,
  'ratio-decimal-percent': ArrowLeftRight,
  'digital-sum': Hash,
  cubes: Box,
  tables: Grid3X3,
  'square-roots': Radical,
  'cube-roots': Radical,
  exponents: Sigma,
  'di-calculation': Table2,
  mix: Shuffle,
};

interface ActiveConfig {
  skill: CalcSkillId;
  topics?: Exclude<CalcSkillId, 'mix'>[];
  difficulty: CalcDifficulty;
  mode: CalcMode;
  answerMode: CalcAnswerMode;
  count: CalcQuestionCount;
  rightToLeft: boolean;
  isDaily?: boolean;
  dailyDate?: string;
  round?: number;
}

interface AnswerLog {
  question: CalcQuestion;
  userAnswer: string;
  correct: boolean;
  skipped: boolean;
  seconds: number;
}

interface ActiveSession {
  config: ActiveConfig;
  questions: CalcQuestion[];
  index: number;
  logs: AnswerLog[];
  currentStreak: number;
  bestStreak: number;
  questionStartMs: number;
  sessionStartMs: number;
  timeLeftMs: number | null;
}

interface FeedbackState {
  correct: boolean;
  skipped: boolean;
  correctAnswer: string;
  seconds: number;
}

export function CalculationPractice({
  profile = 'main',
  onActive,
}: {
  profile?: string;
  onActive?: (active: boolean) => void;
}) {
  const reduce = useReducedMotion();
  const [tab, setTab] = useState<TabId>('practice');
  const [store, setStore] = useState<CalcPracticeStore>(() => loadCalcStore(profile));
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  // Setup modal state
  const [setupSkill, setSetupSkill] = useState<CalcSkillId | null>(null);
  const [customOpen, setCustomOpen] = useState(false);
  const [difficulty, setDifficulty] = useState<CalcDifficulty>('medium');
  const [mode, setMode] = useState<CalcMode>('timed');
  const [answerMode, setAnswerMode] = useState<CalcAnswerMode>('type');
  const [count, setCount] = useState<CalcQuestionCount>(20);
  const [rightToLeft, setRightToLeft] = useState(false);
  const [customTopics, setCustomTopics] = useState<Exclude<CalcSkillId, 'mix'>[]>(
    () => store.lastCustomConfig?.topics ?? ['addition', 'subtraction', 'multiplication', 'squares'],
  );

  // Active drill state
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [summary, setSummary] = useState<{
    stats: CalcSessionSummary;
    logs: AnswerLog[];
    config: ActiveConfig;
  } | null>(null);
  const [answerInput, setAnswerInput] = useState('');
  const [showTrick, setShowTrick] = useState(false);
  const [feedback, setFeedback] = useState<FeedbackState | null>(null);
  const [elapsedTick, setElapsedTick] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const skillsSectionRef = useRef<HTMLDivElement>(null);

  // Printable sheet state
  const [sheetSkill, setSheetSkill] = useState<CalcSkillId>('mix');
  const [sheetDifficulty, setSheetDifficulty] = useState<CalcDifficulty>('medium');
  const [sheetCount, setSheetCount] = useState<number>(20);
  const [sheetShowKey, setSheetShowKey] = useState(false);
  const [sheetSeed, setSheetSeed] = useState(() => `sheet-${day()}`);
  const sheetQuestions = useMemo(
    () =>
      generateSessionQuestions({
        skill: sheetSkill,
        difficulty: sheetDifficulty,
        count: sheetCount,
        seed: sheetSeed,
      }),
    [sheetSkill, sheetDifficulty, sheetCount, sheetSeed],
  );

  const todayStr = day();

  useEffect(() => {
    setStore(loadCalcStore(profile));
  }, [profile]);

  useEffect(() => {
    onActive?.(session !== null);
  }, [session, onActive]);

  useEffect(() => () => onActive?.(false), [onActive]);

  // Timer loop for active sessions
  useEffect(() => {
    if (!session) return;
    const id = window.setInterval(() => {
      const now = Date.now();
      setElapsedTick(now);
      if (session.config.mode === '60s' || session.config.mode === '120s') {
        const limitMs = session.config.mode === '60s' ? 60000 : 120000;
        const left = limitMs - (now - session.sessionStartMs);
        if (left <= 0) {
          finishSession(session, session.logs, true);
        }
      }
    }, 100);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session]);

  useEffect(() => {
    if (session && session.config.answerMode === 'type') {
      inputRef.current?.focus();
    }
  }, [session?.index, session?.config.answerMode]);

  function startDrill(config: ActiveConfig, customQuestions?: CalcQuestion[]) {
    const questions =
      customQuestions ??
      (config.isDaily && config.round !== undefined
        ? calculationDay(config.dailyDate ?? todayStr)[config.round]
        : undefined) ??
      generateSessionQuestions({
        skill: config.skill,
        topics: config.topics,
        difficulty: config.difficulty,
        count: config.count,
        seed: config.isDaily ? `daily-${config.dailyDate ?? todayStr}` : undefined,
      });

    if (config.skill === 'mix' && config.topics?.length && !config.isDaily) {
      const nextStore: CalcPracticeStore = {
        ...store,
        lastCustomConfig: {
          topics: config.topics,
          difficulty: config.difficulty,
          mode: config.mode,
          answerMode: config.answerMode,
          count: config.count,
          rightToLeft: config.rightToLeft,
        },
      };
      setStore(nextStore);
      saveCalcStore(profile, nextStore);
    }

    const now = Date.now();
    setSetupSkill(null);
    setCustomOpen(false);
    setSummary(null);
    setAnswerInput('');
    setShowTrick(false);
    setFeedback(null);
    setElapsedTick(now);
    setSession({
      config,
      questions,
      index: 0,
      logs: [],
      currentStreak: 0,
      bestStreak: 0,
      questionStartMs: now,
      sessionStartMs: now,
      timeLeftMs: config.mode === '60s' ? 60000 : config.mode === '120s' ? 120000 : null,
    });
  }

  function finishSession(active: ActiveSession, logs: AnswerLog[], timedOut = false) {
    const totalSeconds = Math.max(0.1, (Date.now() - active.sessionStartMs) / 1000);
    const attempted = logs.length;
    const correct = logs.filter((l) => l.correct).length;
    const avgSeconds = attempted > 0 ? totalSeconds / attempted : 0;

    const sessionSummary: CalcSessionSummary = {
      id: `calc-${Date.now()}`,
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
      dailyDate: active.config.dailyDate,
    };

    const nextSkills = { ...store.skills };
    for (const log of logs) {
      const prev = nextSkills[log.question.skill] ?? {
        attempted: 0,
        correct: 0,
        totalSeconds: 0,
        bestStreak: 0,
      };
      nextSkills[log.question.skill] = {
        attempted: prev.attempted + 1,
        correct: prev.correct + (log.correct ? 1 : 0),
        totalSeconds: prev.totalSeconds + log.seconds,
        bestStreak: Math.max(prev.bestStreak, active.bestStreak),
      };
    }

    const nextDailyBest = { ...store.dailyBest };
    if (active.config.isDaily && active.config.dailyDate && active.config.round === undefined) {
      const existing = nextDailyBest[active.config.dailyDate];
      if (
        !existing ||
        correct > existing.score ||
        (correct === existing.score && totalSeconds < existing.seconds)
      ) {
        nextDailyBest[active.config.dailyDate] = {
          score: correct,
          total: active.questions.length,
          seconds: totalSeconds,
        };
      }
    }

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yStr = day(yesterday);
    let nextStreak = store.streakDays;
    if (attempted > 0) {
      if (store.lastPracticeDate === todayStr) {
        nextStreak = Math.max(1, store.streakDays);
      } else if (store.lastPracticeDate === yStr) {
        nextStreak = store.streakDays + 1;
      } else {
        nextStreak = 1;
      }
    }

    const scores = { ...(store.rounds?.date === todayStr ? store.rounds.scores : {}) };
    const round = active.config.round;
    if (active.config.isDaily && round !== undefined && attempted === 30 && logs.every((l) => !l.skipped)) {
      if (
        !scores[round] ||
        correct > scores[round].correct ||
        (correct === scores[round].correct && totalSeconds < scores[round].seconds)
      )
        scores[round] = { correct, seconds: totalSeconds };
    }
    const nextStore: CalcPracticeStore = {
      ...store,
      rounds: { date: todayStr, scores },
      skills: nextSkills,
      dailyBest: nextDailyBest,
      sessions: [sessionSummary, ...store.sessions].slice(0, 40),
      streakDays: nextStreak,
      lastPracticeDate: attempted > 0 ? todayStr : store.lastPracticeDate,
    };

    setStore(nextStore);
    saveCalcStore(profile, nextStore);
    setSession(null);
    setSummary({ stats: sessionSummary, logs, config: active.config });
    if (timedOut) {
      toast.info("Time's up! Review your drill results.");
    }
  }

  function submitCurrent(rawValue: string, skipped = false) {
    if (!session) return;
    const currentQ = session.questions[session.index];
    const now = Date.now();
    const seconds = Math.max(0.1, (now - session.questionStartMs) / 1000);
    const isCorrect = !skipped && checkAnswer(rawValue, currentQ);

    const log: AnswerLog = {
      question: currentQ,
      userAnswer: skipped ? '' : rawValue.trim(),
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
      correctAnswer: currentQ.answer,
      seconds,
    });
    setAnswerInput('');
    setShowTrick(false);

    const updatedSession: ActiveSession = {
      ...session,
      logs: nextLogs,
      currentStreak: nextStreak,
      bestStreak: nextBest,
      index: session.index + 1,
      questionStartMs: now,
    };

    if (session.index + 1 >= session.questions.length) {
      finishSession(updatedSession, nextLogs, false);
    } else {
      setSession(updatedSession);
    }
  }

  function handleAnswerInputChange(nextVal: string) {
    if (!session?.config.rightToLeft) {
      setAnswerInput(nextVal);
      return;
    }
    // Right-to-left typing: inserting a single digit prepends it to the left
    const prev = answerInput;
    if (nextVal.length === prev.length + 1 && nextVal.startsWith(prev)) {
      const added = nextVal.slice(-1);
      setAnswerInput(added + prev);
    } else if (nextVal.length === prev.length - 1 && prev.startsWith(nextVal)) {
      // Backspace removes leftmost (last typed) character
      setAnswerInput(prev.slice(1));
    } else {
      setAnswerInput(nextVal);
    }
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (answerInput.trim()) submitCurrent(answerInput, false);
    }
  }

  // Overall computed metrics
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
    };
  }, [store.skills]);

  // Recommended skill: first unpracticed skill, otherwise lowest accuracy
  const recommendedSkill = useMemo(() => {
    const unpracticed = PRACTICEABLE_SKILLS.find((s) => !store.skills[s.id]?.attempted);
    if (unpracticed) return unpracticed;
    return [...PRACTICEABLE_SKILLS].sort((a, b) => {
      const sa = store.skills[a.id];
      const sb = store.skills[b.id];
      const accA = sa && sa.attempted ? sa.correct / sa.attempted : 0;
      const accB = sb && sb.attempted ? sb.correct / sb.attempted : 0;
      return accA - accB;
    })[0];
  }, [store.skills]);

  const coreSkills = CALC_SKILLS.filter((s) => s.category === 'core');
  const advancedSkills = CALC_SKILLS.filter((s) => s.category === 'advanced');
  const combinedSkills = CALC_SKILLS.filter((s) => s.category === 'combined');
  const rounds = store.rounds?.date === todayStr ? store.rounds.scores : {};
  const startRound = (round: number) =>
    startDrill({
      skill: 'mix',
      difficulty: 'medium',
      answerMode: 'type',
      count: 30,
      mode: 'timed',
      rightToLeft: false,
      isDaily: true,
      dailyDate: todayStr,
      round,
    });
  const nextRound = calculationRounds.findIndex((_, i) => !rounds[i]);

  // Active drill view
  if (session) {
    const q = session.questions[session.index];
    const isCountdown = session.config.mode === '60s' || session.config.mode === '120s';
    const limitMs = session.config.mode === '60s' ? 60000 : 120000;
    const elapsedTotalSec = Math.max(0, (elapsedTick - session.sessionStartMs) / 1000);
    const elapsedQSec = Math.max(0, (elapsedTick - session.questionStartMs) / 1000);
    const remainingSec = isCountdown
      ? Math.max(0, (limitMs - (elapsedTick - session.sessionStartMs)) / 1000)
      : elapsedQSec;
    const skillLabel = session.config.isDaily
      ? "Today's Challenge"
      : (SKILL_BY_ID.get(session.config.skill)?.label ?? 'Mix Mode');
    const diffLabel = DIFFICULTY_OPTIONS.find((d) => d.id === session.config.difficulty)?.label ?? '';
    const pct = Math.round((session.index / session.questions.length) * 100);

    return (
      <div className="calc-session-shell">
        <div className="calc-session-topbar">
          <div className="calc-session-title">
            <strong>
              {session.config.isDaily && session.config.round !== undefined
                ? calculationRounds[session.config.round].label +
                  ' · ' +
                  calculationRounds[session.config.round].minutes +
                  ' min goal'
                : skillLabel + ' · ' + diffLabel}
            </strong>
            <span>
              Question {session.index + 1} of {session.questions.length}
              {session.currentStreak >= 2 ? ` · ${session.currentStreak} streak` : ''}
            </span>
          </div>
          <div className="calc-session-controls">
            {session.config.mode !== 'untimed' && (
              <span
                className={'calc-timer-pill' + (isCountdown && remainingSec <= 10 ? ' is-urgent' : '')}
                aria-label={isCountdown ? 'Time remaining' : 'Elapsed question time'}
              >
                <Timer size={15} aria-hidden />
                {formatSeconds(isCountdown ? remainingSec : elapsedTotalSec)}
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
          className="calc-session-progress"
          role="progressbar"
          aria-valuenow={pct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span style={{ width: `${pct}%` }} />
        </div>

        <main className="calc-arena">
          <motion.div
            key={q.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduce ? { duration: 0 } : CONTENT_EASE}
            className="calc-prompt"
          >
            {q.prompt}
          </motion.div>

          {session.config.answerMode === 'type' ? (
            <div className="calc-answer-box">
              <input
                ref={inputRef}
                type="text"
                inputMode={q.answerFormat === 'fraction' ? 'text' : 'decimal'}
                className="calc-input"
                placeholder={q.placeholder}
                aria-label="Your answer"
                value={answerInput}
                onChange={(e) => handleAnswerInputChange(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
              />
              {session.config.rightToLeft && (
                <div className="calc-input-hint">Right-to-left entry active (units digit first)</div>
              )}
              <div className="calc-action-row">
                <button type="button" className="secondary" onClick={() => submitCurrent('', true)}>
                  <SkipForward size={15} aria-hidden />
                  Skip
                </button>
                <button
                  type="button"
                  className="calc-submit-btn"
                  disabled={!answerInput.trim()}
                  onClick={() => submitCurrent(answerInput, false)}
                >
                  Submit
                  <CornerDownLeft size={15} aria-hidden />
                </button>
              </div>
            </div>
          ) : (
            <div className="calc-answer-box">
              <div className="calc-mcq-grid">
                {q.options.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className="calc-mcq-btn"
                    onClick={() => submitCurrent(opt, false)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              <button type="button" className="secondary" onClick={() => submitCurrent('', true)}>
                <SkipForward size={15} aria-hidden />
                Skip question
              </button>
            </div>
          )}

          {!showTrick ? (
            <button type="button" className="calc-trick-trigger" onClick={() => setShowTrick(true)}>
              <Lightbulb size={14} aria-hidden />
              Quick Trick
            </button>
          ) : (
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={reduce ? { duration: 0 } : CONTENT_EASE}
              className="calc-trick-card"
            >
              <div className="calc-trick-head">
                <span className="calc-trick-title">
                  <Lightbulb size={15} aria-hidden />
                  {lang === 'en' ? q.trick.titleEn : q.trick.titleHi}
                </span>
                <div className="calc-lang-toggle" role="group" aria-label="Trick language">
                  <button
                    type="button"
                    className={'calc-lang-btn' + (lang === 'en' ? ' is-active' : '')}
                    onClick={() => setLang('en')}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    className={'calc-lang-btn' + (lang === 'hi' ? ' is-active' : '')}
                    onClick={() => setLang('hi')}
                  >
                    हिंदी
                  </button>
                </div>
              </div>
              <p className="calc-trick-body">{lang === 'en' ? q.trick.bodyEn : q.trick.bodyHi}</p>
              <div className="calc-trick-steps">
                {(lang === 'en' ? q.trick.stepsEn : q.trick.stepsHi).map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
              <div className="calc-trick-footer">
                <button type="button" onClick={() => setShowTrick(false)}>
                  Got it
                </button>
              </div>
            </motion.div>
          )}

          {feedback && (
            <div role="status" className={'calc-feedback ' + (feedback.correct ? 'is-good' : 'is-bad')}>
              {feedback.correct ? (
                <>
                  <CheckCircle2
                    size={14}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
                    aria-hidden
                  />
                  Correct · {feedback.correctAnswer} · {formatSeconds(feedback.seconds)}
                </>
              ) : (
                <>
                  <XCircle
                    size={14}
                    style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }}
                    aria-hidden
                  />
                  Incorrect · correct answer {feedback.correctAnswer}
                  {feedback.skipped ? ' (skipped)' : ''} · {formatSeconds(feedback.seconds)}
                </>
              )}
            </div>
          )}
        </main>
      </div>
    );
  }

  // End-of-session review view
  if (summary) {
    const accuracy =
      summary.stats.attempted > 0 ? Math.round((summary.stats.correct / summary.stats.attempted) * 100) : 0;
    const missed = summary.logs.filter((l) => !l.correct).map((l) => l.question);
    const label = summary.config.isDaily
      ? "Today's Calculation Challenge"
      : (SKILL_BY_ID.get(summary.config.skill)?.label ?? 'Mix Mode');

    return (
      <div className="calc-page">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="eyebrow">Session complete</span>
            <h1>{label} Summary</h1>
            {summary.config.isDaily && summary.config.round !== undefined && (
              <p>
                {rounds[summary.config.round]
                  ? 'Best round score saved.'
                  : 'Complete all 30 without skipping to finish the round.'}{' '}
                {Object.keys(rounds).length}/4 rounds complete
              </p>
            )}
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
                      mode: 'untimed',
                      count: missed.length as CalcQuestionCount,
                    },
                    missed,
                  )
                }
              >
                <RotateCcw size={15} aria-hidden />
                Retry {missed.length} missed
              </button>
            )}
            {summary.config.isDaily && nextRound >= 0 && nextRound !== summary.config.round && (
              <button type="button" onClick={() => startRound(nextRound)}>
                Start {calculationRounds[nextRound].label}
              </button>
            )}
            <button type="button" onClick={() => startDrill(summary.config)}>
              Practice again
              <ArrowRight size={15} aria-hidden />
            </button>
            <button type="button" className="secondary" onClick={() => setSummary(null)}>
              All skills
            </button>
          </div>
        </div>

        <div className="calc-stats-row">
          <Metric
            label="Score"
            value={`${summary.stats.correct}/${summary.stats.attempted}`}
            detail={`${accuracy}% accuracy`}
          />
          <Metric
            label="Average speed"
            value={formatSeconds(summary.stats.avgSeconds)}
            detail="per question"
          />
          <Metric
            label="Total time"
            value={formatSeconds(summary.stats.totalSeconds)}
            detail={MODE_OPTIONS.find((m) => m.id === summary.stats.mode)?.label}
          />
          <Metric label="Best streak" value={summary.stats.bestStreak} detail="consecutive correct" />
        </div>

        <Panel>
          <h2>Question review</h2>
          <div className="calc-review-list">
            {summary.logs.map((l, idx) => (
              <div key={l.question.id + '-' + idx} className="calc-review-item">
                <span>
                  <strong className="mono">{l.question.prompt.replace(' = ?', '')}</strong>
                  {' = '}
                  <strong>{l.question.answer}</strong>
                </span>
                <span className="muted">
                  {l.skipped ? 'Skipped' : l.correct ? l.userAnswer : `You: ${l.userAnswer}`}
                </span>
                <span className="mono muted">{formatSeconds(l.seconds)}</span>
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
      className="calc-page"
    >
      {/* Top tab switcher (Practice / Quick Tricks / Sheets) */}
      <div className="calc-tabs-wrap no-print">
        <div className="calc-tabs" role="tablist" aria-label="Calculation practice views">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'practice'}
            className={'calc-tab' + (tab === 'practice' ? ' is-active' : '')}
            onClick={() => setTab('practice')}
          >
            <Zap size={14} aria-hidden />
            Practice
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'tricks'}
            className={'calc-tab' + (tab === 'tricks' ? ' is-active' : '')}
            onClick={() => setTab('tricks')}
          >
            <Lightbulb size={14} aria-hidden />
            Quick Tricks
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'sheets'}
            className={'calc-tab' + (tab === 'sheets' ? ' is-active' : '')}
            onClick={() => setTab('sheets')}
          >
            <Printer size={14} aria-hidden />
            Sheets
          </button>
        </div>
      </div>

      {tab === 'practice' && (
        <>
          <header className="calc-hero">
            <h1>Calculation practice</h1>
            <p className="calc-hero-sub">
              120 questions · 30 minutes · Aim for 29/30 or better in every round
            </p>
          </header>
          <Panel>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h2>Today’s rounds</h2>
              <strong>{Object.keys(rounds).length}/4 complete</strong>
            </div>
            <div className="calc-rounds">
              {calculationRounds.map((b, i) => (
                <button
                  key={b.label}
                  type="button"
                  className={i === nextRound ? '' : 'secondary'}
                  onClick={() => startRound(i)}
                >
                  <strong>
                    {i + 1}. {b.label}
                  </strong>
                  <span>
                    {rounds[i]
                      ? rounds[i].correct + '/30 · ' + formatSeconds(rounds[i].seconds)
                      : '30 questions · ' + b.minutes + ' min'}
                  </span>
                </button>
              ))}
            </div>
          </Panel>
          <section className="calc-challenge-grid" aria-label="More challenges">
            <div className="calc-challenge-card">
              <div>
                <span className="calc-challenge-eyebrow">
                  <Timer size={12} /> Speed check
                </span>
                <h2>One-minute sprint</h2>
                <p>10 quick calculations · Optional warm-up</p>
              </div>
              <button
                type="button"
                className="calc-challenge-btn"
                onClick={() =>
                  startDrill({
                    skill: 'mix',
                    difficulty: 'easy',
                    mode: '60s',
                    answerMode: 'type',
                    count: 10,
                    rightToLeft: false,
                    topics: ['tables', 'addition', 'subtraction', 'squares'],
                  })
                }
              >
                Start sprint <ArrowRight size={14} />
              </button>
            </div>
            <div className="calc-challenge-card">
              <div>
                <span className="calc-challenge-eyebrow">
                  <SlidersHorizontal size={12} aria-hidden />
                  Custom
                </span>
                <h2>Custom Challenge</h2>
                <p>Pick your topics, number of questions and time limit.</p>
                <div className="calc-challenge-meta">
                  Last setup:{' '}
                  {store.lastCustomConfig
                    ? `${store.lastCustomConfig.count} questions · ${store.lastCustomConfig.topics.length} topics`
                    : `${count} questions · ${customTopics.length} topics`}
                </div>
              </div>
              <button type="button" className="calc-challenge-btn" onClick={() => setCustomOpen(true)}>
                Create Challenge
                <ArrowRight size={14} aria-hidden />
              </button>
            </div>
          </section>

          {/* Compact stats row */}
          <section className="calc-stats-row" aria-label="Your calculation stats">
            <Metric label="Streak" value={`${store.streakDays}d`} detail="daily practice" />
            <Metric label="Solved" value={overall.attempted} detail="questions drilled" />
            <Metric label="Accuracy" value={`${overall.accuracy}%`} detail={`${overall.correct} correct`} />
            <Metric label="Avg speed" value={formatSeconds(overall.avgSec)} detail="per question" />
          </section>

          {/* Recommended for you */}
          <Panel className="calc-banner-card">
            <div className="calc-banner-copy">
              <span className="eyebrow" style={{ marginBottom: 2 }}>
                <Sparkles
                  size={12}
                  style={{ display: 'inline', verticalAlign: '-1px', marginRight: 5 }}
                  aria-hidden
                />
                Recommended for you
              </span>
              <h2>Start with {recommendedSkill.label}</h2>
              <p>
                {store.skills[recommendedSkill.id]?.attempted
                  ? `Currently at ${Math.round(
                      ((store.skills[recommendedSkill.id]?.correct ?? 0) /
                        Math.max(1, store.skills[recommendedSkill.id]?.attempted ?? 1)) *
                        100,
                    )}% accuracy — boost speed and consistency.`
                  : 'A quick warm-up to set your baseline.'}
              </p>
              {recommendedSkill.learnFirst && (
                <span className="calc-learn-first">
                  <Lightbulb size={13} aria-hidden />
                  Learn first: {recommendedSkill.learnFirst}
                </span>
              )}
            </div>
            <button type="button" onClick={() => setSetupSkill(recommendedSkill.id)}>
              Practice Now
              <ArrowRight size={14} aria-hidden />
            </button>
          </Panel>

          {/* Printable sheets teaser */}
          <Panel className="calc-banner-card">
            <div className="calc-banner-copy">
              <span className="eyebrow" style={{ marginBottom: 2 }}>
                <Printer
                  size={12}
                  style={{ display: 'inline', verticalAlign: '-1px', marginRight: 5 }}
                  aria-hidden
                />
                Printable sheets
              </span>
              <h2>Daily practice sheets to print, with answer keys</h2>
              <p>
                Generate one-page skill drills with optional answer keys for pen-and-paper speed training.
              </p>
            </div>
            <button type="button" className="secondary" onClick={() => setTab('sheets')}>
              Open Sheets
              <ArrowRight size={14} aria-hidden />
            </button>
          </Panel>

          {/* Core skills */}
          <section className="calc-section" ref={skillsSectionRef}>
            <div className="calc-section-title">
              <h2>Core skills</h2>
              <span className="muted">9 foundational drills</span>
            </div>
            <div className="calc-skill-grid">
              {coreSkills.map((skill) => {
                const Icon = SKILL_ICONS[skill.id];
                const stat = store.skills[skill.id as Exclude<CalcSkillId, 'mix'>];
                const acc = stat && stat.attempted ? Math.round((stat.correct / stat.attempted) * 100) : null;
                return (
                  <article key={skill.id} className="calc-skill-card">
                    <div>
                      <div className="calc-skill-head">
                        <div className="calc-skill-icon">
                          <Icon size={18} strokeWidth={2} aria-hidden />
                        </div>
                        {stat && stat.attempted > 0 && (
                          <span className="calc-skill-stat">
                            {acc}% · {formatSeconds(stat.totalSeconds / stat.attempted)}
                          </span>
                        )}
                      </div>
                      <h3 style={{ marginTop: 10 }}>{skill.label}</h3>
                      <p>{skill.shortDesc}</p>
                      {acc !== null && <Progress value={acc} max={100} label={`${skill.label} accuracy`} />}
                    </div>
                    <button type="button" className="calc-skill-cta" onClick={() => setSetupSkill(skill.id)}>
                      Practice
                      <ArrowRight size={14} aria-hidden />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Advanced skills */}
          <section className="calc-section">
            <div className="calc-section-title">
              <h2>Advanced</h2>
              <span className="muted">6 high-yield exam drills</span>
            </div>
            <div className="calc-skill-grid">
              {advancedSkills.map((skill) => {
                const Icon = SKILL_ICONS[skill.id];
                const stat = store.skills[skill.id as Exclude<CalcSkillId, 'mix'>];
                const acc = stat && stat.attempted ? Math.round((stat.correct / stat.attempted) * 100) : null;
                return (
                  <article key={skill.id} className="calc-skill-card">
                    <div>
                      <div className="calc-skill-head">
                        <div className="calc-skill-icon">
                          <Icon size={18} strokeWidth={2} aria-hidden />
                        </div>
                        {stat && stat.attempted > 0 && (
                          <span className="calc-skill-stat">
                            {acc}% · {formatSeconds(stat.totalSeconds / stat.attempted)}
                          </span>
                        )}
                      </div>
                      <h3 style={{ marginTop: 10 }}>{skill.label}</h3>
                      <p>{skill.shortDesc}</p>
                      {acc !== null && <Progress value={acc} max={100} label={`${skill.label} accuracy`} />}
                    </div>
                    <button type="button" className="calc-skill-cta" onClick={() => setSetupSkill(skill.id)}>
                      Practice
                      <ArrowRight size={14} aria-hidden />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Combined */}
          <section className="calc-section">
            <div className="calc-section-title">
              <h2>Combined</h2>
            </div>
            <div className="calc-skill-grid">
              {combinedSkills.map((skill) => {
                const Icon = SKILL_ICONS[skill.id];
                return (
                  <article key={skill.id} className="calc-skill-card">
                    <div>
                      <div className="calc-skill-head">
                        <div className="calc-skill-icon">
                          <Icon size={18} strokeWidth={2} aria-hidden />
                        </div>
                      </div>
                      <h3 style={{ marginTop: 10 }}>{skill.label}</h3>
                      <p>{skill.shortDesc}</p>
                    </div>
                    <button type="button" className="calc-skill-cta" onClick={() => setSetupSkill(skill.id)}>
                      Practice
                      <ArrowRight size={14} aria-hidden />
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          {/* How it works / Why practice */}
          <section className="calc-info-grid">
            <Panel>
              <h2>How it works</h2>
              <ol className="calc-steps">
                <li>
                  <span className="calc-step-num">1</span>Choose a skill
                </li>
                <li>
                  <span className="calc-step-num">2</span>Select difficulty and time mode
                </li>
                <li>
                  <span className="calc-step-num">3</span>Use Quick Tricks (EN / हिंदी) when stuck
                </li>
                <li>
                  <span className="calc-step-num">4</span>Track speed, accuracy and daily streak
                </li>
              </ol>
            </Panel>
            <Panel>
              <h2>Why practice calculation speed?</h2>
              <p className="muted">
                Quantitative aptitude sections in competitive exams reward rapid, low-error arithmetic. Short
                daily drills make squares, cubes, percentages, fractions and simplification automatic so you
                save minutes for high-weightage problems.
              </p>
            </Panel>
          </section>
        </>
      )}

      {tab === 'tricks' && (
        <section className="calc-section">
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div>
              <h1>Quick Tricks</h1>
              <p className="muted" style={{ margin: 0 }}>
                High-speed mental math shortcuts in English and Hindi.
              </p>
            </div>
            <div className="calc-lang-toggle" role="group" aria-label="Language">
              <button
                type="button"
                className={'calc-lang-btn' + (lang === 'en' ? ' is-active' : '')}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={'calc-lang-btn' + (lang === 'hi' ? ' is-active' : '')}
                onClick={() => setLang('hi')}
              >
                हिंदी
              </button>
            </div>
          </div>
          <div className="calc-tricks-grid">
            {QUICK_TRICKS_LIBRARY.map((t) => (
              <Panel key={t.id} className="calc-trick-lib-card">
                <span className="eyebrow" style={{ marginBottom: 0 }}>
                  {SKILL_BY_ID.get(t.skill)?.label}
                </span>
                <h3>{lang === 'en' ? t.titleEn : t.titleHi}</h3>
                <span className="calc-formula-chip">{t.formula}</span>
                <p style={{ margin: '4px 0' }}>{lang === 'en' ? t.summaryEn : t.summaryHi}</p>
                <small className="mono">{t.exampleEn}</small>
                <button
                  type="button"
                  className="secondary"
                  style={{ width: 'fit-content', marginTop: 4 }}
                  onClick={() => setSetupSkill(t.skill)}
                >
                  Practice {SKILL_BY_ID.get(t.skill)?.label}
                  <ArrowRight size={13} aria-hidden />
                </button>
              </Panel>
            ))}
          </div>
        </section>
      )}

      {tab === 'sheets' && (
        <section className="calc-section">
          <div className="no-print">
            <h1>Printable Practice Sheets</h1>
            <p className="muted" style={{ margin: '0 0 12px' }}>
              Generate fresh one-page drills for pen-and-paper timing and print directly.
            </p>
            <Panel>
              <div className="calc-sheet-controls">
                <div style={{ minWidth: 180 }}>
                  <SelectField
                    label="Topic"
                    value={sheetSkill}
                    options={CALC_SKILLS.map((s) => ({ value: s.id, label: s.label }))}
                    onChange={(v) => setSheetSkill(v as CalcSkillId)}
                  />
                </div>
                <div style={{ minWidth: 140 }}>
                  <SelectField
                    label="Difficulty"
                    value={sheetDifficulty}
                    options={DIFFICULTY_OPTIONS.map((d) => ({ value: d.id, label: d.label }))}
                    onChange={(v) => setSheetDifficulty(v as CalcDifficulty)}
                  />
                </div>
                <div style={{ minWidth: 120 }}>
                  <SelectField
                    label="Questions"
                    value={String(sheetCount)}
                    options={['10', '20', '30', '40'].map((v) => ({ value: v, label: `${v} items` }))}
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
                    onClick={() => setSheetSeed(`sheet-${Date.now()}`)}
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
                  {SKILL_BY_ID.get(sheetSkill)?.label} Practice Sheet ·{' '}
                  {DIFFICULTY_OPTIONS.find((d) => d.id === sheetDifficulty)?.label}
                </h2>
                <small>
                  {sheetCount} questions · {todayStr}
                </small>
              </div>
              <small className="muted">PrepAtlas Speed Maths</small>
            </div>
            <div className="calc-sheet-grid">
              {sheetQuestions.map((sq, i) => (
                <div key={sq.id} className="calc-sheet-row">
                  <span>
                    {i + 1}. {sq.prompt.replace(' = ?', ' =')}
                  </span>
                  <span className="calc-sheet-blank">{sheetShowKey ? sq.answer : '\u00A0'}</span>
                </div>
              ))}
            </div>
          </Panel>
        </section>
      )}

      {/* Single-skill Practice Setup Modal (Radix UI Dialog matching PrepAtlas) */}
      <Dialog.Root open={setupSkill !== null} onOpenChange={(open) => !open && setSetupSkill(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="dialog-overlay" />
          <Dialog.Content className="dialog-content calc-dialog-content">
            {setupSkill && (
              <>
                <div className="calc-dialog-head">
                  <div>
                    <Dialog.Title className="dialog-title">
                      {SKILL_BY_ID.get(setupSkill)?.label} Practice
                    </Dialog.Title>
                    <Dialog.Description className="dialog-description">
                      {SKILL_BY_ID.get(setupSkill)?.shortDesc}
                    </Dialog.Description>
                  </div>
                  <Dialog.Close asChild>
                    <button type="button" className="icon-btn" aria-label="Close">
                      <X size={16} />
                    </button>
                  </Dialog.Close>
                </div>

                <div className="calc-option-group">
                  <span className="calc-option-label">Difficulty</span>
                  <div className="calc-pill-row">
                    {DIFFICULTY_OPTIONS.map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        className={'calc-pill' + (difficulty === d.id ? ' is-selected' : '')}
                        onClick={() => setDifficulty(d.id)}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="calc-option-group">
                  <span className="calc-option-label">Mode</span>
                  <div className="calc-pill-row">
                    {MODE_OPTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        className={'calc-pill' + (mode === m.id ? ' is-selected' : '')}
                        onClick={() => setMode(m.id)}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="calc-option-group">
                  <span className="calc-option-label">Answer</span>
                  <div className="calc-pill-row two-col">
                    <button
                      type="button"
                      className={'calc-pill' + (answerMode === 'type' ? ' is-selected' : '')}
                      onClick={() => setAnswerMode('type')}
                    >
                      Type answer
                    </button>
                    <button
                      type="button"
                      className={'calc-pill' + (answerMode === 'mcq' ? ' is-selected' : '')}
                      onClick={() => setAnswerMode('mcq')}
                    >
                      Choose from options
                    </button>
                  </div>
                </div>

                {answerMode === 'type' && (
                  <div className="calc-toggle-card">
                    <div>
                      <strong>Type right-to-left</strong>
                      <small>Enter the units digit first, like working a sum on paper.</small>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={rightToLeft}
                      aria-label="Type right-to-left"
                      className="calc-switch"
                      onClick={() => setRightToLeft((v) => !v)}
                    >
                      <span className="calc-switch-thumb" />
                    </button>
                  </div>
                )}

                <div className="calc-option-group">
                  <span className="calc-option-label">Questions</span>
                  <div className="calc-pill-row">
                    {QUESTION_COUNT_OPTIONS.map((qCount) => (
                      <button
                        key={qCount}
                        type="button"
                        className={'calc-pill' + (count === qCount ? ' is-selected' : '')}
                        onClick={() => setCount(qCount)}
                      >
                        {qCount}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="calc-start-btn"
                  onClick={() =>
                    startDrill({
                      skill: setupSkill,
                      difficulty,
                      mode,
                      answerMode,
                      count,
                      rightToLeft,
                    })
                  }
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
          <Dialog.Content className="dialog-content calc-dialog-content">
            <div className="calc-dialog-head">
              <div>
                <Dialog.Title className="dialog-title">Custom Challenge</Dialog.Title>
                <Dialog.Description className="dialog-description">
                  Pick your topics, number of questions and time limit.
                </Dialog.Description>
              </div>
              <Dialog.Close asChild>
                <button type="button" className="icon-btn" aria-label="Close">
                  <X size={16} />
                </button>
              </Dialog.Close>
            </div>

            <div className="calc-option-group">
              <span className="calc-option-label">Topics ({customTopics.length} selected)</span>
              <div className="calc-topic-chips">
                {PRACTICEABLE_SKILLS.map((s) => {
                  const selected = customTopics.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={'calc-pill' + (selected ? ' is-selected' : '')}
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

            <div className="calc-option-group">
              <span className="calc-option-label">Difficulty</span>
              <div className="calc-pill-row">
                {DIFFICULTY_OPTIONS.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    className={'calc-pill' + (difficulty === d.id ? ' is-selected' : '')}
                    onClick={() => setDifficulty(d.id)}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="calc-option-group">
              <span className="calc-option-label">Mode</span>
              <div className="calc-pill-row">
                {MODE_OPTIONS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={'calc-pill' + (mode === m.id ? ' is-selected' : '')}
                    onClick={() => setMode(m.id)}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="calc-option-group">
              <span className="calc-option-label">Questions</span>
              <div className="calc-pill-row">
                {QUESTION_COUNT_OPTIONS.map((qCount) => (
                  <button
                    key={qCount}
                    type="button"
                    className={'calc-pill' + (count === qCount ? ' is-selected' : '')}
                    onClick={() => setCount(qCount)}
                  >
                    {qCount}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              className="calc-start-btn"
              onClick={() =>
                startDrill({
                  skill: 'mix',
                  topics: customTopics,
                  difficulty,
                  mode,
                  answerMode,
                  count,
                  rightToLeft,
                })
              }
            >
              <Timer size={15} aria-hidden />
              Start Custom Challenge
            </button>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </motion.div>
  );
}
