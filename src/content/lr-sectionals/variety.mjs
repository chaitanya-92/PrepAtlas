import {
  range,
  letter,
  shift,
  rank,
  words,
  subjects,
  mod,
  names,
  sum,
  permutations,
  ask,
  num,
  offsets,
} from './core.mjs';

const actions = [
  [
    'Applicants keep missing the final page of an online form because the last button looks like a receipt.',
    'Add a visible step counter and a separate confirmation screen.',
    'Send the same form again without changing the layout.',
  ],
  [
    'Two identical bus route numbers at one stop send passengers to the wrong suburb.',
    'Display the destination prominently and give the two routes distinct suffixes.',
    'Move both route signs to the same taller pole.',
  ],
  [
    'A survey excludes all night workers because it is conducted only at noon.',
    'Offer the same survey during each shift and compare response rates.',
    'Increase the number of noon interviews.',
  ],
  [
    'A scholarship committee discovers the same application was counted twice for several people.',
    'Reconcile unique applicant IDs and rerun the ranking before announcing results.',
    'Keep the ranking but reduce the number of awards.',
  ],
  [
    'A library cannot locate recently returned books because reshelving is recorded a day early.',
    'Record shelving only once the book reaches its assigned shelf.',
    'Give the return desk a larger register.',
  ],
  [
    'Order cancellations spiked after the website began showing stock from the previous day.',
    'Refresh stock at checkout and reserve the item when payment succeeds.',
    'Send more order confirmation emails.',
  ],
  [
    'A training room is regularly double-booked because two departments use separate calendars.',
    'Use a shared booking calendar that rejects overlapping reservations.',
    'Ask each department to print its own weekly calendar.',
  ],
  [
    'Customers confuse two nearly identical prices because one includes delivery and the other excludes it.',
    'Show delivered totals side by side before checkout.',
    'Increase the size of both displayed base prices.',
  ],
];
const assumptions = [
  [
    'A council plans to reduce parking demand by running buses to the office district.',
    'At least some motorists can and will switch to those buses.',
    'Every commuter lives on a bus route.',
  ],
  [
    'A shop expects a longer return window to increase purchases by hesitant buyers.',
    'Return restrictions influence some hesitant buyers.',
    'Every returned product can be sold again.',
  ],
  [
    'A college expects recorded lectures to help students who miss morning classes.',
    'Some students who miss class can access and use the recordings.',
    'All students prefer recordings to live lectures.',
  ],
  [
    'A club expects more entries after allowing online registration.',
    'Some potential entrants are deterred by the existing registration method.',
    'Every existing member will enter again.',
  ],
  [
    'A manager plans to reduce order errors by introducing a second check before dispatch.',
    'Some existing errors can be caught by the proposed check.',
    'The check will eliminate every future error.',
  ],
  [
    'A coach expects weekly timed drills to improve decisions under exam pressure.',
    'At least some skills trained in these drills transfer to the exam.',
    'All trainees will face identical questions.',
  ],
  [
    'A retailer expects translated instructions to cut calls about assembly.',
    'Some callers struggle because of the language of the existing instructions.',
    'Every caller is unable to read any existing instructions.',
  ],
  [
    'A station plans to shorten ticket queues by adding payment kiosks.',
    'At least some people currently queuing will be able to use the kiosks.',
    'Every passenger already pays electronically.',
  ],
];
export function caseStudy(r, i, n) {
  const j = Math.floor((n - 1) / 5);
  if (i === 0) {
    const [s, a, w] = actions[j];
    return ask(
      'Course of action',
      s + ' Which action most directly addresses the stated cause?',
      a,
      [
        w,
        'Postpone all changes until the next annual report.',
        'Continue the current process and ask people to be more careful.',
        'Record the number of complaints without adjusting the process.',
      ],
      `Trace the stated cause to the step that creates the problem. ${a} The other proposals leave that step unchanged.`,
    );
  }
  if (i === 1) {
    const [s, a, w] = assumptions[j];
    return ask(
      'Necessary assumption',
      s + ' Which assumption is essential to this reasoning?',
      a,
      [
        w,
        'The proposal has no ongoing cost.',
        'This approach has never been tried elsewhere.',
        'No other change could produce the same benefit.',
      ],
      `Apply the negation test. Without this link the proposed change loses its stated route to the desired result: ${a} Neither exclusivity nor universal success is required.`,
    );
  }
  const [a, b, c, d] = r.take(names, 4);
  if (i === 2) {
    const event = r.pick(['games', 'debates', 'quizzes', 'matches']),
      win = 3 + r(4),
      draw = 1 + r(2),
      rounds = 5 + r(8),
      won = 1 + r(rounds - 3),
      tied = 1 + r(rounds - won),
      total = won * win + tied * draw;
    return num(
      'Tournament scoring',
      `${a} competed in ${rounds} ${event}. A win earns ${win}, a draw ${draw} and a loss 0. With ${rounds - won - tied} losses and ${total} points, how many wins did ${a} have?`,
      won,
      `There were ${won + tied} non-losses. Giving each ${draw} points accounts for ${(won + tied) * draw}. The remaining ${won * (win - draw)} points are ${win - draw} extra per win, so there were ${won} wins.`,
      range(rounds + 1),
    );
  }
  const [p, q, s, t, h] = range(5).map(() => 2 + r(13)),
    z = Math.min(p + s, q + t, p + h + t, q + h + s);
  return num(
    'Shortest route',
    `The only roads, usable in either direction, are ${a}–${b} (${p} km), ${a}–${c} (${q} km), ${b}–${d} (${s} km), ${c}–${d} (${t} km) and ${b}–${c} (${h} km). What is the shortest distance from ${a} to ${d} in km?`,
    z,
    `Compare the two direct paths via one intermediate stop (${p + s}, ${q + t}) with the two using the connecting road (${p + h + t}, ${q + h + s}). The minimum is ${z} km.`,
    [p + s, q + t, p + h + t, q + h + s, z + 2, z + 1],
    55,
  );
}
export function truthPuzzle(r, i, n, hard) {
  const people = r.take(names, hard ? 5 : 4),
    job = r.pick(['captain', 'speaker', 'treasurer', 'winner', 'finalist', 'leader', 'organiser', 'manager']);
  const idx = range(people.length);
  for (let t = 0; t < 80; t++) {
    const claims = idx.map((x) => {
      const subset = r.take(idx, 1 + r(2)),
        yes = r(2);
      return {
        subset,
        yes,
        txt:
          people[x] +
          ': ' +
          (yes ? 'It is ' : 'It is neither '.replace('neither ', subset.length === 2 ? 'neither ' : 'not ')) +
          subset.map((k) => people[k]).join(yes ? ' or ' : ' nor ') +
          '.',
      };
    });
    const counts = idx.map((x) => claims.filter((c) => c.subset.includes(x) === !!c.yes).length);
    const choices = idx.filter(
      (x) => counts[x] > 0 && counts[x] < idx.length && counts.filter((y) => y === counts[x]).length === 1,
    );
    if (!choices.length) continue;
    const winner = r.pick(choices),
      truth = counts[winner];
    return {
      ...ask(
        'Truth count',
        `Exactly one of ${people.join(', ')} is the ${job}. Exactly ${truth} of these statements ${truth === 1 ? 'is' : 'are'} true. Who is the ${job}?\n${claims.map((c) => c.txt).join('\n')}`,
        people[winner],
        [...people, 'Cannot be determined'],
        `Test each candidate as the ${job}. The resulting truth counts are ${people.map((v, i) => v + ' ' + counts[i]).join(', ')}. Only ${people[winner]} gives ${truth}.`,
        50,
      ),
      structure: claims.map((c) => c.yes + ':' + c.subset.join(',')).join(';'),
    };
  }
  throw Error('No unique truth puzzle');
}
const alternatives = [
  'I alone is sufficient',
  'II alone is sufficient',
  'Either alone is sufficient',
  'Only both together are sufficient',
  'Even both together are insufficient',
];
export function boundedData(r, i, n, hard) {
  const low = 10 + r(63),
    high = low + (hard ? 30 : 17),
    xs = range(high - low + 1, low);
  const target = r.pick(xs),
    v = r.pick([2, 3, 4, 5, 6, 7, 8, 9]),
    w = r.pick([5, 6, 7, 8, 9, 10, 11, 12]);
  const clues = [
    [`Dividing by ${v} leaves remainder ${target % v}`, (x) => x % v === target % v],
    [`Its units digit is ${target % 10}`, (x) => x % 10 === target % 10],
    [`It is ${target % 2 ? 'odd' : 'even'}`, (x) => x % 2 === target % 2],
    [`It lies between ${target - 3} and ${target + 4}, inclusive`, (x) => x >= target - 3 && x <= target + 4],
    [
      `Its digit sum is ${sum([...String(target)].map(Number))}`,
      (x) => sum([...String(x)].map(Number)) === sum([...String(target)].map(Number)),
    ],
    [`Dividing by ${w} leaves remainder ${target % w}`, (x) => x % w === target % w],
  ];
  const [c, d] = r.take(clues, 2),
    I = xs.filter(c[1]),
    II = xs.filter(d[1]),
    both = I.filter(d[1]);
  if (c[0] === d[0] || I.join() === II.join()) return boundedData(r, i, n, hard);
  const k = I.length === 1 ? (II.length === 1 ? 2 : 0) : II.length === 1 ? 1 : both.length === 1 ? 3 : 4;
  const show = (a) =>
    a.length <= 5 ? a.join(', ') : a.slice(0, 4).join(', ') + ' and ' + (a.length - 4) + ' more';
  return ask(
    'Sufficiency · integers',
    `Can you determine the integer between ${low} and ${high}, inclusive?\nI. ${c[0]}.\nII. ${d[0]}.\nDecide which information is sufficient.`,
    alternatives[k],
    alternatives,
    `I allows ${show(I)}. II allows ${show(II)}. The intersection contains ${show(both)}. A unique value is required.`,
    48,
  );
}
