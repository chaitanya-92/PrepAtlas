import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Check, Clock3, Target } from 'lucide-react';
import { curriculum } from '../content';
import { series, allSectionals, subjects, type SubjectKey } from '../content/subject-sectionals';
import { type LRSectional } from '../content/lr-sectionals/index.mjs';
import { usePapers } from '../content/paper-catalog';
import { Panel, Progress } from '../shared/ui';
import { SelectField } from '../shared/controls';
import type { CETResult, Attempt } from '../shared/store';
import type { ExamQuestion } from '../content/cet-exam.mjs';
import './lr-sectionals.css';

const filters = ['All 40', 'CET level · 20', 'Challenge · 20', 'Past slots'];
const label = (n: number) => String(n).padStart(2, '0');
const marks = (r: CETResult) => r.sections[0]?.correct ?? 0;
type Props = {
  code: SubjectKey;
  selectCode: (code: SubjectKey) => void;
  history: CETResult[];
  seen: Set<string>;
  onStart: (paper: LRSectional) => void;
  onReview: (paper: LRSectional, result: CETResult) => void;
  onSlot: (id: string) => void;
};
export function LRSectionals({ code, selectCode, history, seen, onStart, onReview, onSlot }: Props) {
  const catalog = usePapers();
  const labels = code === 'LR' ? filters : ['All 40', 'Standard · 20', 'Challenge · 20', 'Past slots'];
  const papers = series[code],
    size = papers[0].questions.length;
  const chapters = new Set(curriculum.find((s) => s.title === subjects[code])!.chapters);

  const [filter, setFilter] = useState(0);
  const results = useMemo(
    () =>
      papers.map((p) => history.filter((r) => r.mode === p.mode).sort((a, b) => a.at.localeCompare(b.at))),
    [history, papers],
  );
  const [selection, select] = useState(() => results.findIndex((rows) => !rows.length) + 1 || 40);
  const [slot, setSlot] = useState('');
  const options = catalog.papers
    .map((p) => ({ value: p.id, label: p.year + ' · Slot ' + p.slot }))
    .reverse();
  const id = slot || options[0]?.value;
  const past = catalog.items.filter((i) => i.paper === id && chapters.has(i.chapter));
  const done = results.filter((x) => x.length).length;
  const visible = papers.filter((p) => !filter || (filter === 1 ? p.cet : !p.cet));
  const selected = visible.find((p) => p.number === selection) || visible[0];
  const rows = results[selected.number - 1],
    latest = rows.at(-1);
  const exposures = selected.questions.filter(
    (q) => seen.has(q.id) || (q.sourceId && seen.has(q.sourceId)),
  ).length;
  const scores = results.filter((x) => x.length).map((x) => marks(x[0]));
  const best = scores.length ? Math.max(...scores) : null;
  return (
    <Panel className="lr40">
      <div className="lr40-tabs subject-tabs" role="group" aria-label="Sectional subject">
        {(Object.keys(subjects) as SubjectKey[]).map((k) => (
          <button className="secondary" key={k} aria-pressed={k === code} onClick={() => selectCode(k)}>
            {k === 'Quant' ? 'Quant' : subjects[k]}
          </button>
        ))}
      </div>
      <div className="lr40-top">
        <div>
          <h2>{subjects[code]} sectionals</h2>
          <small>
            40 tests · {size} questions each · {(40 * size).toLocaleString('en-IN')} distinct questions
          </small>
        </div>
        <div className="lr40-track">
          <small>
            {done} of 40 complete{best !== null ? ' · Best first score ' + best + '/' + size : ''}
          </small>
          <Progress label={code + ' sectionals complete'} value={done} max={40} />
        </div>
      </div>
      <div className="lr40-tabs" role="group" aria-label="Sectional filters">
        {labels.map((f, i) => (
          <button key={f} className="secondary" aria-pressed={filter === i} onClick={() => setFilter(i)}>
            {f}
          </button>
        ))}
      </div>
      {filter === 3 ? (
        <div className="lr40-past">
          <div>
            <h3>Previous-year {code} sections</h3>
            <small>
              Original slot order and paper pages. Only reviewed answers are scored. These provider archives
              include memory-based papers and can overlap the numbered series.
            </small>
          </div>
          {options.length ? (
            <>
              <SelectField label="Year and slot" value={id} options={options} onChange={setSlot} />
              <small>
                {past.length} {code} questions · {past.filter((q) => q.solved).length} reviewed · Untimed
              </small>
              <button disabled={!past.length} onClick={() => onSlot(id)}>
                <BookOpen size={16} /> Open {code} section
              </button>
            </>
          ) : (
            <p role="status">
              {catalog.loading
                ? 'Loading past papers…'
                : 'Connect to the hosted paper library to view past slots.'}
            </p>
          )}
        </div>
      ) : (
        <>
          <div className="lr40-grid" role="group" aria-label={'Select ' + code + ' sectional'}>
            {visible.map((p) => {
              const runs = results[p.number - 1],
                last = runs.at(-1);
              return (
                <button
                  key={p.number}
                  className="secondary"
                  aria-pressed={selected === p}
                  data-complete={!!last}
                  aria-label={p.mode + (last ? ' · Latest ' + marks(last) + '/' + size : '')}
                  onClick={() => select(p.number)}
                >
                  <strong>
                    {last && <Check size={12} />}
                    {label(p.number)}
                  </strong>
                  <span>{last ? marks(last) + '/' + size : p.minutes + ' min'}</span>
                </button>
              );
            })}
          </div>
          <div className="lr40-detail">
            <div aria-live="polite">
              <h3>
                Test {label(selected.number)} · {selected.phase}
              </h3>
              <div className="lr40-facts">
                <span>
                  <Clock3 size={14} />
                  {selected.minutes} min
                </span>
                <span>
                  <Target size={14} />
                  Target {selected.target}+/{size}
                </span>
                <span>
                  {code !== 'LR'
                    ? (selected.cet ? 'Mixed practice' : 'Challenge') +
                      ' · ' +
                      (code === 'Quant' ? '2 DI sets' : 'Verbal skills and reading')
                    : selected.cet
                      ? 'CET level · ' + selected.pyqs + ' reviewed PYQs'
                      : 'Challenge · CET-style originals'}
                </span>
              </div>
              {latest ? (
                <small>
                  First {marks(rows[0])}/{size} · Latest {marks(latest)}/{size} · Best{' '}
                  {Math.max(...rows.map(marks))}/{size} · {rows.length}{' '}
                  {rows.length === 1 ? 'attempt' : 'attempts'}
                </small>
              ) : (
                <small>
                  {exposures ? exposures + ' previously attempted in practice. ' : ''}The timer continues
                  during a reload. Solutions unlock after submission.
                </small>
              )}
            </div>
            <div className="lr40-actions">
              {latest && (
                <button className="secondary" onClick={() => onReview(selected, latest)}>
                  Review latest
                </button>
              )}
              <button onClick={() => onStart(selected)}>
                {latest ? 'Retake' : 'Start'} test {label(selected.number)} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </>
      )}
    </Panel>
  );
}

export function SectionalReview({
  questions,
  records,
  history,
  result,
}: {
  questions: ExamQuestion[];
  records: Attempt[];
  history: CETResult[];
  result: CETResult;
}) {
  const size = questions.length;
  const paper = allSectionals.find((p) => p.mode === result.mode);
  if (!paper) return null;
  const attempts = history.filter((x) => x.mode === result.mode).sort((a, b) => a.at.localeCompare(b.at));
  const lookup = new Map(questions.map((q) => [q.id, q]));
  const resultRows = records
    .map((a) => ({ a, question: lookup.get(a.questionId)! }))
    .filter((x) => x.question);
  const late = resultRows.filter((x) => x.a.seconds > x.question.expected);
  const priority = resultRows.filter(
    (x) => !x.a.correct || x.a.seconds > x.question.expected || x.a.guessed,
  );
  const previous = resultRows.filter((x) => x.question.paper);
  const avg = (result.seconds / size).toFixed(1);
  return (
    <Panel className="lr40-report">
      <h2>
        {paper.phase} ·{' '}
        {marks(result) >= paper.target
          ? 'Target reached'
          : paper.target - marks(result) + ' marks to target'}
      </h2>
      <p>
        {avg}s per question · {late.length} over time · {resultRows.filter((x) => x.a.guessed).length}{' '}
        guesses
        {previous.length > 0 &&
          ' · ' + previous.filter((x) => x.a.correct).length + '/' + previous.length + ' PYQs correct'}
      </p>
      {attempts.length > 1 && (
        <p>
          First attempt {marks(attempts[0])}/{size} · Latest {marks(attempts.at(-1)!)}/{size}
        </p>
      )}
      <small>
        Wrong, skipped and slow answers go to Revision. Use the list below to check guesses and record what
        went wrong.
      </small>
      {priority.length > 0 && (
        <details>
          <summary>Review queue · {priority.length}</summary>
          {priority.map(({ question: q, a }) => (
            <details key={q.id}>
              <summary>
                Q{questions.indexOf(q) + 1} · {q.chapter} ·{' '}
                {a.answer == null ? 'Skipped' : !a.correct ? 'Incorrect' : a.guessed ? 'Guessed' : 'Slow'} ·{' '}
                {a.seconds}s
              </summary>
              {q.passage && <p>{q.passage}</p>}
              <p>{q.prompt}</p>
              <strong>Answer · {q.answer}</strong>
              <p>{q.solution}</p>
            </details>
          ))}
        </details>
      )}
    </Panel>
  );
}
