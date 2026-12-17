import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Check, Flame, RotateCcw } from 'lucide-react';
import { Panel, Metric, Progress } from '../shared/ui';
import { CONTENT_EASE } from '../shared/navigation-motion';
import { day } from '../shared/store';
import {
  ABSTRACT_DAILY_PLAN,
  ABSTRACT_SKILLS,
  DAILY_MODULES,
  DAILY_TOTAL_MINUTES,
  GRAMMAR_COVERAGE,
  RC_PASSAGES,
  RC_QUESTION_TYPES,
  REASONING_DAILY_PLAN,
  REASONING_SKILLS,
  VERBAL_SKILLS,
  generateAbstractSession,
  generateReasoningSession,
  generateVerbalSession,
  loadDailyStore,
  saveDailyStore,
  type AbstractSvgSpec,
  type DailyModuleId,
  type DailyTrainingStore,
  type DrillQuestion,
  type RcPassageGroup,
} from '../content/daily-training';
import './daily-training.css';

export type DailyTrainingView = 'dashboard' | 'verbal' | 'rc' | 'reasoning' | 'abstract';

function AbstractSvg({ spec }: { spec: AbstractSvgSpec }) {
  const renderShape = (s: AbstractSvgSpec['shapes'][number], i: number) => (
    <div key={i} className="dt-svg-box">
      <svg width="48" height="48" viewBox="0 0 48 48" aria-label={s.type}>
        {s.type === 'arrow' && (
          <g transform={`rotate(${s.angle} 24 24)`}>
            <line x1="24" y1="38" x2="24" y2="12" stroke={s.fill || '#2563eb'} strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="24,6 15,18 33,18" fill={s.fill || '#2563eb'} />
          </g>
        )}
        {s.type === 'square' && (
          <g>
            <rect x="6" y="6" width="36" height="36" rx="4" fill="none" stroke={s.fill || '#0f766e'} strokeWidth="2.5" />
            {Array.from({ length: Math.min(9, s.dots || 0) }).map((_, di) => {
              const col = di % 3;
              const row = Math.floor(di / 3);
              return <circle key={di} cx={15 + col * 9} cy={15 + row * 9} r="2.8" fill={s.fill || '#0f766e'} />;
            })}
          </g>
        )}
      </svg>
    </div>
  );

  return (
    <div className="dt-svg-row">
      {spec.shapes.map(renderShape)}
      {spec.kind === 'row' && (
        <div className="dt-svg-box" style={{ fontWeight: 700, fontSize: '1.2rem' }}>?</div>
      )}
    </div>
  );
}

export function DailyTraining({
  profile = 'main',
  initialView = 'dashboard',
  onNavigatePage,
  onActive,
}: {
  profile?: string;
  initialView?: DailyTrainingView;
  onNavigatePage?: (page: string) => void;
  onActive?: (active: boolean) => void;
}) {
  const reduce = useReducedMotion();
  const today = day();
  const [store, setStore] = useState<DailyTrainingStore>(() => loadDailyStore(profile));
  const [view, setView] = useState<DailyTrainingView>(initialView);

  useEffect(() => {
    setView(initialView);
  }, [initialView]);

  // Active MCQ drill state (Verbal / Reasoning / Abstract)
  const [drill, setDrill] = useState<{
    kind: 'verbal' | 'reasoning' | 'abstract';
    title: string;
    questions: DrillQuestion[];
    idx: number;
    selected: string | null;
    correct: number;
    answered: number;
  } | null>(null);

  // Active RC state
  const [activeRc, setActiveRc] = useState<{
    passage: RcPassageGroup;
    phase: 'reading' | 'answering' | 'done';
    readStartMs: number;
    readSeconds: number;
    idx: number;
    selected: string | null;
    correct: number;
  } | null>(null);

  useEffect(() => {
    onActive?.(Boolean(drill || (activeRc && activeRc.phase !== 'done')));
    return () => onActive?.(false);
  }, [drill, activeRc, onActive]);

  const persist = (next: DailyTrainingStore) => {
    setStore(next);
    saveDailyStore(profile, next);
  };

  const todayMap = store.completed[today] || {};
  const completedCount = DAILY_MODULES.filter(m => todayMap[m.id]).length;
  const completedMinutes = DAILY_MODULES.reduce((s, m) => s + (todayMap[m.id] ? m.minutes : 0), 0);

  const toggleModule = (id: DailyModuleId) => {
    const nextMap = { ...todayMap, [id]: !todayMap[id] };
    persist({ ...store, completed: { ...store.completed, [today]: nextMap } });
  };

  const markDone = (id: DailyModuleId) => {
    if (todayMap[id]) return;
    const nextMap = { ...todayMap, [id]: true };
    persist({ ...store, completed: { ...store.completed, [today]: nextMap } });
  };

  const resetChecklist = () => {
    persist({ ...store, completed: { ...store.completed, [today]: {} } });
    toast.success('Daily training checklist reset.');
  };

  const rcTiers = useMemo(() => {
    const easy = RC_PASSAGES.find(p => p.difficulty === 'Easy') ?? RC_PASSAGES[0];
    const med = RC_PASSAGES.find(p => p.difficulty === 'Medium') ?? RC_PASSAGES[1] ?? RC_PASSAGES[0];
    const hard = RC_PASSAGES.find(p => p.difficulty === 'Hard') ?? RC_PASSAGES[2] ?? med;
    return [
      { label: 'RC 01 — Easy / Moderate', desc: 'Speed, factual questions & direct comprehension (7 min)', passage: easy },
      { label: 'RC 02 — CET Level', desc: 'Inference, central idea, vocabulary & tone (10 min)', passage: med },
      { label: 'RC 03 — Hard / CET Level', desc: 'Complex arguments & close options (13 min)', passage: hard },
    ];
  }, []);

  const launchDrill = (kind: 'verbal' | 'reasoning' | 'abstract', skillId: string, label: string, count: number) => {
    const seed = `${kind}-${skillId}-${today}-${Date.now()}`;
    const questions =
      kind === 'verbal'
        ? generateVerbalSession(skillId, count, seed)
        : kind === 'reasoning'
        ? generateReasoningSession(skillId, count, seed)
        : generateAbstractSession(skillId, count, seed);
    if (!questions.length) {
      toast.info('No questions found for this skill.');
      return;
    }
    setDrill({ kind, title: label, questions, idx: 0, selected: null, correct: 0, answered: 0 });
  };

  const answerDrill = (opt: string) => {
    if (!drill || drill.selected !== null) return;
    const q = drill.questions[drill.idx];
    const isCorrect = opt === q.answer;
    setDrill({
      ...drill,
      selected: opt,
      correct: drill.correct + (isCorrect ? 1 : 0),
      answered: drill.answered + 1,
    });
  };

  const nextDrill = () => {
    if (!drill) return;
    if (drill.idx + 1 >= drill.questions.length) {
      const key = drill.kind === 'verbal' ? 'verbalStats' : drill.kind === 'reasoning' ? 'reasoningStats' : 'abstractStats';
      const prev = store[key];
      const nextStore: DailyTrainingStore = {
        ...store,
        [key]: { attempted: prev.attempted + drill.answered, correct: prev.correct + drill.correct },
      };
      if (drill.answered >= 10) {
        nextStore.completed = { ...store.completed, [today]: { ...todayMap, [drill.kind]: true } };
      }
      persist(nextStore);
      toast.success(`${drill.title}: ${drill.correct}/${drill.answered} correct`);
      setDrill(null);
      return;
    }
    setDrill({ ...drill, idx: drill.idx + 1, selected: null });
  };

  // Active MCQ Runner
  if (drill) {
    const q = drill.questions[drill.idx];
    const isCorrect = drill.selected === q.answer;
    return (
      <motion.div className="dt-page" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={reduce ? { duration: 0 } : CONTENT_EASE}>
        <Panel className="dt-drill-wrap">
          <div className="dt-drill-top">
            <button type="button" className="secondary" onClick={() => setDrill(null)}>
              <ArrowLeft size={14} /> Exit Drill
            </button>
            <strong>{drill.title} · Q{drill.idx + 1}/{drill.questions.length}</strong>
            <span>Score: {drill.correct}/{drill.answered}</span>
          </div>
          <Progress value={Math.round(((drill.idx + (drill.selected ? 1 : 0)) / drill.questions.length) * 100)} max={100} />
          <span className="dt-badge">{q.category} · {q.difficulty}</span>
          {q.svgSpec && <AbstractSvg spec={q.svgSpec} />}
          <p className="dt-prompt">{q.prompt}</p>
          <div className="dt-options">
            {q.options.map((opt, oi) => {
              let cls = 'dt-opt';
              if (drill.selected !== null) {
                if (opt === q.answer) cls += ' is-correct';
                else if (opt === drill.selected) cls += ' is-wrong';
              }
              return (
                <button key={oi} type="button" className={cls} disabled={drill.selected !== null} onClick={() => answerDrill(opt)}>
                  {opt}
                </button>
              );
            })}
          </div>
          {drill.selected !== null && (
            <div className="dt-feedback">
              <strong>{isCorrect ? 'Correct' : `Answer: ${q.answer}`}</strong>
              <div>{q.explanation}</div>
            </div>
          )}
          <div className="dt-actions">
            {drill.selected !== null && (
              <button type="button" onClick={nextDrill}>
                {drill.idx + 1 >= drill.questions.length ? 'Finish & Save' : 'Next Question'} <ArrowRight size={14} />
              </button>
            )}
          </div>
        </Panel>
      </motion.div>
    );
  }

  // Active RC Runner
  if (activeRc) {
    const { passage, phase, readSeconds, idx, selected, correct } = activeRc;
    const wpm = readSeconds > 0 ? Math.round((passage.wordCount / readSeconds) * 60) : 0;
    const q = passage.questions[idx];
    return (
      <motion.div className="dt-page" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={reduce ? { duration: 0 } : CONTENT_EASE}>
        <Panel className="dt-drill-wrap">
          <div className="dt-drill-top">
            <button type="button" className="secondary" onClick={() => setActiveRc(null)}>
              <ArrowLeft size={14} /> Exit RC
            </button>
            <strong>{passage.title} ({passage.wordCount} words · {passage.difficulty})</strong>
            <span>{phase === 'reading' ? 'Reading timer active' : `Read speed: ${wpm} WPM`}</span>
          </div>
          <div className="dt-passage">{passage.passage}</div>
          {phase === 'reading' && (
            <div className="dt-actions">
              <button
                type="button"
                onClick={() =>
                  setActiveRc({
                    ...activeRc,
                    phase: 'answering',
                    readSeconds: Math.max(5, Math.round((Date.now() - activeRc.readStartMs) / 1000)),
                  })
                }
              >
                Done Reading — Start Questions <ArrowRight size={14} />
              </button>
            </div>
          )}
          {phase === 'answering' && q && (
            <>
              <span className="dt-badge">Q{idx + 1}/{passage.questions.length} · {q.type}</span>
              <p className="dt-prompt">{q.prompt}</p>
              <div className="dt-options">
                {q.options.map((opt, oi) => {
                  let cls = 'dt-opt';
                  if (selected !== null) {
                    if (opt === q.answer) cls += ' is-correct';
                    else if (opt === selected) cls += ' is-wrong';
                  }
                  return (
                    <button
                      key={oi}
                      type="button"
                      className={cls}
                      disabled={selected !== null}
                      onClick={() => setActiveRc({ ...activeRc, selected: opt, correct: correct + (opt === q.answer ? 1 : 0) })}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {selected !== null && (
                <div className="dt-feedback">
                  <strong>{selected === q.answer ? 'Correct' : `Answer: ${q.answer}`}</strong>
                  <div>{q.solution}</div>
                </div>
              )}
              {selected !== null && (
                <div className="dt-actions">
                  <button
                    type="button"
                    onClick={() => {
                      if (idx + 1 >= passage.questions.length) {
                        const prev = store.rcStats;
                        const nextAvg = prev.passagesDone === 0 ? wpm : Math.round((prev.avgWpm * prev.passagesDone + wpm) / (prev.passagesDone + 1));
                        persist({
                          ...store,
                          rcStats: {
                            passagesDone: prev.passagesDone + 1,
                            attempted: prev.attempted + passage.questions.length,
                            correct: prev.correct + correct,
                            avgWpm: nextAvg,
                          },
                          completed: { ...store.completed, [today]: { ...todayMap, rc: true } },
                        });
                        setActiveRc({ ...activeRc, phase: 'done' });
                      } else {
                        setActiveRc({ ...activeRc, idx: idx + 1, selected: null });
                      }
                    }}
                  >
                    {idx + 1 >= passage.questions.length ? 'Finish Passage' : 'Next Question'} <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </>
          )}
          {phase === 'done' && (
            <div className="dt-feedback">
              <strong>Passage Complete: {correct}/{passage.questions.length} correct · {wpm} WPM</strong>
              <div className="dt-actions" style={{ marginTop: '0.6rem' }}>
                <button type="button" onClick={() => setActiveRc(null)}>Back to Daily RCs</button>
              </div>
            </div>
          )}
        </Panel>
      </motion.div>
    );
  }

  return (
    <motion.div className="dt-page" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={reduce ? { duration: 0 } : CONTENT_EASE}>
      <header className="dt-hero">
        <span className="dt-badge">
          <Flame size={12} /> AIR 1 MAH MBA CET Daily Training
        </span>
        <h1>
          {view === 'dashboard' && 'Daily Training Dashboard'}
          {view === 'verbal' && 'Verbal Practice'}
          {view === 'rc' && 'Reading Comprehension — 3 RCs Daily'}
          {view === 'reasoning' && 'Logical Reasoning Speed Practice'}
          {view === 'abstract' && 'Abstract Reasoning Practice'}
        </h1>
        <p className="dt-sub">
          {view === 'dashboard' && `${completedMinutes}/${DAILY_TOTAL_MINUTES} min · ${completedCount}/${DAILY_MODULES.length} modules completed today`}
          {view === 'verbal' && 'Backed by PrepAtlas VARC question banks (grammar, correction, fillers, para jumbles, summary & odd-one-out).'}
          {view === 'rc' && `${RC_PASSAGES.length} real PrepAtlas passages with reading timer, WPM tracking & supporting explanations.`}
          {view === 'reasoning' && 'Rapid muscle-memory drills for recurring CET reasoning operations (target: 40 Qs in 20 min).'}
          {view === 'abstract' && 'Crisp visual SVG pattern drills for CET abstract reasoning (target: 20 Qs in 10 min).'}
        </p>
      </header>

      {/* Dashboard */}
      {view === 'dashboard' && (
        <>
          <div className="dt-kpis">
            <Metric label="Minutes today" value={`${completedMinutes}/${DAILY_TOTAL_MINUTES}`} detail="Daily AIR 1 block" />
            <Metric label="Completed" value={`${completedCount}/${DAILY_MODULES.length}`} detail="Modules checked off" />
            <Metric label="Verbal accuracy" value={store.verbalStats.attempted ? `${Math.round((store.verbalStats.correct / store.verbalStats.attempted) * 100)}%` : '—'} detail={`${store.verbalStats.attempted} Qs logged`} />
            <Metric label="Avg RC speed" value={store.rcStats.avgWpm ? `${store.rcStats.avgWpm} WPM` : '—'} detail={`${store.rcStats.passagesDone} passages done`} />
          </div>

          <Panel>
            <Progress value={Math.round((completedMinutes / DAILY_TOTAL_MINUTES) * 100)} max={100} />
            <div className="dt-checklist" style={{ marginTop: '0.9rem' }}>
              {DAILY_MODULES.map(m => {
                const done = Boolean(todayMap[m.id]);
                return (
                  <div key={m.id} className={'dt-check-row' + (done ? ' is-done' : '')}>
                    <div className="dt-check-left">
                      <button type="button" className={'dt-check-toggle' + (done ? ' is-done' : '')} aria-label={`Mark ${m.label} complete`} onClick={() => toggleModule(m.id)}>
                        {done && <Check size={14} />}
                      </button>
                      <div className="dt-check-meta">
                        <strong>{m.label}</strong>
                        <span>{m.target}</span>
                      </div>
                    </div>
                    <div className="dt-check-right">
                      <span className="dt-min-pill">{m.minutes} min</span>
                      <button
                        type="button"
                        className="secondary"
                        onClick={() => {
                          if (m.page && onNavigatePage) onNavigatePage(m.page);
                          else setView(m.id as DailyTrainingView);
                        }}
                      >
                        Open
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="dt-actions" style={{ marginTop: '0.9rem' }}>
              <button type="button" className="secondary" onClick={resetChecklist}>
                <RotateCcw size={14} /> Reset daily checklist
              </button>
            </div>
          </Panel>
        </>
      )}

      {/* 01. Verbal Practice */}
      {view === 'verbal' && (
        <>
          <div className="dt-actions">
            <button type="button" onClick={() => launchDrill('verbal', 'mix', 'Daily Verbal Mix (30 Qs)', 30)}>
              Start Daily 30-Q Mix (20 min)
            </button>
            <button type="button" className="secondary" onClick={() => { markDone('verbal'); toast.success('Verbal Practice marked complete.'); }}>
              Mark Complete
            </button>
          </div>
          <Panel>
            <div className="dt-grid">
              {VERBAL_SKILLS.map(s => (
                <button key={s.id} type="button" className="dt-card" onClick={() => launchDrill('verbal', s.id, s.label, s.id === 'mix' ? 30 : 10)}>
                  <strong>{s.label}</strong>
                  <span>{s.desc}</span>
                </button>
              ))}
            </div>
          </Panel>
          <div className="dt-two-col">
            <Panel>
              <h2>Mandatory Daily Practice (30 Qs / 20 min)</h2>
              <table className="dt-table">
                <thead><tr><th>Practice</th><th>Qs</th><th>Time</th></tr></thead>
                <tbody>
                  {VERBAL_SKILLS.filter(s => s.id !== 'mix' && s.dailyQ > 0).map(s => (
                    <tr key={s.id}><td>{s.label}</td><td>{s.dailyQ}</td><td>{s.dailyMin} min</td></tr>
                  ))}
                </tbody>
              </table>
            </Panel>
            <Panel>
              <h2>Grammar Coverage (VP01–VP15)</h2>
              <table className="dt-table">
                <thead><tr><th>Code</th><th>Content</th></tr></thead>
                <tbody>
                  {GRAMMAR_COVERAGE.map(([code, name]) => (
                    <tr key={code}><td><strong>{code}</strong></td><td>{name}</td></tr>
                  ))}
                </tbody>
              </table>
            </Panel>
          </div>
        </>
      )}

      {/* 02. Reading Comprehension */}
      {view === 'rc' && (
        <>
          <Panel>
            <div className="dt-grid">
              {rcTiers.map((t, i) => (
                <button
                  key={i}
                  type="button"
                  className="dt-card"
                  onClick={() => setActiveRc({ passage: t.passage, phase: 'reading', readStartMs: Date.now(), readSeconds: 0, idx: 0, selected: null, correct: 0 })}
                >
                  <strong>{t.label}</strong>
                  <span>{t.desc} · {t.passage.wordCount} words ({t.passage.questions.length} Qs)</span>
                </button>
              ))}
            </div>
          </Panel>
          <Panel>
            <h2>All Available Passages ({RC_PASSAGES.length})</h2>
            <div className="dt-grid" style={{ marginTop: '0.6rem' }}>
              {RC_PASSAGES.slice(0, 12).map(p => (
                <button
                  key={p.id}
                  type="button"
                  className="dt-card"
                  onClick={() => setActiveRc({ passage: p, phase: 'reading', readStartMs: Date.now(), readSeconds: 0, idx: 0, selected: null, correct: 0 })}
                >
                  <strong>{p.title}</strong>
                  <span>{p.difficulty} · {p.wordCount} words · {p.questions.length} Qs</span>
                </button>
              ))}
            </div>
          </Panel>
          <Panel>
            <h2>RC Question Types (RC01–RC14)</h2>
            <table className="dt-table">
              <thead><tr><th>Code</th><th>Question Type</th></tr></thead>
              <tbody>
                {RC_QUESTION_TYPES.map(([c, label]) => (
                  <tr key={c}><td><strong>{c}</strong></td><td>{label}</td></tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </>
      )}

      {/* 03. Reasoning Speed Practice */}
      {view === 'reasoning' && (
        <>
          <div className="dt-actions">
            <button type="button" onClick={() => launchDrill('reasoning', 'mix', 'Daily LR Speed Mix (40 Qs)', 40)}>
              Start Daily 40-Q Speed Drill (20 min)
            </button>
            <button type="button" className="secondary" onClick={() => { markDone('reasoning'); toast.success('Reasoning Speed marked complete.'); }}>
              Mark Complete
            </button>
          </div>
          <Panel>
            <div className="dt-grid">
              {REASONING_SKILLS.map(s => (
                <button key={s.id} type="button" className="dt-card" onClick={() => launchDrill('reasoning', s.id, s.label, s.id === 'mix' ? 40 : 10)}>
                  <strong>{s.label}</strong>
                  <span>{s.desc}</span>
                </button>
              ))}
            </div>
          </Panel>
          <Panel>
            <h2>Mandatory Daily Practice (40 Qs / 20 min)</h2>
            <table className="dt-table">
              <thead><tr><th>Skill Block</th><th>Qs</th><th>Time</th></tr></thead>
              <tbody>
                {REASONING_DAILY_PLAN.map(r => (
                  <tr key={r.label}><td>{r.label}</td><td>{r.qs}</td><td>{r.mins} min</td></tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </>
      )}

      {/* 04. Abstract Reasoning Practice */}
      {view === 'abstract' && (
        <>
          <div className="dt-actions">
            <button type="button" onClick={() => launchDrill('abstract', 'mix', 'Daily Abstract Mix (20 Qs)', 20)}>
              Start Daily 20-Q Visual Drill (10 min)
            </button>
            <button type="button" className="secondary" onClick={() => { markDone('abstract'); toast.success('Abstract Reasoning marked complete.'); }}>
              Mark Complete
            </button>
          </div>
          <Panel>
            <div className="dt-grid">
              {ABSTRACT_SKILLS.map(s => (
                <button key={s.id} type="button" className="dt-card" onClick={() => launchDrill('abstract', s.id, s.label, s.id === 'mix' ? 20 : 10)}>
                  <strong>{s.label}</strong>
                  <span>{s.desc}</span>
                </button>
              ))}
            </div>
          </Panel>
          <Panel>
            <h2>Mandatory Daily Practice (20 Qs / 10 min)</h2>
            <table className="dt-table">
              <thead><tr><th>Practice</th><th>Qs</th><th>Time</th></tr></thead>
              <tbody>
                {ABSTRACT_DAILY_PLAN.map(a => (
                  <tr key={a.label}><td>{a.label}</td><td>{a.qs}</td><td>{a.mins} min</td></tr>
                ))}
              </tbody>
            </table>
          </Panel>
        </>
      )}
    </motion.div>
  );
}
