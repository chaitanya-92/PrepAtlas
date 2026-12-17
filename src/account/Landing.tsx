import '@fontsource/manrope/latin-800.css';
import { useState } from 'react';
import { ArrowDown, ArrowUpRight, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { SplitText, AnimatedContent } from './MotionBits';

function Atlas() {
  // Nested elevation contours on an oblique paper map.
  function ridge(cx: number, cy: number, start: number, count: number) {
    return Array.from({ length: count }, (_, i) => {
      const r = start + i * 9;
      const d =
        Array.from({ length: 125 }, (_, j) => {
          const a = (j * Math.PI) / 62;
          const radius =
            r *
            (1 +
              0.1 * Math.sin(3 * a + r * 0.011) +
              0.06 * Math.cos(5 * a - r * 0.008) +
              0.025 * Math.sin(9 * a));
          return (
            (j ? 'L' : 'M') +
            (cx + Math.cos(a) * radius * 1.2).toFixed(1) +
            ' ' +
            (cy + radius * Math.sin(a)).toFixed(1)
          );
        }).join(' ') + 'Z';
      return (
        <path
          key={i}
          d={d}
          fill="none"
          stroke="#336d61"
          strokeWidth={i % 5 === 0 ? 1.5 : 0.85}
          opacity={i % 5 === 0 ? 0.78 : 0.46}
        />
      );
    });
  }
  return (
    <svg viewBox="0 0 590 445" className="pa-atlas" aria-hidden="true">
      <defs>
        <clipPath id="paper">
          <rect width="362" height="302" rx="9" />
        </clipPath>
        <linearGradient id="face" x2="0.87" y2=".6">
          <stop stopColor="#f7f8e9" />
          <stop offset="1" stopColor="#b7d5c2" />
        </linearGradient>
        <linearGradient id="edge">
          <stop stopColor="#9bb5a6" />
          <stop offset=".48" stopColor="#f6f3e4" />
          <stop offset="1" stopColor="#84a597" />
        </linearGradient>
        <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="4" cy="4" r=".8" fill="#81968a" />
        </pattern>
        <filter id="atlas-shadow" x="-40%" y="-40%" width="190%" height="200%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>
      <path d="M295 52 565 181 275 388 20 248Z" fill="url(#dots)" opacity=".62" />
      <g transform="matrix(.765 .411 -.832 .514 279 43)">
        <rect
          x="77"
          y="93"
          width="360"
          height="302"
          rx="9"
          fill="#394739"
          opacity=".22"
          filter="url(#atlas-shadow)"
        />
        {[70, 36, 0].map((dy, i) => (
          <g key={dy} transform={'translate(' + dy + ' ' + dy + ')'}>
            <rect
              x="5"
              y="5"
              width="362"
              height="302"
              rx="10"
              fill={i === 2 ? 'url(#edge)' : '#91a397'}
              stroke="#597865"
            />
            <rect
              width="362"
              height="302"
              rx="9"
              stroke="#547664"
              strokeWidth="1.5"
              fill={i === 0 ? '#29594d' : i === 1 ? '#fffdf2' : 'url(#face)'}
            />
            {i === 1 && (
              <path d="M10 290 H350 V15 M35 280 H339 V60" fill="none" stroke="#c4c9b7" strokeWidth="2" />
            )}
          </g>
        ))}
        <g clipPath="url(#paper)">
          {ridge(265, 72, 6, 17)}
          {ridge(7, 294, 10, 18)}
          {ridge(-32, 3, 12, 12)}
          {ridge(382, 340, 5, 13)}
          <path
            d="M-12 123 C32 157 95 102 130 149S126 234 212 240 257 313 334 324"
            stroke="#faf8ed"
            strokeWidth="13"
            fill="none"
          />
          <path
            d="M-12 123 C32 157 95 102 130 149S126 234 212 240 257 313 334 324"
            stroke="#729f9e"
            strokeWidth="5"
            fill="none"
          />
          <path
            d="M64 241 C141 293 230 276 205 215 S39 203 80 120 152 68 191 114 302 153 269 70"
            stroke="#f8f6e9"
            strokeWidth="10"
            fill="none"
          />
          <path
            className="pa-route"
            d="M64 241 C141 293 230 276 205 215 S39 203 80 120 152 68 191 114 302 153 269 70"
            stroke="#bd502a"
            strokeWidth="5"
            strokeDasharray="9 8"
            strokeLinecap="round"
            fill="none"
          />
          {[
            [64, 241],
            [205, 215],
            [80, 120],
            [269, 70],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="10" stroke="#fffdf2" strokeWidth="4" fill="#183e33" />
          ))}
        </g>
      </g>
      <g transform="translate(426 190)">
        <ellipse rx="21" ry="9" fill="#fdffed" opacity=".7" />
        <ellipse rx="10" ry="5" fill="#163c30" />
        <path d="M0 0 V-104" stroke="#18382e" strokeWidth="4" strokeLinecap="round" />
        <path d="M2 -103 Q22 -117 43 -105 T86 -107 L73 -84 85 -66 Q60 -57 40 -66 T2 -64Z" fill="#e76338" />
        <path d="M40 -66 Q57 -57 85 -66L73 -84 86 -107Q61 -94 43 -105Z" fill="#bd4727" opacity=".56" />
      </g>
    </svg>
  );
}

const sample = [
  {
    name: 'Reasoning',
    question: 'What comes next in the series 4, 7, 13, 22, 34, …?',
    answers: ['46', '47', '49', '52'],
    correct: 2,
    why: 'The gaps increase by 3 each time. Add 15 to 34 to get 49.',
  },
  {
    name: 'VARC',
    question: 'The report was concise, yet it left no important detail out. What does “concise” mean here?',
    answers: ['Brief and clear', 'Incomplete', 'Highly technical', 'Persuasive'],
    correct: 0,
    why: '“Yet” contrasts the short length with the amount of detail the writer included.',
  },
  {
    name: 'Quant',
    question: 'A price rises by 20% and then falls by 20%. How does it compare with the original?',
    answers: ['Unchanged', '4% lower', '4% higher', '8% lower'],
    correct: 1,
    why: 'Start at 100. The increase takes it to 120. Subtracting 24 leaves 96.',
  },
];

export function Landing({ error }: { error: string }) {
  const [index, select] = useState(0),
    [answer, pick] = useState<number>();
  const q = sample[index];
  function change(i: number) {
    select(i);
    pick(undefined);
  }
  return (
    <main className="pa-landing">
      <header id="overview">
        <div className="pa-width">
          <a className="pa-brand" href="#overview">
            <img src="/prepatlas.svg" alt="" />
            PrepAtlas
          </a>
          <nav>
            <a href="#practice">Practice</a>
            <a href="#progress">Progress</a>
          </nav>
          <a className="pa-login" href="/api/auth/google">
            Sign in <ArrowUpRight size={16} />
          </a>
        </div>
      </header>
      {error && (
        <p className="pa-error" role="alert">
          {error}
        </p>
      )}
      <div className="pa-width pa-hero">
        <div>
          <h1>
            <SplitText text="Know what to" />
            <br />
            <em>
              <SplitText text="practise next." delay={0.17} />
            </em>
          </h1>
          <AnimatedContent delay={0.24}>
            <p>
              Take a timed test, see where you lost marks and turn those questions into your next practice
              session.
            </p>
            <a href="#practice">
              <ArrowDown size={16} /> Try a question
            </a>
          </AnimatedContent>
        </div>
        <AnimatedContent className="pa-art" delay={0.09}>
          <Atlas />
        </AnimatedContent>
      </div>
      <section id="practice" className="pa-band">
        <div className="pa-width pa-two">
          <div>
            <small>01 / Practice</small>
            <h2>
              Work through
              <br />
              one question.
            </h2>
            <p>
              Choose a subject and check the reasoning behind the answer. This sample stays on the page.
            </p>
          </div>
          <AnimatedContent className="pa-sample">
            <div className="pa-tabs">
              {sample.map((x, i) => (
                <button key={x.name} aria-pressed={index === i} onClick={() => change(i)}>
                  {x.name}
                </button>
              ))}
            </div>
            <h3>{q.question}</h3>
            <div className="pa-answers">
              {q.answers.map((x, i) => (
                <button
                  key={x}
                  data-right={answer !== undefined && i === q.correct}
                  aria-pressed={answer === i}
                  onClick={() => pick(i)}
                >
                  <b>{'ABCD'[i]}</b>
                  {x}
                  {answer !== undefined && i === q.correct && <Check size={16} />}
                </button>
              ))}
            </div>
            {answer !== undefined && (
              <div className="pa-feedback" role="status">
                <strong>{answer === q.correct ? 'Correct. ' : 'Take another look. '}</strong>
                {q.why}
                <button onClick={() => change((index + 1) % 3)}>
                  Next sample <ArrowRight size={14} />
                </button>
              </div>
            )}
          </AnimatedContent>
        </div>
      </section>
      <section id="progress" className="pa-width pa-two">
        <div>
          <small>02 / Progress</small>
          <h2>
            See where
            <br />
            to spend time.
          </h2>
          <p>
            Compare attempts, check your pace by topic and return to the questions you missed or guessed.
          </p>
        </div>
        <AnimatedContent className="pa-report">
          <div>
            <RotateCcw size={17} /> Review queue <small>Example</small>
          </div>
          {['Reading comprehension', 'Percentages', 'Number series'].map((x, i) => (
            <div key={x}>
              <span>{x}</span>
              <span>{['2 incorrect', '1 skipped', '3 over time'][i]}</span>
            </div>
          ))}
        </AnimatedContent>
      </section>
      <footer>
        <div className="pa-width">
          © PrepAtlas <a href="#overview">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
