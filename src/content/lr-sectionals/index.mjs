import { random, range, key, parameters, norm } from './core.mjs';
import { buildSet } from './sets.mjs';
import { series, coding, alphabet, analogy, odd, numberTest } from './patterns.mjs';
import { direction, ranking, family, time } from './relations.mjs';
import { venn, logic, machine, operators, sufficiency } from './logic.mjs';
import { caseStudy, truthPuzzle, boundedData } from './variety.mjs';
import { verbal } from './verbal.mjs';
import reviewed from './reviewed.json' with { type: 'json' };

// The weights are a starting point. Rotate slots to avoid predictable papers.
const blueprint = [
  [series, 5, 'Series'],
  [family, 5, 'Blood Relations'],
  [coding, 4, 'Coding-Decoding'],
  [direction, 4, 'Direction Sense'],
  [analogy, 3, 'Analogy'],
  [odd, 3, 'Classification'],
  [alphabet, 3, 'Alphabet Test'],
  [time, 2, 'Clocks and Calendars'],
  [ranking, 2, 'Ranking and Ordering'],
  [venn, 2, 'Venn Diagrams'],
  [numberTest, 3, 'Number Test', 'Missing Character'],
  [logic, 2, 'Syllogism', 'Inequalities'],
  [machine, 1, 'Machine Input-Output'],
  [sufficiency, 2, 'Data Sufficiency'],
  [
    verbal,
    5,
    'Critical Reasoning',
    'Statement and Conclusion',
    'Logical Sequence of Words',
    'Selection and Distribution',
    'Binary Logic',
  ],
  [operators, 2, 'Mathematical Operations'],
];
const skillName = (fn, chapters, i) =>
  fn === numberTest && i === 2 ? 'Number Test' : chapters[i] || chapters[0];
const plans = range(40, 1).map(parameters);
export function distribute() {
  const randomizer = random(23596);
  const buckets = plans.filter((p) => p.cet).map(() => []);
  const byChapter = new Map();
  for (const row of reviewed) {
    const [, chapter] = row;
    if (!byChapter.has(chapter)) byChapter.set(chapter, []);
    byChapter.get(chapter).push(row);
  }
  let cursor = 0;
  for (const [, rows] of [...byChapter].sort((a, b) => b[1].length - a[1].length)) {
    // Deal like series rules to different papers, even when the question
    // numbers and source years differ. Other chapters have <20 items each.
    const deck = randomizer.shuffle(rows);
    if (rows[0][1] === 'Series') deck.sort((a, b) => (a[7] < b[7] ? -1 : a[7] > b[7] ? 1 : 0));
    for (const q of deck) buckets[cursor++ % buckets.length].push(q);
  }
  return new Map(plans.filter((p) => p.cet).map((p, i) => [p.number, buckets[i]]));
}
export function archived([sourceId, chapter, page, prompt, options, k, solution, rule]) {
  const [, year, slot, no] = sourceId.match(/^pdf-(\d+)-s(\d+)-(\d+)-/);
  return {
    sourceId,
    chapter,
    prompt,
    options,
    answer: options[k],
    solution,
    skill: 'Past paper · ' + (rule || chapter),
    expected: 44,
    paper: {
      year: +year,
      slot: +slot,
      number: +no,
      page,
      provenance: year === '2023' ? 'Memory-based paper' : 'Provider-supplied paper',
    },
  };
}
const previous = distribute();
let cache;
export function sectionalPapers() {
  if (cache) return cache;
  const seen = new Set(),
    structures = new Set(),
    prompts = new Set();
  const papers = plans.map((plan) => {
    const { number: n, cet } = plan,
      hard = !cet;
    const r = random(337789 + n * 146611),
      blocks = [];
    const pyqs = (previous.get(n) || []).map(archived);
    const setSizes = [
      [3, 4, 4],
      [3, 4, 5],
      [4, 5, 4],
      [3, 5, 5],
      [3, 3, 4],
      [4, 4, 4],
      [3, 5, 4],
      [3, 4, 5],
    ][(n - 1) % 8];
    for (let i = 0; i < 3; i++) {
      let set;
      do {
        set = buildSet(plan, i, r);
      } while (structures.has(set.signature));
      structures.add(set.signature);
      blocks.push(r.take(set.items, setSizes[i]));
    }
    const slots = blueprint.flatMap(([fn, count, ...chapters]) =>
      range(count).map((i) => ({ fn, i, chapter: skillName(fn, chapters, i) })),
    );
    for (const q of pyqs) {
      const matches = slots.filter((s) => s.chapter === q.chapter);
      if (!matches.length) throw Error('Missing slot ' + q.chapter);
      const preferred =
        q.chapter === 'Series'
          ? [
              q.skill.endsWith('Letter progression')
                ? 1
                : q.skill.endsWith('Alphanumeric progression')
                  ? 2
                  : q.skill.endsWith('Growing blocks')
                    ? 3
                    : 0,
              4,
              0,
              2,
            ]
          : [];
      const replace = preferred.map((i) => matches.find((s) => s.i === i)).find(Boolean) || r.pick(matches);
      slots.splice(slots.indexOf(replace), 1);
      blocks.push([q]);
    }
    const available = 60 - blocks.flat().length;
    if (slots.length < available) slots.push({ fn: series, chapter: 'Series', i: 5 });
    if (slots.length < available) slots.push({ fn: caseStudy, chapter: 'Routes and Networks', i: 3 });
    const change = (fn, i, next, j, chapter) => {
      const item = slots.find((x) => x.fn === fn && x.i === i);
      if (item) Object.assign(item, { fn: next, i: j, chapter });
    };
    change(verbal, 4, truthPuzzle, 4, 'Binary Logic');
    if (n % 5 === 1) change(verbal, 3, caseStudy, 0, 'Course of Action');
    if (n % 5 === 2) change(verbal, 1, caseStudy, 1, 'Statement and Assumption');
    if (n % 5 === 3) change(verbal, 3, caseStudy, 2, 'Games and Tournaments');
    if (n % 5 === 4 && !slots.some((s) => s.chapter === 'Routes and Networks'))
      change(verbal, 3, caseStudy, 3, 'Routes and Networks');
    if (n % 3 === 0) change(verbal, 0, verbal, 0, 'Cause and Effect');
    if (n % 3 === 2) change(verbal, 0, verbal, 0, 'Statement and Arguments');
    if (hard || n % 2) change(sufficiency, n % 2, boundedData, 0, 'Data Sufficiency');
    // Rotate small and large topic budgets. Never suppress the argument case.
    const spare = r.take(
      slots.filter((s) => s.i > 0 && s.i < 4 && s.fn !== verbal),
      Math.max(0, slots.length - available) + (n % 3),
    );
    const retained = slots.filter((x) => !spare.includes(x));
    const extras = r.take(spare, available - retained.length);
    for (const { fn, chapter, i } of [...retained, ...extras]) {
      let q,
        tries = 0;
      do {
        if (tries++ > 400) throw Error('Insufficient distinct patterns at ' + n + ' ' + chapter + ' ' + i);
        q = fn(r, i, n, hard);
      } while (prompts.has(norm(q.prompt)) || (q.structure && structures.has(q.structure)));
      prompts.add(norm(q.prompt));
      if (q.structure) structures.add(q.structure);
      blocks.push([{ ...q, chapter }]);
    }
    let order = r.shuffle(blocks);
    const questions = order.flat().map((q, t) => {
      if (seen.has(key(q))) throw Error('Repeated item: ' + q.prompt);
      seen.add(key(q));
      const options = q.paper ? q.options : r.shuffle(q.options);
      const id = 'lr40-v1-' + String(n).padStart(2, '0') + '-' + String(t + 1).padStart(2, '0');
      return {
        ...q,
        id,
        options,
        subject: 'Logical Reasoning',
        type: q.skill,
        source: q.paper ? 'reviewed-paper' : 'cet-original',
        difficulty: q.paper ? 'Past paper' : hard ? 'Hard' : 'CET',
        expected: q.expected,
      };
    });
    if (questions.length !== 60) throw Error('Invalid paper size ' + questions.length);
    return { ...plan, questions, pyqs: pyqs.length };
  });
  cache = papers;
  return cache;
}
