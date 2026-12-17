import { useEffect, useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { toast } from 'sonner';
import { ArrowLeft, ArrowRight, Calendar, Check, Flame, RotateCcw, SlidersHorizontal } from 'lucide-react';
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
  VERBAL_TOTAL_QUESTIONS,
  generateAbstractSession,
  generateReasoningSession,
  generateVerbalSession,
  getDailyRcTiers,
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

function sourceLabel(src: string): string {
  if (src === 'original-mock-v2') return 'Mock RC';
  if (src === 'pyq-pattern-original') return 'PYQ-Pattern';
  return 'CET Drill';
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

  // Custom Challenge panel state
  const [showCustom, setShowCustom] = useState(false);
  const [customDiff, setCustomDiff] = useState<'cet' | 'Medium' | 'Hard'>('cet');
  const [customCount, setCustomCount] = useState<number>(20);
  const [customSkill, setCustomSkill] = useState<string>('mix');

  // RC browse state
  const [rcDiffFilter, setRcDiffFilter] = useState<'All' | 'Easy' | 'Medium' | 'Hard'>('All');
  const [rcQuery, setRcQuery] = useState('');
  const [rcShowAll, setRcShowAll] = useState(false);

  useEffect(() => {
    setView(initialView);
    setShowCustom(false);
    setCustomSkill('mix');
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
  const completedRcIds = store.completedRcIds ?? [];
  const completedRcSet = useMemo(() => new Set(completedRcIds), [completedRcIds]);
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

  const rcTiers = useMemo(() => getDailyRcTiers(today, completedRcIds), [today, completedRcIds]);

  const rcCounts = useMemo(() => ({
    All: RC_PASSAGES.length,
    Easy: RC_PASSAGES.filter(p => p.difficulty === 'Easy').length,
    Medium: RC_PASSAGES.filter(p => p.difficulty === 'Medium').length,
    Hard: RC_PASSAGES.filter(p => p.difficulty === 'Hard').length,
  }), []);

  const filteredPassages = useMemo(() => {
    const q = rcQuery.trim().toLowerCase();
    return RC_PASSAGES.filter(p => {
      if (rcDiffFilter !== 'All' && p.difficulty !== rcDiffFilter) return false;
      if (q && !p.title.toLowerCase().includes(q) && !p.genre.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [rcDiffFilter, rcQuery]);

  const visiblePassages = rcShowAll ? filteredPassages : filteredPassages.slice(0, 18);

  const launchDrill = (
    kind: 'verbal' | 'reasoning' | 'abstract',
    skillId: string,
    label: string,
    count: number,
    dailySeed = false,
    diff: 'cet' | 'Medium' | 'Hard' | 'All' = 'cet'
  ) => {
    const seed = dailySeed ? `daily-${kind}-${skillId}-${today}` : `${kind}-${skillId}-${today}-${Date.now()}`;
    const questions =
      kind === 'verbal'
        ? generateVerbalSession(skillId, count, seed, diff)
        : kind === 'reasoning'
        ? generateReasoningSession(skillId, count, seed)
        : generateAbstractSession(skillId, count, seed);
    if (!questions.length) {
      toast.info('No questions found for this skill.');
      return;
    }
    setShowCustom(false);
    setDrill({ kind, title: label, questions, idx: 0, selected: null, correct: 0, answered: 0 });
  };

  const startRc = (passage: RcPassageGroup) => {
    setActiveRc({
      passage,
      phase: 'reading',
      readStartMs: Date.now(),
      readSeconds: 0,
      idx: 0,
      selected: null,
      correct: 0,
    });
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
      const statsKey =
        drill.kind === 'verbal' ? 'verbalStats' : drill.kind === 'reasoning' ? 'reasoningStats' : 'abstractStats';
      const prev = store[statsKey];
      persist({
        ...store,
        [statsKey]: {
          attempted: prev.attempted + drill.answered,
          correct: prev.correct + drill.correct,
        },
        completed: { ...store.completed, [today]: { ...todayMap, [drill.kind]: true } },
      });
      toast.success(`${drill.title}: ${drill.correct}/${drill.questions.length} correct!`);
      setDrill(null);
      return;
    }
    setDrill({ ...drill, idx: drill.idx + 1, selected: null });
  };

  // Active MCQ Drill Runner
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
            <strong>{drill.title}</strong>
            <span>Q {drill.idx + 1}/{drill.questions.length} · Score {drill.correct}/{drill.answered}</span>
          </div>
          <Progress value={Math.round(((drill.idx + 1) / drill.questions.length) * 100)} max={100} />
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="dt-badge">{q.category}</span>
            <span className={`dt-mini-tag is-${q.difficulty.toLowerCase()}`}>{q.difficulty}</span>
          </div>
          <p className="dt-prompt">{q.prompt}</p>
          {q.svgSpec && <AbstractSvg spec={q.svgSpec} />}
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
                        const nextDoneIds = completedRcSet.has(passage.id) ? completedRcIds : [...completedRcIds, passage.id];
                        persist({
                          ...store,
                          rcStats: {
                            passagesDone: prev.passagesDone + 1,
                            attempted: prev.attempted + passage.questions.length,
                            correct: prev.correct + correct,
                            avgWpm: nextAvg,
                          },
                          completedRcIds: nextDoneIds,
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

  const heroMeta: Record<DailyTrainingView, { badge: string; title: string; sub: string; cta?: () => void; ctaLabel?: string }> = {
    dashboard: {
      badge: `${DAILY_TOTAL_MINUTES}-MIN DAILY AIR 1 ROUTINE`,
      title: 'Daily Training Hub',
      sub: `${completedMinutes}/${DAILY_TOTAL_MINUTES} min · ${completedCount}/${DAILY_MODULES.length} modules completed today across Quant, Vocab, Verbal, RC, LR Speed & Abstract.`,
      cta: () => {
        if (onNavigatePage) onNavigatePage('Calculation practice');
        else setView('verbal');
      },
      ctaLabel: 'Start Daily Block',
    },
    verbal: {
      badge: '20-MIN DAILY ROUTINE',
      title: 'Verbal Practice',
      sub: `${VERBAL_TOTAL_QUESTIONS.toLocaleString()} CET-level PrepAtlas VARC questions across error spotting, correction, fillers, para jumbles, summary & odd-one-out.`,
      cta: () => launchDrill('verbal', 'mix', 'Daily Verbal Mix (30 Qs)', 30, false, 'cet'),
      ctaLabel: 'Start Practicing',
    },
    rc: {
      badge: '35-MIN DAILY ROUTINE',
      title: 'Reading Comprehension',
      sub: `${RC_PASSAGES.length} real PrepAtlas passages (PYQ-pattern & mock RCs) with reading timer, WPM tracking & evidence explanations.`,
      cta: () => startRc(rcTiers[0].passage),
      ctaLabel: 'Start RC 01',
    },
    reasoning: {
      badge: '20-MIN DAILY ROUTINE',
      title: 'Reasoning Speed Practice',
      sub: 'CET-level muscle-memory drills for alphabet shifts, ×2±k & second-diff series, alternating coding, ranking & syllogisms.',
      cta: () => launchDrill('reasoning', 'mix', 'Daily LR Speed Mix (40 Qs)', 40, false),
      ctaLabel: 'Start Practicing',
    },
    abstract: {
      badge: '10-MIN DAILY ROUTINE',
      title: 'Abstract Reasoning Practice',
      sub: 'Crisp visual SVG drills with mirror + rotation, water flip + rotation, series & matrix patterns (target: 20 Qs in 10 min).',
      cta: () => launchDrill('abstract', 'mix', 'Daily Abstract Mix (20 Qs)', 20, false),
      ctaLabel: 'Start Practicing',
    },
  };

  const hero = heroMeta[view];

  return (
    <motion.div className="dt-page" initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={reduce ? { duration: 0 } : CONTENT_EASE}>
      <header className="dt-hero-centered">
        <span className="dt-badge">
          <Flame size={12} /> {hero.badge}
        </span>
        <h1>{hero.title}</h1>
        <p className="dt-sub">{hero.sub}</p>
        {hero.cta && (
          <div className="dt-actions" style={{ marginTop: '0.35rem', justifyContent: 'center' }}>
            <button type="button" onClick={hero.cta}>
              {hero.ctaLabel} <ArrowRight size={14} />
            </button>
          </div>
        )}
      </header>

      {/* Dashboard */}
      {view === 'dashboard' && (
        <>
          <div className="dt-challenge-grid">
            <div className="dt-challenge-card">
              <div>
                <span className="dt-challenge-eyebrow"><Calendar size={12} /> Daily</span>
                <h2>Today&apos;s Mixed VARC Sprint</h2>
                <p>30 CET-level MCQs · Mixed Grammar, Fillers, Para Jumbles &amp; Summary</p>
                <div className="dt-challenge-meta">Same seeded set every day for consistent benchmarking</div>
              </div>
              <button
                type="button"
                className="dt-challenge-btn"
                onClick={() => launchDrill('verbal', 'mix', "Today's Verbal Challenge (30 Qs)", 30, true, 'cet')}
              >
                Start Verbal Sprint <ArrowRight size={14} />
              </button>
            </div>
            <div className="dt-challenge-card">
              <div>
                <span className="dt-challenge-eyebrow"><Flame size={12} /> Daily</span>
                <h2>Today&apos;s LR + Abstract Sprint</h2>
                <p>40 LR Speed Qs + 20 Visual SVG Qs · Built for 200-Q CET speed</p>
                <div className="dt-challenge-meta">Seeded daily mix · Compound positions, ×2±k &amp; dual flips</div>
              </div>
              <button
                type="button"
                className="dt-challenge-btn"
                onClick={() => launchDrill('reasoning', 'mix', "Today's LR Speed Challenge (40 Qs)", 40, true)}
              >
                Start LR Speed Sprint <ArrowRight size={14} />
              </button>
            </div>
          </div>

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
          <div className="dt-challenge-grid">
            <div className="dt-challenge-card">
              <div>
                <span className="dt-challenge-eyebrow"><Calendar size={12} /> Daily</span>
                <h2>Today&apos;s Verbal Challenge</h2>
                <p>30 MCQs · Mixed CET Skills · 20-Min Sprint</p>
                <div className="dt-challenge-meta">Same seeded set every day · Medium &amp; Hard VARC items only</div>
              </div>
              <button
                type="button"
                className="dt-challenge-btn"
                onClick={() => launchDrill('verbal', 'mix', "Today's Verbal Challenge (30 Qs)", 30, true, 'cet')}
              >
                Start Challenge <ArrowRight size={14} />
              </button>
            </div>
            <div className="dt-challenge-card">
              <div>
                <span className="dt-challenge-eyebrow"><SlidersHorizontal size={12} /> Custom</span>
                <h2>Custom Challenge</h2>
                <p>Pick your verbal skill, CET difficulty tier and question count.</p>
                <div className="dt-challenge-meta">{VERBAL_TOTAL_QUESTIONS.toLocaleString()} questions indexed across 11 drills</div>
              </div>
              <button type="button" className="dt-challenge-btn" onClick={() => setShowCustom(v => !v)}>
                {showCustom ? 'Close Customizer' : 'Create Challenge'} <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {showCustom && (
            <Panel className="dt-custom-box">
              <strong>Configure Custom Verbal Drill</strong>
              <div className="dt-custom-row">
                <span className="dt-sub">Difficulty:</span>
                {(['cet', 'Medium', 'Hard'] as const).map(d => (
                  <button key={d} type="button" className={'dt-pill' + (customDiff === d ? ' is-active' : '')} onClick={() => setCustomDiff(d)}>
                    {d === 'cet' ? 'CET Mixed (Med+Hard)' : d}
                  </button>
                ))}
              </div>
              <div className="dt-custom-row">
                <span className="dt-sub">Questions:</span>
                {[10, 15, 20, 30].map(n => (
                  <button key={n} type="button" className={'dt-pill' + (customCount === n ? ' is-active' : '')} onClick={() => setCustomCount(n)}>
                    {n} Qs
                  </button>
                ))}
              </div>
              <div className="dt-custom-row">
                <span className="dt-sub">Skill:</span>
                <select className="dt-search" value={customSkill} onChange={e => setCustomSkill(e.target.value)}>
                  {VERBAL_SKILLS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    const label = VERBAL_SKILLS.find(s => s.id === customSkill)?.label ?? 'Custom Verbal';
                    launchDrill('verbal', customSkill, `${label} (${customCount} Qs)`, customCount, false, customDiff);
                  }}
                >
                  Launch Drill <ArrowRight size={14} />
                </button>
              </div>
            </Panel>
          )}

          <Panel>
            <div className="dt-actions" style={{ justifyContent: 'space-between', marginBottom: '0.6rem' }}>
              <h2 style={{ margin: 0 }}>Daily Target — 20 minutes</h2>
              <button type="button" className="secondary" onClick={() => { markDone('verbal'); toast.success('Verbal Practice marked complete.'); }}>
                {todayMap.verbal ? 'Completed Today' : 'Mark Complete'}
              </button>
            </div>
            <div className="dt-grid">
              {VERBAL_SKILLS.map(s => (
                <button key={s.id} type="button" className="dt-card" onClick={() => launchDrill('verbal', s.id, s.label, s.id === 'mix' ? 30 : 10, false, 'cet')}>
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
          <div className="dt-challenge-grid">
            <div className="dt-challenge-card">
              <div>
                <span className="dt-challenge-eyebrow"><Calendar size={12} /> Daily</span>
                <h2>Today&apos;s 3-RC Challenge</h2>
                <p>Easy → CET Level → Hard · {rcTiers.reduce((s, t) => s + t.passage.questions.length, 0)} Qs · 35-Min Sprint</p>
                <div className="dt-challenge-meta">Unseen passages prioritized automatically · Seeded daily for today</div>
              </div>
              <button type="button" className="dt-challenge-btn" onClick={() => startRc(rcTiers[0].passage)}>
                Start RC 01 <ArrowRight size={14} />
              </button>
            </div>
            <div className="dt-challenge-card">
              <div>
                <span className="dt-challenge-eyebrow"><SlidersHorizontal size={12} /> Custom</span>
                <h2>Browse &amp; Filter {RC_PASSAGES.length} RCs</h2>
                <p>Pick by difficulty (Easy: {rcCounts.Easy} · Med: {rcCounts.Medium} · Hard: {rcCounts.Hard}) or search topic.</p>
                <div className="dt-challenge-meta">{completedRcIds.length} completed · Avg speed: {store.rcStats.avgWpm ? `${store.rcStats.avgWpm} WPM` : '—'}</div>
              </div>
              <button
                type="button"
                className="dt-challenge-btn"
                onClick={() => {
                  setRcDiffFilter('Hard');
                  setRcShowAll(true);
                  document.getElementById('dt-rc-browser')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Jump to Hard RCs <ArrowRight size={14} />
              </button>
            </div>
          </div>

          <Panel>
            <h2 style={{ marginTop: 0 }}>Today&apos;s Recommended 3 RCs</h2>
            <div className="dt-grid" style={{ marginTop: '0.6rem' }}>
              {rcTiers.map((t, i) => {
                const isDone = completedRcSet.has(t.passage.id);
                return (
                  <button key={i} type="button" className="dt-card dt-rc-tier-card" onClick={() => startRc(t.passage)}>
                    <div className="dt-rc-card-top">
                      <span className="dt-rc-tier-title">{t.label}</span>
                      <span className={`dt-mini-tag ${isDone ? 'is-done' : `is-${t.passage.difficulty.toLowerCase()}`}`}>
                        {isDone ? 'Done' : t.passage.difficulty}
                      </span>
                    </div>
                    <span className="dt-rc-passage-name">{t.passage.title}</span>
                    <span>{t.desc}</span>
                    <span>{t.minutes} min · {t.passage.wordCount} words · {t.passage.questions.length} Qs · {sourceLabel(t.passage.source)}</span>
                  </button>
                );
              })}
            </div>
          </Panel>

          <div id="dt-rc-browser"><Panel>
            <div className="dt-filter-bar">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
                <strong style={{ marginRight: '0.35rem' }}>All Passages ({filteredPassages.length})</strong>
                {(['All', 'Easy', 'Medium', 'Hard'] as const).map(d => (
                  <button
                    key={d}
                    type="button"
                    className={'dt-pill' + (rcDiffFilter === d ? ' is-active' : '')}
                    onClick={() => setRcDiffFilter(d)}
                  >
                    {d} ({rcCounts[d]})
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="dt-search"
                placeholder="Search title or genre…"
                value={rcQuery}
                onChange={e => setRcQuery(e.target.value)}
              />
            </div>

            <div className="dt-grid">
              {visiblePassages.map(p => {
                const isDone = completedRcSet.has(p.id);
                return (
                  <button key={p.id} type="button" className="dt-card" onClick={() => startRc(p)}>
                    <div className="dt-rc-card-top">
                      <span className={`dt-mini-tag is-${p.difficulty.toLowerCase()}`}>{p.difficulty}</span>
                      <span className={`dt-mini-tag ${isDone ? 'is-done' : ''}`}>{isDone ? 'Done' : sourceLabel(p.source)}</span>
                    </div>
                    <strong>{p.title}</strong>
                    <span>{p.wordCount} words · {p.questions.length} Qs · {p.genre}</span>
                  </button>
                );
              })}
            </div>

            {filteredPassages.length > 18 && (
              <div className="dt-actions" style={{ marginTop: '0.85rem', justifyContent: 'center' }}>
                <button type="button" className="secondary" onClick={() => setRcShowAll(v => !v)}>
                  {rcShowAll ? 'Show Fewer' : `Show All ${filteredPassages.length} Passages`}
                </button>
              </div>
            )}
          </Panel>

          </div>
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
          <div className="dt-challenge-grid">
            <div className="dt-challenge-card">
              <div>
                <span className="dt-challenge-eyebrow"><Calendar size={12} /> Daily</span>
                <h2>Today&apos;s LR Speed Challenge</h2>
                <p>40 MCQs · Mixed CET Speed Skills · 20-Min Sprint</p>
                <div className="dt-challenge-meta">Same seeded set daily · Series, coding, ranking &amp; syllogisms</div>
              </div>
              <button
                type="button"
                className="dt-challenge-btn"
                onClick={() => launchDrill('reasoning', 'mix', "Today's LR Speed Challenge (40 Qs)", 40, true)}
              >
                Start Challenge <ArrowRight size={14} />
              </button>
            </div>
            <div className="dt-challenge-card">
              <div>
                <span className="dt-challenge-eyebrow"><SlidersHorizontal size={12} /> Custom</span>
                <h2>Custom Challenge</h2>
                <p>Pick a reasoning skill and question count for targeted speed drills.</p>
                <div className="dt-challenge-meta">18 CET-level skill generators</div>
              </div>
              <button type="button" className="dt-challenge-btn" onClick={() => setShowCustom(v => !v)}>
                {showCustom ? 'Close Customizer' : 'Create Challenge'} <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {showCustom && (
            <Panel className="dt-custom-box">
              <strong>Configure Custom Reasoning Drill</strong>
              <div className="dt-custom-row">
                <span className="dt-sub">Questions:</span>
                {[10, 20, 30, 40].map(n => (
                  <button key={n} type="button" className={'dt-pill' + (customCount === n ? ' is-active' : '')} onClick={() => setCustomCount(n)}>
                    {n} Qs
                  </button>
                ))}
              </div>
              <div className="dt-custom-row">
                <span className="dt-sub">Skill:</span>
                <select className="dt-search" value={customSkill} onChange={e => setCustomSkill(e.target.value)}>
                  {REASONING_SKILLS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    const label = REASONING_SKILLS.find(s => s.id === customSkill)?.label ?? 'Custom LR Speed';
                    launchDrill('reasoning', customSkill, `${label} (${customCount} Qs)`, customCount, false);
                  }}
                >
                  Launch Drill <ArrowRight size={14} />
                </button>
              </div>
            </Panel>
          )}

          <Panel>
            <div className="dt-actions" style={{ justifyContent: 'space-between', marginBottom: '0.6rem' }}>
              <h2 style={{ margin: 0 }}>Daily Target — 20 minutes</h2>
              <button type="button" className="secondary" onClick={() => { markDone('reasoning'); toast.success('Reasoning Speed marked complete.'); }}>
                {todayMap.reasoning ? 'Completed Today' : 'Mark Complete'}
              </button>
            </div>
            <div className="dt-grid">
              {REASONING_SKILLS.map(s => (
                <button key={s.id} type="button" className="dt-card" onClick={() => launchDrill('reasoning', s.id, s.label, s.id === 'mix' ? 40 : 10, false)}>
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
          <div className="dt-challenge-grid">
            <div className="dt-challenge-card">
              <div>
                <span className="dt-challenge-eyebrow"><Calendar size={12} /> Daily</span>
                <h2>Today&apos;s Abstract Challenge</h2>
                <p>20 Visual SVG Qs · Mixed CET Patterns · 10-Min Sprint</p>
                <div className="dt-challenge-meta">Same seeded set daily · Mirror + turn, water + turn &amp; series</div>
              </div>
              <button
                type="button"
                className="dt-challenge-btn"
                onClick={() => launchDrill('abstract', 'mix', "Today's Abstract Challenge (20 Qs)", 20, true)}
              >
                Start Challenge <ArrowRight size={14} />
              </button>
            </div>
            <div className="dt-challenge-card">
              <div>
                <span className="dt-challenge-eyebrow"><SlidersHorizontal size={12} /> Custom</span>
                <h2>Custom Challenge</h2>
                <p>Pick a visual reasoning pattern and drill count.</p>
                <div className="dt-challenge-meta">Sharp 5-option visual puzzles with step explanations</div>
              </div>
              <button type="button" className="dt-challenge-btn" onClick={() => setShowCustom(v => !v)}>
                {showCustom ? 'Close Customizer' : 'Create Challenge'} <ArrowRight size={14} />
              </button>
            </div>
          </div>

          {showCustom && (
            <Panel className="dt-custom-box">
              <strong>Configure Custom Abstract Drill</strong>
              <div className="dt-custom-row">
                <span className="dt-sub">Questions:</span>
                {[10, 15, 20, 30].map(n => (
                  <button key={n} type="button" className={'dt-pill' + (customCount === n ? ' is-active' : '')} onClick={() => setCustomCount(n)}>
                    {n} Qs
                  </button>
                ))}
              </div>
              <div className="dt-custom-row">
                <span className="dt-sub">Skill:</span>
                <select className="dt-search" value={customSkill} onChange={e => setCustomSkill(e.target.value)}>
                  {ABSTRACT_SKILLS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                </select>
                <button
                  type="button"
                  onClick={() => {
                    const label = ABSTRACT_SKILLS.find(s => s.id === customSkill)?.label ?? 'Custom Abstract';
                    launchDrill('abstract', customSkill, `${label} (${customCount} Qs)`, customCount, false);
                  }}
                >
                  Launch Drill <ArrowRight size={14} />
                </button>
              </div>
            </Panel>
          )}

          <Panel>
            <div className="dt-actions" style={{ justifyContent: 'space-between', marginBottom: '0.6rem' }}>
              <h2 style={{ margin: 0 }}>Daily Target — 10 minutes</h2>
              <button type="button" className="secondary" onClick={() => { markDone('abstract'); toast.success('Abstract Reasoning marked complete.'); }}>
                {todayMap.abstract ? 'Completed Today' : 'Mark Complete'}
              </button>
            </div>
            <div className="dt-grid">
              {ABSTRACT_SKILLS.map(s => (
                <button key={s.id} type="button" className="dt-card" onClick={() => launchDrill('abstract', s.id, s.label, s.id === 'mix' ? 20 : 10, false)}>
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
