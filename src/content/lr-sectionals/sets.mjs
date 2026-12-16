import { range, permutations, ask, num, mod, names, subjects } from './core.mjs';
const layouts = [
  [
    'Six parcels are delivered, one at each successive stop.',
    'station jetty mill office hospital museum court bank terminal market fort zoo',
    'Stop',
  ],
  [
    'The workshops below run on consecutive days in an unknown order.',
    'economics poetry theatre design statistics ceramics robotics music maths science filmmaking',
    'Day',
  ],
  [
    'Books occupy consecutive shelves, numbered from bottom to top.',
    'Atlas Physics Genetics History Drama Ecology Finance Maps Politics Algebra Astronomy',
    'Shelf',
  ],
  [
    'Batches reach a checkpoint one by one, with no ties.',
    'Iris Rose Cedar Pine Ash Lime Fern Palm Oak Lotus Tulip Maple',
    'Arrival',
  ],
  [
    'Each project is presented in a separate time slot, earliest first.',
    'Mars Venus Jupiter Earth Saturn Mercury Neptune Pluto Orion Gemini Leo Virgo',
    'Slot',
  ],
  [
    'Food stalls line a lane, numbered from west to east.',
    'dosa pasta curry pizza sweets snacks tea juice bread fruit rolls rice',
    'Stall',
  ],
  [
    'Teams compete in consecutive rounds, each appearing exactly once.',
    'Lions Bears Foxes Owls Tigers Cranes Eagles Hawks Wolves Bulls Sharks Knights',
    'Round',
  ],
  [
    'Different trains leave a terminal in successive time slots.',
    'Pune Delhi Goa Raipur Surat Kochi Indore Nashik Patna Nagpur Chennai Jaipur',
    'Departure',
  ],
];
const attributes = [
  ['city', 'Pune Goa Indore Mumbai Kochi Delhi Nashik Jaipur Surat Lucknow'.split(' ')],
  ['extracurricular activity', subjects],
  ['colour', 'red blue amber black green violet white pink grey teal'.split(' ')],
  ['instrument', 'violin guitar piano flute tabla cello sitar drums harp horn'.split(' ')],
  ['subject', 'Hindi physics economics logic history biology maths Sanskrit English law'.split(' ')],
  ['fruit', 'mango apple kiwi peach pear lemon banana orange melon plum'.split(' ')],
  ['vehicle', 'bus taxi car tram train jeep bike scooter van cycle'.split(' ')],
];
const perm = new Map();
function orders(n) {
  if (!perm.has(n)) perm.set(n, permutations(range(n)));
  return perm.get(n);
}
// A state maps each named item to a position. Keep every state consistent
// with each published clue. A puzzle is released only with one witness.
export function buildSet(paper, kind, r) {
  const { number: n, cet } = paper;
  const linked = kind === 1,
    circle = kind === 0 && n % 3 === 0;
  const size = linked ? 5 : circle ? 6 : !cet ? 7 : 6;
  const slots = range(size, 1);
  let roster = r.take(names, size),
    next,
    lead,
    label = 'Position';
  const seat = kind === 0;
  if (seat)
    lead = circle
      ? 'Six people sit around a circular table facing the centre. Number the seats clockwise from 1. Right is anticlockwise.'
      : 'The following people sit in a single row facing north. Seats are numbered from left to right.';
  else if (linked) {
    const [attr, pool] = attributes[n % attributes.length];
    next = r.take(pool, size);
    lead = `Five candidates attend interviews, one per slot from 1 to 5 in chronological order. Each has a different ${attr}.`;
    label = 'Slot';
  } else {
    const [intro, domains, key] = layouts[n % layouts.length];
    lead = intro.replace('Six', size === 7 ? 'Seven' : 'Six');
    label = key;
    roster = r.take(domains.split(' '), size);
  }
  const pool = next ? [...roster, ...next] : roster,
    ids = range(pool.length);
  const actual = linked ? [...r.shuffle(slots), ...r.shuffle(slots)] : r.shuffle(slots);
  const all = orders(size).map((p) => p.map((x) => x + 1));
  let states = linked ? all.flatMap((x) => all.map((y) => x.concat(y))) : all;
  const clues = [],
    types = [],
    shown = new Set(),
    solved = [],
    initial = states.length;
  function add(type, txt, ok) {
    if (!ok(actual)) throw Error('Invalid positional rule');
    const rest = states.filter(ok);
    if (rest.length === states.length) return false;
    states = rest;
    clues.push(txt);
    types.push(type);
    if (states.length <= 100 || clues.length % 2 === 0) {
      const forced = ids.filter((i) => !shown.has(i) && states.every((s) => s[i] === actual[i]));
      forced.forEach((i) => shown.add(i));
      if (forced.length)
        solved.push(
          `After clue ${clues.length}, the fixed placements include ${forced.map((i) => pool[i] + ' at ' + actual[i]).join(', ')}.`,
        );
    }
    return true;
  }
  const direct = new Set();
  if (circle) {
    const i = actual.indexOf(1);
    add('anchor', pool[i] + ' is in seat 1.', (p) => p[i] === 1);
    direct.add(i);
  }
  // Avoid identical structures with a simple relabelling. Signed offsets,
  // excluded positions, distances, sums, blocks and precedence are mixed.
  for (let step = 0; step < 130 && states.length > 1; step++) {
    const [i, j, k] = r.take(ids, 3),
      [a, b, c] = [pool[i], pool[j], pool[k]],
      x = actual[i],
      y = actual[j],
      z = actual[k],
      d = x - y,
      h = Math.abs(d);
    const op = r(cet ? 11 : 13);
    if (!d) {
      if (!direct.has(i) && !direct.has(j) && r(2)) {
        if (add('same', `${a} and ${b} refer to the same slot.`, (p) => p[i] === p[j])) {
          direct.add(i);
          direct.add(j);
        }
      }
      continue;
    }
    if (circle && op < 7) {
      const gap = mod(d, size),
        right = r(2),
        jump = right ? size - gap : gap;
      if (gap === size / 2)
        add('opposite', `${a} sits opposite ${b}.`, (p) => Math.abs(p[i] - p[j]) === size / 2);
      else if (op === 1 || op === 3)
        add(
          'arc',
          `The shorter arc from ${a} to ${b} has ${Math.min(gap, size - gap) - 1} people strictly between them.`,
          (p) => [gap, size - gap].includes(mod(p[i] - p[j], size)),
        );
      else
        add(
          'turn' + jump,
          `${a} sits ${jump} seat(s) to the ${right ? 'right' : 'left'} of ${b}.`,
          (p) => mod(p[i] - p[j], size) === gap,
        );
    } else if (op < 2)
      add(
        'before',
        `${d < 0 ? a : b} has a lower position number than ${d < 0 ? b : a}.`,
        (p) => Math.sign(p[i] - p[j]) === Math.sign(d),
      );
    else if (op < 4)
      add(
        'gap' + h,
        `The position numbers of ${a} and ${b} differ by ${h}.`,
        (p) => Math.abs(p[i] - p[j]) === h,
      );
    else if (op < 6)
      add(
        'offset' + d,
        `${a} is exactly ${h} position(s) ${d > 0 ? 'after' : 'before'} ${b}.`,
        (p) => p[i] - p[j] === d,
      );
    else if (op === 6 && x > 1 && x < size)
      add('middle', `${a} is at neither end of the numbered list.`, (p) => p[i] > 1 && p[i] < size);
    else if (op === 7)
      add(
        'parity' + (x % 2),
        `${a} has an ${x % 2 ? 'odd' : 'even'} position number.`,
        (p) => p[i] % 2 === x % 2,
      );
    else if (op === 8 && x !== z && y !== z && Math.sign(x - y) !== Math.sign(x - z))
      add(
        'between',
        `${a} lies strictly between ${b} and ${c} in numerical order.`,
        (p) => (p[i] - p[j]) * (p[i] - p[k]) < 0,
      );
    else if (op === 9 && h > 1)
      add(
        'far',
        `The position numbers of ${a} and ${b} differ by more than one.`,
        (p) => Math.abs(p[i] - p[j]) > 1,
      );
    else if (op === 10 && direct.size < 2 && !direct.has(i)) {
      if (add('pin' + x, `${a} is in position ${x}.`, (p) => p[i] === x)) direct.add(i);
    } else if (op >= 11 && x !== z && y !== z && Math.abs(x - y) !== Math.abs(x - z)) {
      const l = Math.abs(x - y) < Math.abs(x - z);
      add(
        'near',
        `By position number, ${a} is closer to ${l ? b : c} than to ${l ? c : b}.`,
        (p) => Math.abs(p[i] - p[l ? j : k]) < Math.abs(p[i] - p[l ? k : j]),
      );
    } else if (!circle)
      add(
        'sum' + (x + y),
        `The position numbers of ${a} and ${b} add up to ${x + y}.`,
        (p) => p[i] + p[j] === x + y,
      );
  }
  if (states.length !== 1 || states[0].join() !== actual.join() || clues.length < 4)
    return buildSet(paper, kind, r);
  const table = slots.map(
    (s) =>
      s + ' · ' + roster[actual.indexOf(s)] + (linked ? ' / ' + next[actual.indexOf(s, size) - size] : ''),
  );
  const passage = [
    lead,
    `${label} numbers run from 1 to ${size}. Each list uses every position exactly once.`,
    roster.join(', '),
    ...(linked ? [next.join(', ')] : []),
    ...clues.map((c, i) => i + 1 + '. ' + c),
  ].join('\n');
  const solution = `Place each item once per list. Apply the clues in order and cross out conflicting positions. ${solved.join(' ')}\nOnly one arrangement satisfies all ${clues.length} clues.\n${table.join('   |   ')}`;
  const [i, j, k, l, m] = r.shuffle(
    range(size)
      .filter((x) => !direct.has(x))
      .concat([...direct].filter((x) => x < size)),
  );
  const qs = [],
    who = (s) => roster[actual.indexOf(s)],
    pick = (name, stem, ans, os, why) => qs.push(ask(name, stem, ans, os, solution + '\n' + why, 55));
  const x = actual[i],
    y = actual[j],
    z = actual[k];

  const other = actual[l],
    p = actual[m],
    q = actual[j];
  const matches = slots.map((s) => who(s));
  if (linked) {
    const attr = (s) => next[actual.indexOf(s, size) - size],
      code = attr(z);
    pick(
      'Attribute match',
      `Which entry is matched to ${roster[j]}?`,
      attr(y),
      r.shuffle(next),
      `Both entries belong to slot ${y}.`,
    );
    pick(
      'Inverse match',
      `Who is interviewed ${Math.abs(x - z)} slot(s) ${x > z ? 'after' : 'before'} the candidate linked to ${code}?`,
      roster[i],
      roster,
      `${code} is at ${z}. The required slot is ${x}.`,
    );
    const correct = roster[k] + ' – ' + code,
      wrong = r
        .take(
          range(size).filter((e) => e !== k),
          4,
        )
        .map((e) => roster[e] + ' – ' + attr(actual[(e + 1) % size]));
    pick(
      'Consistent pair',
      `For ${roster.join(', ')}, which pairing is correct?`,
      correct,
      wrong,
      `Both entries occupy slot ${z}.`,
    );
    const reverse = !!(n % 2),
      middle = reverse ? size + 1 - other : other;
    pick(
      'Slot reassignment',
      `If the candidates ${reverse ? 'reverse their interview order' : 'keep their slots'} and the second-list entries ${reverse ? 'stay in their old slots' : 'move one slot later, with the last moving to the first'}, which entry is now assigned to ${roster[l]}?`,
      attr(reverse ? middle : mod(other - 2, size) + 1),
      next,
      `In slot ${middle} the new entry comes from original slot ${reverse ? middle : mod(other - 2, size) + 1}.`,
    );
    pick(
      'Attribute position',
      `In which slot is the candidate linked to ${attr(p)} interviewed?`,
      p,
      slots,
      `Match ${attr(p)} with ${roster[m]} at slot ${p}.`,
    );
  } else if (seat) {
    const u = mod(x - 1 + (n % 2 ? 1 : -1), size) + 1;
    const flip = !!(n % 2);
    const end = circle ? (flip ? 'clockwise' : 'anticlockwise') : flip ? 'to the right' : 'to the left';
    pick(
      'Neighbour',
      `Who is one seat ${end} of ${roster[i]}${circle ? '' : ' (wrap from either end to the other)'}?`,
      who(u),
      r.shuffle(roster),
      `Move one place from ${x} to ${u}.`,
    );
    const gap = Math.abs(y - z) - 1;
    qs.push(
      num(
        'Separation',
        `How many places lie strictly between ${roster[j]} and ${roster[k]} in ascending seat number order?`,
        gap,
        solution + `\nPositions ${y} and ${z} have ${gap} places between them.`,
        range(size - 1),
        45,
      ),
    );
    const mirror = circle ? mod(other - 1 + size / 2, size) + 1 : size + 1 - other;
    pick(
      'Reflection',
      circle
        ? `Who sits opposite ${roster[l]}?`
        : `If the seating order is reversed, who moves to the original seat of ${roster[l]}?`,
      who(mirror),
      r.shuffle(roster),
      `The matching position for ${other} is ${mirror}.`,
    );
    const jump = 1 + r(size - 1),
      v = mod(z - 1 + jump, size) + 1;
    pick(
      'Rotation',
      `Move every person forward by ${jump} seats, wrapping from ${size} to 1. Who now occupies seat ${v}?`,
      roster[k],
      r.shuffle(roster),
      `Count back ${jump} from ${v}, wrapping if needed. This gives ${z}.`,
    );
  } else {
    const triple = [i, j, k].sort((a, b) => actual[a] - actual[b]).map((a) => roster[a]);
    pick(
      'Subsequence',
      `Which three entries occur in the given relative order from lowest to highest ${label.toLowerCase()} number?`,
      triple.join(' → '),
      r.shuffle(permutations(triple).map((t) => t.join(' → '))),
      `Keep only ${triple.join(', ')} and read in ascending order.`,
    );
    const left = Math.min(x, y),
      right = Math.max(x, y),
      sub = matches.slice();
    sub.splice(left - 1, right - left + 1, ...sub.slice(left - 1, right).reverse());
    const t = left + r(right - left + 1);
    pick(
      'Block reversal',
      `Reverse only the part of the list from ${roster[i]} through ${roster[j]}, including both endpoints. What now occupies position ${t}?`,
      sub[t - 1],
      r.shuffle(roster),
      `Reverse positions ${left} to ${right}. The new order is ${sub.join(', ')}.`,
    );
    const ascending = !!(n % 2),
      keep = matches.filter((_, h) => (h + 1) % 2 === Number(ascending)),
      f = 1 + r(keep.length);
    pick(
      'Filtered order',
      `Remove all entries in ${ascending ? 'even' : 'odd'} positions from this ${label.toLowerCase()} list. Which entry is now number ${f} from the start?`,
      keep[f - 1],
      r.shuffle(roster),
      `The retained order is ${keep.join(', ')}. Select entry ${f}.`,
    );
    const loop = matches.filter((b) => b !== roster[k]);
    loop.splice(loop.indexOf(roster[l]) + 1, 0, roster[k]);
    pick(
      'Reinsertion',
      `Remove ${roster[k]} and reinsert it immediately after ${roster[l]} without disturbing the other entries. What is the new position number of ${roster[k]}?`,
      loop.indexOf(roster[k]) + 1,
      slots,
      `The updated order is ${loop.join(', ')}.`,
    );
    qs.push(
      num(
        'Sum of positions',
        `What is the sum of the original position numbers of ${roster[m]} and ${roster[k]}?`,
        p + z,
        solution + `\nSum ${p} + ${z} = ${p + z}.`,
        [p + z - 2, p + z + 2],
        40,
      ),
    );
  }
  if (seat) {
    const correct = roster[m] + ' – ' + roster[j],
      pairs = r
        .shuffle(range(size))
        .map((t) => roster[t] + ' – ' + roster[(t + 1) % size])
        .filter((t) => t !== correct);
    pick(
      'Transposition',
      `If the occupants at positions ${p} and ${q} exchange places, who occupies positions ${q} and ${p}, respectively?`,
      correct,
      pairs,
      `Originally ${roster[m]} is at ${p} and ${roster[j]} is at ${q}. Reverse the pair for those positions.`,
    );
  }
  return {
    signature: types.join('|'),
    initial,
    remaining: states.length,
    items: qs.map((item) => ({ ...item, chapter: seat ? 'Seating Arrangements' : 'Puzzles', passage })),
  };
}
