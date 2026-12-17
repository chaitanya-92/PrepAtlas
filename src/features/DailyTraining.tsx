import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock3,
  Shapes,
  Brain,
  Languages,
  TextSearch,
  RotateCcw,
} from 'lucide-react';
import { Panel, Progress } from '../shared/ui';
import { day } from '../shared/store';
import { loadCalcStore } from '../content/calculation-practice';
import { loadVocabStore, vocabProgress } from '../content/vocab-practice';
import {
  DAILY_MODULES,
  DAILY_TOTAL_MINUTES,
  REASONING_SKILLS,
  ABSTRACT_SKILLS,
  VERBAL_SKILLS,
  REASONING_DAILY_PLAN,
  ABSTRACT_DAILY_PLAN,
  GRAMMAR_COVERAGE,
  RC_QUESTION_TYPES,
  getDailyRcTiers,
  RC_PASSAGES,
  unlockedReadings,
  verbalPool,
  VERBAL_TOTAL_QUESTIONS,
  generateVerbalSession,
  generateReasoningSession,
  generateAbstractSession,
  loadDailyStore,
  saveDailyStore,
  type DailyTrainingStore,
  type DailyModuleId,
  type DrillQuestion,
  type RcPassageGroup,
  type VisualTile,
} from '../content/daily-training';
import './daily-training.css';

type Mix = 'verbal' | 'reasoning' | 'abstract';
export type DailyTrainingView = 'dashboard' | Mix | 'rc';
const routes = {
  verbal: 'Verbal practice',
  reasoning: 'Reasoning speed',
  abstract: 'Abstract reasoning',
  rc: 'Reading comprehension',
  calculation: 'Calculation practice',
  vocab: 'Vocab practice',
};
const icons = {
  calculation: Calculator,
  vocab: Languages,
  verbal: TextSearch,
  rc: BookOpen,
  reasoning: Brain,
  abstract: Shapes,
};
const settings = {
  verbal: {
    skills: VERBAL_SKILLS,
    plan: VERBAL_SKILLS.filter((s) => s.id !== 'mix').map((s) => ({
      label: s.label,
      qs: s.dailyQ,
      mins: s.dailyMin,
    })),
    goal: 29,
    count: 30,
    minutes: 20,
    tip: 'Read for meaning first. Check grammar, transitions and the scope of each claim.',
  },
  reasoning: {
    skills: REASONING_SKILLS,
    plan: REASONING_DAILY_PLAN,
    goal: 38,
    count: 40,
    minutes: 20,
    tip: 'Alternate quick recall with deduction. Check direction, rank and each conclusion independently.',
  },
  abstract: {
    skills: ABSTRACT_SKILLS,
    plan: ABSTRACT_DAILY_PLAN,
    goal: 19,
    count: 20,
    minutes: 10,
    tip: 'Track one feature at a time. Check direction first, then count and fill.',
  },
};
type Level = Parameters<typeof generateVerbalSession>[3];
type Session = {
  kind: Mix | 'rc';
  title: string;
  questions: DrillQuestion[];
  passage?: RcPassageGroup;
  minutes: number;
  daily: boolean;
  retry?: boolean;
};
type Result = {
  score: number;
  total: number;
  seconds: number;
  focus: string;
  wpm: number;
  missed: DrillQuestion[];
};
function clock(n: number) {
  return `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}`;
}
function Tile({ tile }: { tile: VisualTile }) {
  return (
    <svg
      viewBox="0 0 66 68"
      role="img"
      aria-label={`${tile.solid ? 'Solid' : 'Outline'} arrow ${tile.angle} degrees clockwise from up, ${tile.dots} dots`}
    >
      <path
        d="M33 5 L47 23 L38 23 L38 45 L28 45 L28 23 L19 23 Z"
        transform={`rotate(${tile.angle} 33 25)`}
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
        fill={tile.solid ? 'currentColor' : 'none'}
      />
      {Array.from({ length: tile.dots }, (_, i) => (
        <circle key={i} cx={33 + (i - (tile.dots - 1) / 2) * 11} cy={59} r={3.6} fill="currentColor" />
      ))}
    </svg>
  );
}
function Timer({ start, bank, paused }: { start: number; bank: number; paused: boolean }) {
  const [now, tick] = useState(Date.now);
  useEffect(() => {
    if (paused) return;
    tick(Date.now());
    const id = setInterval(() => tick(Date.now()), 500);
    return () => clearInterval(id);
  }, [start, paused]);
  return (
    <span className="dt-time">
      <Clock3 size={15} />
      {clock(bank + (paused ? 0 : Math.max(0, (now - start) / 1000)))}
    </span>
  );
}
function Runner({
  session,
  finish,
  exit,
  retry,
  onActive,
}: {
  session: Session;
  finish: (r: Result) => void;
  exit: () => void;
  retry: (s: Session) => void;
  onActive?: (a: boolean) => void;
}) {
  const { passage, questions, minutes, title } = session;
  const [reading, setReading] = useState(!!passage);
  const [index, setIndex] = useState(0);
  const [selected, select] = useState<string | null>(null);
  const [missed, setMissed] = useState<DrillQuestion[]>([]);
  const [start, setStart] = useState(Date.now);
  const [seconds, setSeconds] = useState(0);
  const [wpm, setWpm] = useState(0);
  const [summary, setSummary] = useState<Result>();
  const [confirmExit, setConfirm] = useState(false);
  const q = questions[index],
    spec = q.svgSpec;
  const answered = index + Number(selected !== null);
  const score = answered - missed.length;
  useEffect(() => {
    onActive?.(!summary);
    return () => onActive?.(false);
  }, [!!summary, onActive]);
  useEffect(() => {
    document.getElementById('main-workspace')?.scrollTo(0, 0);
  }, [index, reading, summary]);
  function answer(opt: string) {
    if (selected !== null) return;
    select(opt);
    setSeconds(seconds + (Date.now() - start) / 1000);
    if (opt !== q.answer) setMissed([...missed, q]);
  }
  function next() {
    if (index + 1 < questions.length) {
      setConfirm(false);
      setIndex(index + 1);
      select(null);
      setStart(Date.now());
      return;
    }
    const counts: Record<string, number> = {};
    for (const m of missed) counts[m.category] = (counts[m.category] ?? 0) + 1;
    const focus = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0] ?? '';
    const result = { score, total: questions.length, missed, seconds: Math.round(seconds), wpm, focus };
    setSummary(result);
    finish(result);
  }
  const goal = session.passage ? questions.length : Math.ceil(questions.length * 0.95);
  if (summary)
    return (
      <div className="dt-page">
        <Panel className="dt-run">
          <div className="dt-kicker">
            {session.retry ? 'Retry' : session.daily ? 'Daily practice' : 'Custom practice'} complete
          </div>
          <h1>{title}</h1>
          <div className="dt-score">
            {score}/{questions.length} correct · {Math.round((score / questions.length) * 100)}%
          </div>
          <div>
            {clock(seconds)} active time · {minutes} min target {wpm > 0 && ` · ${wpm} WPM`}
          </div>
          <div className="dt-note">
            <strong>
              {summary.focus
                ? 'Review ' + summary.focus
                : seconds > minutes * 60
                  ? 'Work on pacing'
                  : 'Accuracy target met'}
            </strong>
            <p>
              {summary.focus
                ? 'Explain your error before retrying. Check each missed question below.'
                : seconds > minutes * 60
                  ? 'Repeat a similar set and aim to finish within the time target.'
                  : 'Try a fresh set to check whether the method transfers.'}
            </p>
          </div>
          <div className="dt-row">
            <button onClick={exit}>
              Back to {routes[session.kind].toLowerCase()} <ArrowRight size={15} />
            </button>
            {!!missed.length && (
              <button
                className="secondary"
                onClick={() =>
                  retry({
                    ...session,
                    questions: missed,
                    retry: true,
                    daily: false,
                    minutes: Math.max(1, Math.ceil((minutes * missed.length) / questions.length)),
                  })
                }
              >
                <RotateCcw size={14} /> Retry {missed.length} missed
              </button>
            )}
          </div>
          {missed.map((m, i) => (
            <details key={m.id}>
              <summary>
                {i + 1}. {m.category}
              </summary>
              <p>{m.prompt}</p>
              <strong>Answer · {m.answer}</strong>
              <p>{m.explanation}</p>
            </details>
          ))}
        </Panel>
      </div>
    );
  return (
    <div className="dt-page">
      <Panel className="dt-run">
        <div className="dt-row dt-between">
          <button className="secondary" onClick={() => (answered ? setConfirm(true) : exit())}>
            <ArrowLeft size={14} /> Exit
          </button>
          <strong>{title}</strong>
          <Timer start={start} bank={seconds} paused={selected !== null} />
        </div>
        {confirmExit && (
          <div className="dt-row dt-note" role="alert">
            Leave this unfinished set? Your answers in this set will be lost.
            <button onClick={() => setConfirm(false)}>Keep going</button>
            <button className="secondary" onClick={exit}>
              Discard set
            </button>
          </div>
        )}
        <div className="dt-row dt-between">
          <span>
            {reading
              ? `${passage!.wordCount} words · ${questions.length} questions`
              : `Question ${index + 1} of ${questions.length} · ${score}/${answered} correct`}
          </span>
          <span className="dt-sub">
            {minutes} min goal · Aim for {goal}/{questions.length}
            {wpm > 0 && ` · ${wpm} WPM`}
          </span>
        </div>
        <Progress value={answered} max={questions.length} label="Questions answered" />
        <div className={passage && !reading ? 'dt-reading' : ''}>
          {passage && (
            <div className="dt-passage" tabIndex={0} aria-label="Passage">
              {passage.passage}
            </div>
          )}
          {reading ? (
            <button
              className="dt-start"
              onClick={() => {
                const elapsed = (Date.now() - start) / 1000;
                if (elapsed >= 10) setWpm(Math.round((passage!.wordCount * 60) / elapsed));
                setReading(false);
                setSeconds(elapsed);
                setStart(Date.now());
              }}
            >
              Done reading · Start questions <ArrowRight size={15} />
            </button>
          ) : (
            <div className="dt-question">
              <div className="dt-kicker">
                {q.category} · {q.difficulty}
              </div>
              <div className="dt-prompt">{q.prompt}</div>
              {spec && spec.shapes.length > 0 && (
                <div className={'dt-tiles dt-' + spec.kind}>
                  {spec.shapes.map((tile, i) => (
                    <div key={i}>
                      <Tile tile={tile} />
                    </div>
                  ))}
                  {spec.kind !== 'single' && <div>?</div>}
                </div>
              )}
              <div
                className={
                  'dt-options ' +
                  (spec ? 'dt-visual' : q.options.every((o) => o.length <= 10) ? 'dt-compact' : '')
                }
              >
                {q.options.map((opt, i) => (
                  <button
                    key={opt}
                    type="button"
                    className={
                      'dt-opt ' +
                      (selected === null
                        ? ''
                        : opt === q.answer
                          ? 'is-right'
                          : opt === selected
                            ? 'is-wrong'
                            : '')
                    }
                    disabled={selected !== null}
                    onClick={() => answer(opt)}
                  >
                    <span>{String.fromCharCode(65 + i)}</span>
                    {spec ? <Tile tile={spec.options[opt]} /> : opt}
                    {selected !== null && opt === q.answer && <CheckCircle2 size={15} />}
                  </button>
                ))}
              </div>
              {selected !== null && (
                <>
                  <div className="dt-note" role="status">
                    <strong>
                      {selected === q.answer
                        ? 'Correct'
                        : 'Correct option · ' + String.fromCharCode(65 + q.options.indexOf(q.answer))}
                    </strong>
                    <p>{q.explanation}</p>
                  </div>
                  <button onClick={next}>
                    {index === questions.length - 1 ? 'Finish & save' : 'Next question'}{' '}
                    <ArrowRight size={15} />
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </Panel>
    </div>
  );
}

export function DailyTraining({
  profile = 'main',
  initialView = 'dashboard',
  onNavigatePage,
  onActive,
  exposure,
}: {
  profile?: string;
  initialView?: DailyTrainingView;
  onNavigatePage?: (s: string) => void;
  onActive?: (a: boolean) => void;
  exposure?: Record<string, string>;
}) {
  const today = day();
  const [store, setStore] = useState(() => loadDailyStore(profile));
  const [session, start] = useState<Session>();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(0);
  const [skill, setSkill] = useState('mix');
  const [level, setLevel] = useState<Level>('cet');
  const [size, setSize] = useState(20);
  const [custom, setCustom] = useState(false);
  const [calc] = useState(() => loadCalcStore(profile));
  const [vocab] = useState(() => loadVocabStore(profile, today));
  const history = store.completedRcIds ?? [];
  const library = useMemo(() => unlockedReadings(exposure), [exposure]);
  const saved = store.rcDay?.date === today ? store.rcDay : undefined;
  const tiers = useMemo(
    () => getDailyRcTiers(today, history, library, saved?.assigned),
    [today, store, library],
  );
  const assigned = tiers.map((t) => t.passage.id);
  const read = saved?.done ?? [];
  const next = tiers.find((t) => !read.includes(t.passage.id));
  const roundScores = calc.rounds?.date === today ? Object.values(calc.rounds.scores) : [];
  const words = vocabProgress(vocab.dailyLogs[today] ?? { newWords: 0, mcqs: 0, revisions: 0 });
  const done: Record<string, boolean> = {
    ...store.completed[today],
    calculation: roundScores.length === 4,
    vocab: words >= 50,
    rc: read.length === 3,
  };
  const countDone = DAILY_MODULES.filter((m) => done[m.id]).length;
  const nextModule = DAILY_MODULES.find((m) => !done[m.id]);
  const view = initialView;
  const mix = view === 'verbal' || view === 'abstract' || view === 'reasoning' ? view : undefined;
  const meta = mix ? settings[mix] : null;
  const module = DAILY_MODULES.find((m) => m.id === view);
  function persist(value: DailyTrainingStore) {
    saveDailyStore(profile, value);
    setStore(value);
  }
  function startPassage(p: RcPassageGroup) {
    start({
      kind: 'rc',
      title: p.title,
      passage: p,
      minutes: tiers.find((t) => t.level === p.difficulty)!.minutes,
      daily: assigned.includes(p.id),
      questions: p.questions.map((q) => ({
        ...q,
        explanation: q.solution,
        category: q.type,
        skill: q.type,
        difficulty: p.difficulty,
        source: p.source,
      })),
    });
  }
  function launch(id = 'mix', daily = true, n = 10, choice: Level = level) {
    if (!mix || !meta) return;
    const seed = daily ? `daily-${mix}-mix-${today}` : undefined;
    const amount = daily ? meta.count : n;
    const questions =
      mix === 'verbal'
        ? generateVerbalSession(id, amount, seed, daily ? 'cet' : choice)
        : mix === 'reasoning'
          ? generateReasoningSession(id, amount, seed)
          : generateAbstractSession(id, amount, seed);
    if (questions.length)
      start({
        kind: mix,
        questions,
        daily,
        minutes: Math.ceil((questions.length * meta.minutes) / meta.count),
        title: daily ? routes[mix] : meta.skills.find((s) => s.id === id)!.label,
      });
  }
  function finish(r: Result) {
    if (!session || session.retry) return;
    const { kind, passage } = session;
    const key =
      kind === 'verbal'
        ? 'verbalStats'
        : kind === 'abstract'
          ? 'abstractStats'
          : kind === 'reasoning'
            ? 'reasoningStats'
            : 'rcStats';
    const prev = store[key];
    const value: DailyTrainingStore = {
      ...store,
      [key]: { ...prev, correct: prev.correct + r.score, attempted: prev.attempted + r.total },
    };
    let complete = session.daily;
    if (passage) {
      const timed = store.timedReads ?? store.rcStats.passagesDone;
      value.timedReads = timed + Number(r.wpm > 0);
      value.rcStats.passagesDone++;
      if (r.wpm) value.rcStats.avgWpm = Math.round((store.rcStats.avgWpm * timed + r.wpm) / (timed + 1));
      value.completedRcIds = [...history.filter((id) => id !== passage.id), passage.id];
      const finished = session.daily ? [...new Set([...read, passage.id])] : read;
      value.rcDay = { date: today, assigned, done: finished };
      complete = finished.length === 3;
    }
    if (complete)
      value.completed = { ...store.completed, [today]: { ...store.completed[today], [kind]: true } };
    if (session.daily)
      value.results = {
        ...store.results,
        [kind]: { date: today, score: r.score, total: r.total, seconds: r.seconds, focus: r.focus },
      };
    persist(value);
  }
  useEffect(() => {
    document.getElementById('main-workspace')?.scrollTo(0, 0);
  }, [session]);
  if (session)
    return (
      <Runner
        key={session.title}
        session={session}
        onActive={onActive}
        exit={() => start(undefined)}
        finish={finish}
        retry={(s) => start({ ...s, title: s.title + ' · retry' })}
      />
    );
  const matches = library.filter(
    (p) =>
      (filter === 'All' || p.difficulty === filter) &&
      [p.genre, p.title].join(' ').toLowerCase().includes(query.trim().toLowerCase()),
  );
  const available = mix === 'verbal' ? verbalPool(skill, level).length : Infinity;
  const last = module ? store.results?.[module.id] : undefined;
  const go = (id: DailyModuleId) => onNavigatePage?.(routes[id]);
  const startNext = () => (nextModule ? go(nextModule.id) : go('verbal'));
  return (
    <div className="dt-page">
      <header className="dt-heading">
        <div>
          <div className="dt-kicker">
            {module ? `${module.minutes} min · ${module.target}` : `${DAILY_TOTAL_MINUTES} min · Daily plan`}
          </div>
          <h1>{module?.label ?? 'Daily training'}</h1>
          <p className="dt-sub">
            {meta
              ? meta.tip
              : view === 'rc'
                ? 'Read three passages in 30 minutes. Reserve five minutes to revisit the evidence for missed answers.'
                : 'Complete the six sets at your own pace. Review mistakes before your next timed attempt.'}
          </p>
        </div>
        {meta ? (
          <button onClick={() => launch()}>
            Start daily set <ArrowRight size={15} />
          </button>
        ) : view === 'rc' ? (
          <button onClick={() => startPassage((next ?? tiers[0]).passage)}>
            {next ? 'Start next passage' : 'Repeat first passage'} <ArrowRight size={15} />
          </button>
        ) : (
          <button onClick={startNext}>
            {nextModule ? 'Continue plan' : 'Extra practice'} <ArrowRight size={15} />
          </button>
        )}
      </header>
      {view === 'dashboard' && (
        <>
          <Panel>
            <div className="dt-row dt-between">
              <h2>Today’s plan</h2>
              <strong>{countDone} of 6 complete</strong>
            </div>
            <Progress value={countDone} max={6} />
            {DAILY_MODULES.map((m) => {
              const Icon = icons[m.id],
                last = store.results?.[m.id];
              const progress =
                m.id === 'calculation'
                  ? roundScores.length + '/4 rounds'
                  : m.id === 'vocab'
                    ? words + '/50 items'
                    : m.id === 'rc'
                      ? read.length + '/3 passages'
                      : last?.date === today
                        ? `${last.score}/${last.total} · ${clock(last.seconds)}`
                        : '';
              return (
                <button key={m.id} className="dt-line" onClick={() => go(m.id)}>
                  <span className="dt-icon">
                    {done[m.id] ? <CheckCircle2 size={19} /> : <Icon size={19} />}
                  </span>
                  <span>
                    <strong>{routes[m.id]}</strong>
                    <small>
                      {m.target} · {m.minutes} min
                    </small>
                  </span>
                  <span className="dt-status">
                    {done[m.id] ? 'Complete' : progress || 'Start'}
                    {done[m.id] && progress && <small>{progress}</small>}
                  </span>
                  <ArrowRight size={16} />
                </button>
              );
            })}
          </Panel>
          <Panel>
            <h2>Accuracy goals</h2>
            <p className="dt-sub">
              Aim for 29/30 in calculation and verbal sets, 19/20 in vocabulary and visual reasoning, 38/40 in
              reasoning and full accuracy on each passage. These are practice goals.
            </p>
            {DAILY_MODULES.map((m) => {
              const r = store.results?.[m.id];
              return (
                r?.focus && (
                  <p key={m.id}>
                    <strong>{routes[m.id]}</strong> · Revisit {r.focus} · {r.date}
                  </p>
                )
              );
            })}
          </Panel>
        </>
      )}
      {last && (
        <div className="dt-note">
          Last {view === 'rc' ? 'passage' : 'daily set'} · {last.date} · {last.score}/{last.total} correct ·{' '}
          {clock(last.seconds)} {last.focus && ` · Review ${last.focus}`}
        </div>
      )}

      {view === 'rc' && (
        <>
          <Panel>
            <div className="dt-row dt-between">
              <h2>Today’s passages</h2>
              <span className="dt-sub">
                {read.length}/3 finished ·{' '}
                {store.rcStats.avgWpm
                  ? store.rcStats.avgWpm + ' WPM average'
                  : 'Reading speed after 10 seconds'}
              </span>
            </div>
            <div className="dt-grid dt-tiers">
              {tiers.map(({ label, desc, minutes, passage: p }, i) => (
                <button
                  key={p.id}
                  className={'dt-card ' + (p === next?.passage ? 'is-next' : '')}
                  onClick={() => startPassage(p)}
                >
                  <span className="dt-row dt-between">
                    <span className="dt-kicker">
                      0{i + 1} · {label}
                    </span>
                    {read.includes(p.id) ? (
                      <CheckCircle2 size={17} />
                    ) : (
                      <span className="dt-tag">{p.difficulty}</span>
                    )}
                  </span>
                  <strong>{p.title}</strong>
                  <span>{desc}</span>
                  <small>
                    {minutes} min · {p.wordCount} words · {p.questions.length} questions
                  </small>
                </button>
              ))}
            </div>
          </Panel>
          <Panel>
            <div className="dt-row dt-between">
              <h2>Passage library</h2>
              <input
                aria-label="Search passages"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(0);
                }}
                placeholder="Search title or genre"
              />
            </div>
            <div className="dt-row dt-filters">
              {['All', 'Easy', 'Medium', 'Hard'].map((l) => (
                <button
                  className="secondary"
                  key={l}
                  aria-pressed={filter === l}
                  onClick={() => {
                    setFilter(l);
                    setPage(0);
                  }}
                >
                  {l} · {library.filter((p) => l === 'All' || p.difficulty === l).length}
                </button>
              ))}
            </div>
            <div className="dt-grid">
              {matches.slice(page * 9, page * 9 + 9).map((p) => (
                <button className="dt-card" key={p.id} onClick={() => startPassage(p)}>
                  <span className="dt-row dt-between">
                    <span className="dt-kicker">{p.difficulty}</span>
                    {history.includes(p.id) && <CheckCircle2 aria-label="Read" size={15} />}
                  </span>
                  <strong>{p.title}</strong>
                  <small>
                    {p.wordCount} words · {p.questions.length} questions
                  </small>
                </button>
              ))}
            </div>
            {!matches.length ? (
              <p>No passages match these filters.</p>
            ) : (
              <div className="dt-row dt-between dt-pager">
                <button className="secondary" disabled={page === 0} onClick={() => setPage(page - 1)}>
                  Previous
                </button>
                <span aria-live="polite">
                  {page * 9 + 1}–{Math.min(matches.length, (page + 1) * 9)} of {matches.length}
                </span>
                <button
                  className="secondary"
                  disabled={(page + 1) * 9 >= matches.length}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </button>
              </div>
            )}
            {library.length < RC_PASSAGES.length && (
              <p className="dt-sub">
                {RC_PASSAGES.length - library.length} more passages unlock after you encounter them in full
                mocks.
              </p>
            )}
          </Panel>
          <Panel>
            <details>
              <summary>Reading skills to review</summary>
              {RC_QUESTION_TYPES.map(([id, name]) => (
                <p key={id}>
                  {id} · {name}
                </p>
              ))}
            </details>
          </Panel>
        </>
      )}
      {meta && mix && (
        <>
          <Panel>
            <div className="dt-row dt-between">
              <div>
                <h2>Daily set</h2>
                <p className="dt-sub">
                  {meta.count} questions · Aim for {meta.goal} correct ·{' '}
                  {Math.round((meta.minutes * 60) / meta.count)} sec per question
                </p>
              </div>
              <button className="secondary" aria-expanded={custom} onClick={() => setCustom(!custom)}>
                {custom ? 'Close options' : 'Custom practice'}
              </button>
            </div>
            {custom && (
              <div className="dt-row dt-filters">
                <label>
                  Skill
                  <select value={skill} onChange={(e) => setSkill(e.target.value)}>
                    {meta.skills.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </label>
                {mix === 'verbal' && (
                  <label>
                    Level
                    <select value={level} onChange={(e) => setLevel(e.target.value as Level)}>
                      {['cet', 'Easy', 'Medium', 'Hard', 'All'].map((l) => (
                        <option key={l} value={l}>
                          {l === 'cet' ? 'Medium + Hard' : l}
                        </option>
                      ))}
                    </select>
                  </label>
                )}
                <label>
                  Questions
                  <select value={size} onChange={(e) => setSize(Number(e.target.value))}>
                    {[10, 15, 20, 30, 40].map((n) => (
                      <option key={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <button disabled={!available} onClick={() => launch(skill, false, size)}>
                  {available ? 'Start ' + Math.min(available, size) + ' questions' : 'No items at this level'}
                </button>
              </div>
            )}
            <details className="dt-plan">
              <summary>Question and time breakdown</summary>
              <table>
                <thead>
                  <tr>
                    <th>Skill</th>
                    <th>Questions</th>
                    <th>Minutes</th>
                  </tr>
                </thead>
                <tbody>
                  {meta.plan.map((b) => (
                    <tr key={b.label}>
                      <td>{b.label}</td>
                      <td>{b.qs}</td>
                      <td>{b.mins}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          </Panel>
          <Panel>
            <div className="dt-row dt-between">
              <h2>Practise a skill</h2>
              <span className="dt-sub">
                {meta.skills.length - 1} skills{' '}
                {mix === 'verbal' && ` · ${VERBAL_TOTAL_QUESTIONS.toLocaleString()} questions`}
              </span>
            </div>
            <div className="dt-grid">
              {meta.skills
                .filter((s) => s.id !== 'mix')
                .map((s) => (
                  <button
                    key={s.id}
                    className="dt-card"
                    onClick={() => {
                      setLevel('cet');
                      launch(s.id, false, 10, 'cet');
                    }}
                  >
                    <strong>{s.label}</strong>
                    <span>{s.desc}</span>
                    <small>
                      10 questions <ArrowRight size={13} />
                    </small>
                  </button>
                ))}
            </div>
          </Panel>
          {mix === 'verbal' && (
            <Panel>
              <details>
                <summary>Grammar checklist</summary>
                {GRAMMAR_COVERAGE.map(([id, name]) => (
                  <p key={id}>
                    {id} · {name}
                  </p>
                ))}
              </details>
            </Panel>
          )}
        </>
      )}
    </div>
  );
}
