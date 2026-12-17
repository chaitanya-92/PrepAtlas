import { useMemo } from 'react';
import { questionById } from '../content';
import { Panel } from '../shared/ui';
import type { State } from '../shared/store';
import { ArrowRight } from 'lucide-react';
import './progress-review.css';

function analyse(state: State) {
  const tests = [...state.cetHistory].sort((a, b) => b.at.localeCompare(a.at));
  const latest = tests[0];
  const history = latest
    ? state.attempts.filter((a) => a.sessionId === latest.id)
    : state.attempts.slice(-100);
  const totals = new Map<
    string,
    { missed: number; slow: number; guessed: number; count: number; skipped: number }
  >();
  for (const a of history) {
    const q = questionById.get(a.questionId);
    if (!q?.chapter || q.source === 'tutorial-recall') continue;
    const x = totals.get(q.chapter) || { count: 0, missed: 0, slow: 0, guessed: 0, skipped: 0 };
    x.count++;
    if (a.answer === null) x.skipped++;
    else if (!a.correct) x.missed++;
    else if (a.guessed) x.guessed++;
    else if (a.seconds > q.expected) x.slow++;
    totals.set(q.chapter, x);
  }
  return {
    tests,
    latest,
    focus: [...totals.entries()]
      .map(([chapter, x]) => ({
        chapter,
        ...x,
        priority: x.missed * 3 + x.skipped * 2 + x.slow + x.guessed,
      }))
      .filter((x) => x.priority)
      .sort((a, b) => b.priority - a.priority)
      .slice(0, 3),
  };
}
export function ProgressReview({
  state,
  practice,
  tests,
  analytics,
}: {
  state: State;
  practice: (chapter: string) => void;
  tests: () => void;
  analytics: () => void;
}) {
  const report = useMemo(() => analyse(state), [state.attempts, state.cetHistory]);
  const { latest, focus } = report;
  const marks = (test: typeof latest) =>
    test.sections.reduce((n, s) => n + s.correct, 0) + '/' + test.sections.reduce((n, s) => n + s.total, 0);
  return (
    <Panel className="pa-review">
      <div className="pa-review-header">
        <div>
          <h2>What to practise next</h2>
          <small>
            {latest
              ? 'Based on ' + latest.mode + ' · ' + marks(latest)
              : state.attempts.length
                ? 'Based on your last ' + Math.min(100, state.attempts.length) + ' practice questions'
                : 'Take a sectional to get a chapter-by-chapter review.'}
          </small>
        </div>
        <button className="secondary" onClick={tests}>
          Test centre <ArrowRight size={14} />
        </button>
      </div>
      {focus.map((x) => (
        <div key={x.chapter} className="pa-review-line">
          <div>
            <strong>{x.chapter}</strong>
            <small>
              {[
                x.missed && x.missed + ' incorrect',
                x.skipped && x.skipped + ' skipped',
                x.guessed && x.guessed + ' guessed correctly',
                x.slow && x.slow + ' correct but slow',
              ]
                .filter(Boolean)
                .join(' · ')}
            </small>
          </div>
          <span>
            {x.missed
              ? 'Review the missed steps, then try a fresh set.'
              : x.skipped
                ? 'Practise the first step without a timer.'
                : x.guessed
                  ? 'Explain each choice before checking the key.'
                  : 'Repeat a short set against the time target.'}
          </span>
          <button className="secondary" onClick={() => practice(x.chapter)}>
            Practise {x.chapter}
          </button>
        </div>
      ))}
      {report.tests.length > 0 && (
        <details>
          <summary>Test history · {report.tests.length} attempts</summary>
          {report.tests.slice(0, 10).map((t) => (
            <div className="pa-review-line" key={t.id}>
              <strong>{t.mode}</strong>
              <span>
                {new Date(t.at).toLocaleDateString('en-IN')} · {Math.floor(t.seconds / 60)}m{' '}
                {t.seconds % 60}s
              </span>
              <b>{marks(t)}</b>
            </div>
          ))}
          <button onClick={analytics}>View analytics</button>
        </details>
      )}
    </Panel>
  );
}
