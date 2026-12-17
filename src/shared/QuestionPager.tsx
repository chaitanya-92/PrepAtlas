import { useState } from 'react';
import './question-pager.css';
type Props = {
  index: number;
  total: number;
  move: (n: number) => void;
  busy?: boolean;
  compact?: boolean;
  answered?: (n: number) => boolean;
};
export function QuestionPager({ index, total, move, busy, compact, answered }: Props) {
  const [draft, setDraft] = useState('');
  const start = Math.max(0, Math.min(total - 5, index - 2));
  const jump = (n: number) => {
    if (!busy && Number.isInteger(n) && n >= 0 && n < total) {
      setDraft('');
      if (n !== index) move(n);
    }
  };
  return (
    <nav className="pa-pager" aria-label="Question navigation">
      <button
        type="button"
        className="secondary"
        disabled={busy || index === 0}
        onClick={() => jump(index - 1)}
      >
        Previous
      </button>
      {!compact && (
        <div className="pa-pages">
          {Array.from({ length: Math.min(total, 5) }, (_, i) => start + i).map((i) => (
            <button
              key={i}
              type="button"
              className="secondary"
              disabled={busy}
              aria-current={i === index ? 'page' : undefined}
              data-answered={!!answered?.(i)}
              aria-label={'Go to question ' + (i + 1) + (answered?.(i) ? ', answered' : '')}
              onClick={() => jump(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
      )}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          jump(Number(draft) - 1);
        }}
      >
        <label>
          <span>Go to question</span>
          <input
            aria-label="Go to question"
            type="number"
            inputMode="numeric"
            min={1}
            max={total}
            required
            disabled={busy}
            placeholder={String(index + 1)}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setDraft('');
            }}
          />
        </label>
        <span>/ {total}</span>
        <button className="secondary" type="submit" disabled={busy || !draft}>
          Go
        </button>
      </form>
      <button type="button" disabled={busy || index >= total - 1} onClick={() => jump(index + 1)}>
        Next
      </button>
    </nav>
  );
}
