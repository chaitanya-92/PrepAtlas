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

// Valid family paths. Each node is a different person. A sibling move
// followed by a parent move identifies the same parent for both siblings.
const kin = [
  ['up up', 'grandfather', 'grandmother'],
  ['down down', 'grandson', 'granddaughter'],
  ['up side', 'uncle', 'aunt'],
  ['side down', 'nephew', 'niece'],
  ['up side down', 'cousin', 'cousin'],
  ['up side mate', 'uncle', 'aunt'],
  ['mate up', 'father-in-law', 'mother-in-law'],
  ['down mate', 'son-in-law', 'daughter-in-law'],
  ['side mate', 'brother-in-law', 'sister-in-law'],
  ['mate side', 'brother-in-law', 'sister-in-law'],
  ['up down', 'brother', 'sister'],
  ['side up', 'father', 'mother'],
  ['down side', 'son', 'daughter'],
  ['up up down', 'uncle', 'aunt'],
  ['up down down', 'nephew', 'niece'],
  ['side up side', 'uncle', 'aunt'],
  ['side down side', 'nephew', 'niece'],
  ['up side down side', 'cousin', 'cousin'],
  ['side up side down', 'cousin', 'cousin'],
  ['up up down down', 'cousin', 'cousin'],
  ['up up side down', 'parent’s cousin', 'parent’s cousin'],
  ['up side side down', 'cousin', 'cousin'],
  ['up down side down', 'nephew', 'niece'],
  ['mate side up', 'father-in-law', 'mother-in-law'],
  ['down side mate', 'son-in-law', 'daughter-in-law'],
  ['mate up down', 'brother-in-law', 'sister-in-law'],
  ['mate side side', 'brother-in-law', 'sister-in-law'],
  ['side up down mate', 'brother-in-law', 'sister-in-law'],
  ['side side up up', 'grandfather', 'grandmother'],
  ['down down side', 'grandson', 'granddaughter'],
  ['side up up', 'grandfather', 'grandmother'],
  ['side up up down', 'uncle', 'aunt'],
  ['side up down down', 'nephew', 'niece'],
  ['side up side mate', 'uncle', 'aunt'],
  ['side up up down down', 'cousin', 'cousin'],
  ['down side down', 'grandson', 'granddaughter'],
  ['up up down side', 'uncle', 'aunt'],
];
const rel = {
  up: ['father', 'mother'],
  side: ['brother', 'sister'],
  down: ['son', 'daughter'],
  mate: ['husband', 'wife'],
};
const byGender = [
  'father mother',
  'son daughter',
  'uncle aunt',
  'brother sister',
  'grandfather grandmother',
  'grandson granddaughter',
  'nephew niece',
  'father-in-law mother-in-law',
  'brother-in-law sister-in-law',
  'son-in-law daughter-in-law',
  'cousin cousin',
].map((s) => s.split(' '));
export function family(r, i, n, hard) {
  if (i === 4) {
    const group = r.take(range(26).map(letter), hard ? 8 : 6);
    const up = range(group.length - 1).map(() => r.pick([-1, 0, 1]));
    const levels = [0];
    const lines = up.map((d, j) => {
      levels.push(levels[j] + d);
      const reverse = r(2),
        x = group[j + reverse],
        y = group[j + 1 - reverse];
      const role = ['child', 'sibling', 'parent'][1 + (reverse ? -d : d)];
      return y + ' is the ' + role + ' of ' + x + '.';
    });
    const k = r(group.length),
      same = levels.filter((x) => x === levels[k]).length - 1;
    const span = Math.max(...levels) - Math.min(...levels) + 1;
    if (span < 3 || span > 5) return family(r, i, n, hard);
    const stem = r.shuffle(lines).join(' ') + ' All named people are distinct. ';
    const query =
      n % 2
        ? 'How many generations are represented?'
        : 'How many other named people belong to the same generation as ' + group[k] + '?';
    const reason =
      'Start at zero. Move up one for a parent and down one for a child. Siblings stay at the same level. ' +
      group.map((x, j) => x + ' = ' + levels[j]).join(', ') +
      '. ';
    return {
      ...num(
        'Generation levels',
        stem + query,
        n % 2 ? span : same,
        reason +
          (n % 2
            ? 'There are ' + span + ' distinct levels.'
            : 'Exclude ' + group[k] + ' to get ' + same + ' others.'),
        [],
        45,
      ),
      structure: 'levels/' + up.join('/'),
    };
  }
  const [path, ...answers] = r.pick(kin.filter(([s]) => s.split(' ').length >= (hard ? 3 : 2)));
  const moves = path.split(' '),
    people = r.take(range(24).map(letter), moves.length + 1),
    sex = [r(2)],
    roles = [];
  for (const move of moves) {
    sex.push(move === 'mate' ? 1 - sex.at(-1) : r(2));
    roles.push(rel[move][sex.at(-1)]);
  }
  const a = answers[sex.at(-1)],
    from = people[0],
    to = people.at(-1);
  const chain = roles.map((role, j) => `${people[j + 1]} is the ${role} of ${people[j]}`);
  let body = r.shuffle(chain).join('. ') + '.';
  if (i === 1) {
    const codes = r.take(['%', '@', '×', '+', '#', '÷', '&', '$'], 8),
      unique = [...new Set(roles)];
    const legend = r
      .shuffle(unique)
      .map((x) => `P ${codes[unique.indexOf(x)]} Q means P is Q’s ${x}`)
      .join('. ');
    body =
      legend +
      '.\nRead the chain: ' +
      [...roles.map((x, j) => people[j + 1] + ' ' + codes[unique.indexOf(x)]).reverse(), from].join(' ') +
      '.';
  } else if (i === 2) body = `${from} points to ${to} and says, “That person is my ${roles.join('’s ')}.”`;
  else if (i === 3) body = chain.slice().reverse().join('. ') + '.';
  const q = ask(
    ['Family tree', 'Coded kinship', 'Photograph', 'Reverse kinship chain', 'Symbolic family'][i],
    `${body}\nAll people in the chain are distinct. Assume full siblings and a conventional family tree. How is ${to} related to ${from}?`,
    a,
    r.shuffle(byGender.map((g) => g[sex.at(-1)])),
    `Trace from ${from}: ${chain.join('. ')}. The path is ${roles.join(' → ')}. Thus ${to} is ${from}’s ${a}.`,
    hard ? 45 : 35,
  );
  return { ...q, structure: roles.join('/') };
}
const compass = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'];
const dir = (x, y) =>
  !x
    ? y > 0
      ? 'north'
      : 'south'
    : !y
      ? x > 0
        ? 'east'
        : 'west'
      : (y > 0 ? 'north' : 'south') + '-' + (x > 0 ? 'east' : 'west');
export function direction(r, i, n, hard) {
  const [a, b, c] = r.take(names, 3),
    [u, v, w] = r.pick([
      [3, 4, 5],
      [5, 12, 13],
      [8, 15, 17],
      [7, 24, 25],
      [9, 12, 15],
      [12, 16, 20],
      [15, 20, 25],
      [20, 21, 29],
      [10, 24, 26],
    ]),
    t = r(16) + 3,
    s = r(8);
  if (i === 0) {
    const turns = range(hard ? 5 : 3).map(() => r.pick([1, -1, 2, -2, 3, -3, 4])),
      k = sum(turns),
      ans = compass[mod(s + k, 8)];
    return ask(
      'Successive turns',
      `${a} faces ${compass[s]} and turns ${turns.map((x) => Math.abs(x * 45) + '° ' + (x > 0 ? 'clockwise' : 'anticlockwise')).join(', then ')}. Which way does ${a} face?`,
      ans,
      r.shuffle(compass),
      `Use 45° units, clockwise positive. ${turns.join(' + ')} = ${k}. Count ${mod(k, 8)} clockwise steps from ${compass[s]} to ${ans}.`,
      30,
    );
  }
  if (i === 1) {
    const h = r.pick(['east', 'west']),
      vertical = r.pick(['north', 'south']),
      op = h === 'east' ? 'west' : 'east';
    const ans = w;
    return num(
      'Shortest path',
      `${a} walks ${u + t} m ${h}, ${v} m ${vertical} and then ${t} m ${op}. What is the shortest distance in metres back to the start?`,
      ans,
      `The net displacement is ${u} m ${h} and ${v} m ${vertical}. By Pythagoras, √(${u}² + ${v}²) = ${w} m.`,
      [u + v, t + v, u + t, v, 2 * t + u + v],
    );
  }
  if (i === 2) {
    const x = r.pick([-u, u]),
      y = r.pick([-v, v]),
      z = r.pick([-t, t]);
    if (x === z) return direction(r, i, n, hard);
    return ask(
      'Relative location',
      `${a} is ${u} km ${dir(x, 0)} of ${b}. ${c} is ${v} km ${dir(0, y)} of ${b}. A shop is ${t} km ${dir(z, 0)} of ${c}. In which direction is ${a} from the shop?`,
      dir(x - z, -y),
      r.shuffle(compass),
      `Let ${b} be (0,0), east and north positive. ${a} is (${x},0), the shop is (${z},${y}). Subtract to get (${x - z},${-y}), or ${dir(x - z, -y)}.`,
    );
  }
  const k = 1 + r(7),
    dest = mod(s + k, 8),
    ref = mod(s + 1 + r(7), 8),
    ans = compass[mod(ref - k, 8)];
  return ask(
    'Rotated compass',
    `A faulty compass points to ${compass[dest]} when the true heading is ${compass[s]}. If the error is a fixed rotation and the dial now reads ${compass[ref]}, what is the true heading?`,
    ans,
    r.shuffle(compass),
    `The reading is ${k * 45}° clockwise from true. Undo this by moving ${k} steps anticlockwise from ${compass[ref]} to ${ans}.`,
  );
}
export function ranking(r, i, n, hard) {
  const [a, b, c] = r.take(names, 3),
    x = 4 + r(17),
    y = 4 + r(16),
    gap = r(12) + 3,
    N = x + y + gap - 1;
  if (!i) {
    const opt = n % 3;
    if (opt === 0)
      return num(
        'Rank exchange',
        `${a} is at rank ${x} from the front and ${b} is at rank ${y} from the back. After exchanging places ${a} moves ${gap} places towards the back. How many people are in the line?`,
        N,
        `${b} originally had front rank ${x}+${gap}=${x + gap}. Total = ${x + gap}+${y}−1 = ${N}.`,
        [x + y - 1, N - 2, N + 1, N + 2],
      );
    if (opt === 1)
      return num(
        'Rank gap',
        `In a line of ${N} people ${a} has left rank ${x} and ${b} has right rank ${y}. How many people stand between them?`,
        gap - 1,
        `${b} has left rank ${N}−${y}+1=${x + gap}. Subtract ${x} and one endpoint to get ${gap - 1}.`,
      );
    return num(
      'Changing ranks',
      `In a merit list of ${N}, ${a} ranks ${x} from the top. ${gap} people below ${a} withdraw and ${y} new names are placed above ${a}. What is ${a}’s new rank from the bottom?`,
      y,
      `The new entries above do not affect bottom rank. Compute ${N}−${x}+1−${gap}=${y}.`,
      [y + gap, x + y, y + 2, y - 2],
    );
  }
  const roster = r.take(names, hard ? 7 : 6),
    m = roster.length,
    k = 1 + r(m - 2);
  const facts = range(m - 1).map((j) =>
    r(2)
      ? `${roster[j]} scored more than ${roster[j + 1]}`
      : `${roster[j + 1]} scored less than ${roster[j]}`,
  );
  return ask(
    'Comparative order',
    r.shuffle(facts).join('. ') + `. Who has exactly ${k} people above them in this group?`,
    roster[k],
    r.shuffle(roster),
    `Order from highest to lowest: ${roster.join(' > ')}. Take position ${k + 1}.`,
  );
}
export function time(r, i, n, hard) {
  if (i === 0) {
    let h = 1 + r(12),
      m = 2 * (2 + r(27)),
      delta = Math.abs((h % 12) * 30 + m / 2 - m * 6),
      ans = Math.min(delta, 360 - delta);
    if (ans < 10 || ans > 171) return time(r, i, n, hard);
    return num(
      'Clock hands',
      `At ${h}:${String(m).padStart(2, '0')}, what is the smaller angle between the hour and minute hands, in degrees?`,
      ans,
      `Angles clockwise from 12 are ${(h % 12) * 30 + m / 2}° and ${6 * m}°. The absolute gap is ${delta}°. Take the smaller of that and ${360 - delta}° to get ${ans}°.`,
      [ans - 5, ans + 5, ans + m / 2, ans - m / 2, ans + 3].filter((x) => x <= 180),
    );
  }
  const week = 'Sunday Monday Tuesday Wednesday Thursday Friday Saturday'.split(' '),
    y = 2000 + r(35),
    a = r(12),
    b = r(12),
    d = 1 + r(28),
    e = 1 + r(28);
  const start = new Date(Date.UTC(y, a, d)),
    end = new Date(Date.UTC(y + 1, b, e)),
    days = (end - start) / 86400000,
    ans = week[end.getUTCDay()];
  const date = (x) => x.toISOString().slice(0, 10);
  return ask(
    'Calendar shift',
    `If ${date(start)} is a ${week[start.getUTCDay()]}, on which day does ${date(end)} fall? Dates use YYYY-MM-DD.`,
    ans,
    r.shuffle(week),
    `Count ${days} elapsed days including any intervening 29 February. ${days} mod 7 = ${days % 7}. Count forward that many days to ${ans}.`,
    50,
  );
}
