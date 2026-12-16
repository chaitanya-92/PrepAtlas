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

const transform = (s, f) => [...s].map(f).join(''),
  rot = (s, k) => s.slice(k) + s.slice(0, k),
  abc = range(26).map(letter);
export function series(r, i, n, hard) {
  const a = 9 + r(23),
    b = 2 + r(7),
    c = 2 + r(5),
    j = hard ? 2 + r(3) : r.pick([3, 5, 6]),
    xs = range(7);
  if (i === 0 || i === 4) {
    let seq = [a],
      why;
    const k = (n + i * 4) % 10;
    if (k < 5) {
      const diff = range(6, 1).map(
        (t) => [b * t + c, (b + t) ** 2, t * t + c * t + b, 2 ** t + b, (-1) ** t * (b + t) * c][k],
      );
      for (const d of diff) seq.push(seq.at(-1) + d);
      why =
        [
          `The gaps grow by ${b}.`,
          `Add consecutive squares from ${b + 1}².`,
          `Successive second differences grow by 2. Gap t is t² + ${c}t + ${b}.`,
          `Subtract ${b} from each gap to obtain successive powers of two.`,
          `Alternate signs. The absolute gaps increase by ${c}.`,
        ][k] + ` Gaps: ${diff.join(', ')}.`;
    } else {
      const f = 2 + r(2);
      for (const t of range(6, 1)) {
        let z = seq.at(-1);
        seq.push(
          [
            f * z + t,
            f * z + (-1) ** t * b,
            z + t * (t + 1),
            t % 2 ? z + b : z * c,
            t === 1 ? z + b : z + seq.at(-2) + c,
          ][k - 5],
        );
      }
      why = [
        `Multiply by ${f} and add the step number starting at 1.`,
        `Multiply by ${f} and alternately subtract and add ${b}.`,
        'Add 1×2, 2×3, 3×4 and so on.',
        `Alternate adding ${b} and multiplying by ${c}.`,
        `Add the two preceding terms and ${c}.`,
      ][k - 5];
    }
    const answer = seq[j],
      sol = why + ' Completed sequence: ' + seq.join(', ') + '.';
    if (i === 4 && new Set(seq).size !== 7) return series(r, i, n, hard);
    if (i === 4) {
      const fake = answer + range(8, 1).find((k) => !seq.includes(answer + k));
      seq[j] = fake;
      return ask(
        'Incorrect term',
        `Which term is wrong?\n${seq.join(', ')}`,
        fake,
        r.shuffle(seq),
        sol + ` Replace ${fake} with ${answer}.`,
      );
    }
    seq[j] = '?';
    return ask(
      'Number progression',
      `Find the missing term.\n${seq.join(', ')}`,
      answer,
      [answer + b, answer - c, answer + 1, answer - 1, answer + c, answer - 2],
      sol,
    );
  }
  if (i === 1 || i === 2) {
    const step = r.pick([2, 3, 4, 5, -2, -3]),
      t = r(26),
      k = r(26),
      d = n % 2 ? 1 : -1,
      f = hard ? 2 : 1;
    const style = Math.floor(n / 2) % 4;
    const delta = (m) =>
      [
        m * step,
        m * step + (d * m * (m - 1)) / 2,
        m % 2 ? step - (m - 1) * d : m * d,
        step * m + d * (m % 2),
      ][style];
    const terms = xs.map((m) => [
      letter(t + delta(m)),
      i === 1 ? letter(k + (d * m * (m + 1)) / 2) : b + m * (m + f),
      letter(a - delta(m)),
    ]);
    const seq = terms.map((x) => x.join('')),
      ans = seq[j];
    seq[j] = '?';
    const middle =
      i === 1
        ? `The middle moves ${d > 0 ? 'forward' : 'back'} by 1, 2, 3, …`
        : `The numbers start at ${b} and increase by ${range(6)
            .map((i) => 2 * i + 1 + f)
            .join(', ')}.`;
    const [first, mid, last] = terms[j];
    const vary = (x) => (i === 1 ? shift(mid, x) : mid + x);
    const moves = range(6).map((i) => delta(i + 1) - delta(i));
    const why =
      style === 2
        ? `In the first column, odd and even terms move by ${2 * d} and ${-2 * d} respectively. The last column reverses both movements.`
        : `The first column moves by ${moves.join(', ')}. The last column uses the opposite shifts.`;
    return ask(
      i === 1 ? 'Letter progression' : 'Alphanumeric progression',
      `Complete the series. Letters wrap around.\n${seq.join('   ')}`,
      ans,
      [
        first + vary(d) + last,
        shift(first, -1) + mid + shift(last, 1),
        first + vary(-d) + shift(last, 1),
        shift(first, 1) + mid + last,
      ],
      `${why} ${middle} Term ${j + 1} is ${ans}.`,
    );
  }
  if (i === 3) {
    const base = r.take(abc, 4).join(''),
      unit = base + base[1] + (hard ? base[2] : '');
    const body = [...unit.repeat(3)],
      holes = range(4)
        .map((x) => x + unit.length * r(3))
        .sort((x, y) => x - y);
    const ans = holes.map((i) => body[i]).join('');
    holes.forEach((i) => (body[i] = '_'));
    return ask(
      'Continuous pattern',
      `The same block repeats three times. Which letters fill the blanks in order?\n${body.join(' ')}`,
      ans,
      [rot(ans, 1), rot(ans, 2), rot(ans, 3), [...ans].reverse().join('')],
      `Compare positions ${unit.length} apart. The block is ${unit}. At positions ${holes.map((i) => i + 1).join(', ')}, read ${ans}.`,
    );
  }
  const step = r.pick([3, 4, 6, 7]),
    seq = xs.map((t) => (t % 2 ? 80 + a - step * (t >> 1) : b + c * (t >> 1) ** 2));
  const ans = seq[4];
  seq[4] = '?';
  return num(
    'Interwoven progressions',
    `Which number completes the sequence?\n${seq.join(', ')} `,
    ans,
    `Even positions fall by ${step}. Odd positions are ${b} plus ${c} times 0², 1², 2² and 3². The fifth term is ${ans}.`,
    [ans - c, ans + c, ans - 2, ans + 2],
  );
}
export function coding(r, i, n, hard) {
  const [u, v, w] = r.take(
      words.filter((w) => w.length === 6 && new Set(w).size === 6),
      3,
    ),
    d = 1 + r(5),
    e = 1 + r(3);
  if (i === 3) {
    const [a, b, c, f] = r.take(
      'clean clocks open gates ships garden green birds hills young pilots drive bright rivers blue trees new lamps cars quiet'.split(
        ' ',
      ),
      4,
    );
    const [x, y, z, w] = r.take('ki ma nu ti go pu sa lo do ji ra bo de vi xu ha fe pa'.split(' '), 4);
    const rule = `Each word has a unique code, in any order. “${a} ${b} ${c}” is “${r.shuffle([x, y, z]).join(' ')}”, “${b} ${c} ${f}” is “${r.shuffle([y, z, w]).join(' ')}” and “${a} ${c} ${f}” is “${r.shuffle([x, z, w]).join(' ')}”.`;
    return ask(
      'Common codes',
      rule + ` Which codes together mean “${b} ${f}”?`,
      [y, w].sort().join(' '),
      [
        [x, z],
        [y, z],
        [x, w],
        [z, w],
      ].map((p) => p.sort().join(' ')),
      `Only ${c} occurs in all three groups, so it is ${z}. The first group lacks ${f} (${w}) and the last lacks ${b} (${y}). Thus use ${y} and ${w}.`,
    );
  }
  if (i === 2) {
    const op = n % 4,
      fn = (s) => {
        const p = [...s].map(rank);
        return [
          sum(p) + d,
          p[0] * p.at(-1) + p[2],
          sum(p.map((x, i) => (i % 2 ? -x : x))),
          sum(p.map((x) => 27 - x)),
        ][op];
      };
    const a = fn(v);
    return ask(
      'Word value',
      `A code uses letter positions (A = 1, …, Z = 26). ${u} gives ${fn(u)} and ${w} gives ${fn(w)}. What does ${v} give?`,
      a,
      [a + 1, a - 1, a + d + 2, a - 3],
      [
        'Sum the ranks and add ' + d + '.',
        'Multiply the first and last ranks, then add the third.',
        'Subtract the sum at even positions from the sum at odd positions.',
        'Sum reverse ranks, each equal to 27 minus the ordinary rank.',
      ][op] + ` For ${v}, the ranks are ${[...v].map(rank).join(', ')}. The result is ${a}.`,
    );
  }
  const t = (i * 2 + n + (hard ? 1 : 0)) % 6;
  const f = (s) =>
    [
      transform(s, (x, j) => shift(x, j % 2 ? -e : d)),
      transform([...s].reverse(), (x) => shift(x, d)),
      rot(
        transform(s, (x) => shift(x, -e)),
        d,
      ),
      transform(s, (x, j) => shift(x, (j + 1) * (i ? 1 : -1))),
      transform(s, (x, j) => shift(s[j ^ 1], e)),
      transform(s, (x) => letter(26 - rank(x) + d)),
    ][t];
  const desc = [
    `Shift odd places forward by ${d} and even places back by ${e}.`,
    `Reverse, then move forward by ${d}.`,
    `Shift back ${e} and rotate left by ${d}.`,
    `Shift each letter ${i ? 'forward' : 'backward'} by its position.`,
    `Swap adjacent pairs, then move forward ${e}.`,
    `Reflect the alphabet (A ↔ Z), then shift forward by ${d}.`,
  ][t];
  const a = f(v);
  return ask(
    i ? 'Letter code II' : 'Letter code I',
    `In a certain code, ${u} is written as ${f(u)}. How is ${v} written?`,
    a,
    [
      a.slice(0, -1) + shift(a.at(-1), 1),
      shift(a[0], -1) + a.slice(1),
      a.slice(0, 2) + shift(a[2], 1) + a.slice(3),
      transform(a, (x) => shift(x, -1)),
    ],
    desc + ` Use cyclic letters. ${v} becomes ${a}.`,
  );
}

export function alphabet(r, i, n, hard) {
  const x = r.take(abc, hard ? 15 : 12),
    s = x.join(' '),
    b = 1 + r(3);
  if (i === 0) {
    const start = r(26),
      step = r.pick([2, 3, 4, 5]),
      back = 1 + r(6),
      t = 2 + r(5),
      z = mod(start + t * step - back, 26),
      ans = letter(z);
    return ask(
      'Cyclic alphabet',
      `Starting at ${letter(start)}, move ${step} letters forward ${t} times, then ${back} letters backward once. Continue cyclically. Where do you stop?`,
      ans,
      [1, -1, 2, -2].map((d) => shift(ans, d)),
      `Starting at rank ${start + 1}, add ${step * t} and subtract ${back}. Reduce cyclically to rank ${z + 1}, letter ${ans}.`,
    );
  }
  if (i === 1) {
    const split = 4 + r(4),
      joined = [...x.slice(0, split).reverse(), ...x.slice(split).sort()],
      k = r(x.length - 4) + 3;
    return ask(
      'Partial reversal',
      `${s}\nReverse the first ${split} letters and arrange the rest alphabetically. Which letter is ${b} place(s) to the right of position ${k + 1 - b} from the left?`,
      joined[k],
      r.shuffle(joined),
      `The revised order is ${joined.join(' ')}. Count to position ${k + 1} to get ${joined[k]}.`,
    );
  }
  const word = r.pick(words) + x.slice(0, hard ? 4 : 2).join(''),
    p = [...word].map(rank),
    matches = [];
  for (let j = 0; j < p.length; j++)
    for (let k = j + 1; k < p.length; k++)
      if (Math.abs(p[k] - p[j]) === k - j) matches.push(j + 1 + '–' + (k + 1));
  return num(
    'Letter gap pairs',
    `In ${word}, how many pairs have as many letters between them as in the alphabet, counting either direction?`,
    matches.length,
    `Compare the absolute difference of the ranks with the position gap. Ranks: ${p.join(', ')}. Matching position pairs: ${matches.join(', ') || 'none'}.`,
    [],
    45,
  );
}
export function numberTest(r, i, n, hard) {
  const nums = r.take(range(893, 105), 5);
  if (i === 0) {
    const k = 1 + r(2),
      t = r(4) + 1,
      arr = nums.map((v) => [Number(rot(String(v), k)), v]).sort((a, b) => a[0] - b[0]);
    return ask(
      'Digit shift',
      `Rotate each number’s digits ${k} place(s) to the left, then arrange the results in ascending order. Which original number is now at position ${t}?\n${nums.join('   ')}`,
      arr[t - 1][1],
      nums,
      `In order: ${arr.map(([x, y]) => y + ' → ' + x).join(', ')}. Trace position ${t} back to ${arr[t - 1][1]}.`,
    );
  }
  if (i === 1) {
    const a = 1 + r(8),
      b = 1 + r(8),
      k = 2 + r(3),
      s = n % 4,
      rule = (x, y) => [x * x + y * y, x * y + x + y, (x + y) * k, x * x + k * y][s];
    const rows = range(3).map(() => [2 + r(9), 2 + r(9)]);
    rows.push([a, b]);
    if (new Set(rows.map((t) => t.join())).size < 4) return numberTest(r, i, n, hard);
    const z = rule(a, b);
    return num(
      'Missing entry',
      `The same relation holds across each row. Find ?.\n${rows.map(([x, y], i) => [x, y, i === 3 ? '?' : rule(x, y)].join('    |    ')).join('\n')}`,
      z,
      [
        'Add the two squares.',
        'Add the product and the sum.',
        'Multiply the sum by ' + k + '.',
        'Square the first number and add ' + k + ' times the second.',
      ][s] + ` For ${a} and ${b} the result is ${z}.`,
      [z + k, z - k, z + a, z + b],
    );
  }
  const seq = r.shuffle(range(10)).concat(r.take(range(10), 5)),
    out = seq.map((d) => (d % 2 ? (d + 1) % 10 : mod(d - 2, 10))),
    k = r(4) + 1;
  const sorted = [...out].sort((a, b) => a - b),
    z = sorted[k] + sorted.at(-k);
  return num(
    'Digit replacement',
    `Add 1 to odd digits and subtract 2 from even digits, cycling through 0–9. Sort in ascending order. What is the sum of the digits at position ${k + 1} from the left and ${k} from the right?\n${seq.join(' ')}`,
    z,
    `The sorted digits are ${sorted.join(' ')}. Add ${sorted[k]} and ${sorted.at(-k)} to get ${z}.`,
    [z - 2, z + 2, z + 4, z - 4],
  );
}
export function analogy(r, i, n) {
  if (!i) {
    const [a, b, c] = r.take(range(18, 3), 3),
      d = 1 + r(5),
      k = n % 6;
    const f = (x) => [x * x + d, x * (x + d), x ** 3 - x, x * x - x - d, (x + d) ** 2, 2 * x * x - 1][k],
      z = f(c);
    return num(
      'Numeric analogy',
      `Complete the analogy. ${a} : ${f(a)} :: ${b} : ${f(b)} :: ${c} : ?`,
      z,
      `Both examples use ${['x² + ' + d, 'x(x + ' + d + ')', 'x³ − x', 'x² − x − ' + d, `(x + ${d})²`, '2x² − 1'][k]}. Substituting ${c} gives ${z}.`,
      [z - d, z + d, z - c, z + c],
    );
  }
  if (i === 1) {
    const [u, v] = r.take(words, 2),
      d = 1 + r(4),
      k = n % 4;
    const f = (w) =>
      [
        rot(w, d),
        transform(w, (x, j) => shift(x, j % 2 ? d : -d)),
        transform([...w].reverse(), (x) => shift(x, d)),
        transform(w, (x) => letter(26 - rank(x))),
      ][k];
    const a = f(v);
    return ask(
      'Word transformation',
      `Complete the analogy. ${u} : ${f(u)} :: ${v} : ?`,
      a,
      [
        rot(a, 1),
        rot(a, 2),
        rot(a, 3),
        transform(a, (x) => shift(x, 1)),
        shift(a[0], 1) + a.slice(1),
        a.slice(0, -1) + shift(a.at(-1), -1),
      ],
      [
        'Rotate left by ' + d + ' positions.',
        `Move back ${d} on odd letters and forward ${d} on even ones.`,
        `Reverse and shift forward by ${d}.`,
        'Use reverse alphabetical counterparts.',
      ][k] + ` ${v} gives ${a}.`,
    );
  }
  const groups = [
    [
      'instrument and measurement',
      'barometer air-pressure',
      'hygrometer humidity',
      'anemometer wind-speed',
      'seismometer ground-motion',
      'voltmeter voltage',
      'tachometer rotational-speed',
      'ammeter current',
      'thermometer temperature',
    ],
    [
      'animal and young',
      'deer fawn',
      'goat kid',
      'horse foal',
      'swan cygnet',
      'duck duckling',
      'dog puppy',
      'cow calf',
      'cat kitten',
    ],
    [
      'study and subject',
      'botany plants',
      'entomology insects',
      'ornithology birds',
      'geology rocks',
      'ichthyology fish',
      'mycology fungi',
      'seismology earthquakes',
      'meteorology weather',
    ],
    [
      'country and currency',
      'Japan yen',
      'Thailand baht',
      'Bangladesh taka',
      'Vietnam dong',
      'Russia ruble',
      'India rupee',
      'Brazil real',
      'Turkey lira',
    ],
    [
      'country and capital',
      'Australia Canberra',
      'Canada Ottawa',
      'Nepal Kathmandu',
      'Greece Athens',
      'Ireland Dublin',
      'Italy Rome',
      'Germany Berlin',
      'Portugal Lisbon',
    ],
    [
      'profession and principal tool',
      'surgeon scalpel',
      'carpenter saw',
      'tailor needle',
      'mason trowel',
      'gardener shears',
      'painter brush',
      'photographer camera',
      'blacksmith anvil',
    ],
  ];
  const [rel, ...data] = groups[n % groups.length],
    [[a, b], [c, d], ...others] = r.shuffle(data).map((x) => x.split(' '));
  return ask(
    'Semantic analogy',
    `${a} : ${b} :: ${c} : ?`,
    d,
    others.map((pair) => pair[1]),
    `The relationship is ${rel}. Match ${c} with ${d} as in ${a} and ${b}.`,
    25,
  );
}
export function odd(r, i, n) {
  const d = 1 + r(5),
    err = r.pick([-1, 1, 2, -2]),
    k = n % 4;
  if (!i) {
    const x = r.take(range(20, 5), 5),
      f = (a) => [a * a + d, a * (a + 1), a ** 3 - d, a * 3 + d][k],
      bad = `${x[0]} : ${f(x[0]) + err}`,
      rest = x.slice(1).map((a) => a + ' : ' + f(a));
    return ask(
      'Outlying pair',
      `Which pair does not use the same relation as the others?\n${r.shuffle([...rest, bad]).join('  /  ')}`,
      bad,
      rest,
      `The rule is ${['x² + ' + d, 'x(x+1)', 'x³ − ' + d, '3x + ' + d][k]}. ${x[0]} needs ${f(x[0])}, not ${f(x[0]) + err}.`,
    );
  }
  if (i === 1) {
    const [x, ...ys] = r.take(abc, 5),
      step = r.pick([-3, 3, -4, 4, 5]),
      fn = (s, e = 0) => s + shift(s, step) + shift(s, 2 * step + d + e);
    const a = fn(x, err),
      rest = ys.map((y) => fn(y));
    return ask(
      'Outlying letters',
      `Four groups use the same cyclic shifts. Find the exception.\n${r.shuffle([...rest, a]).join('   ')}`,
      a,
      rest,
      `The two shifts are ${step} and ${step + d}. The regular form would be ${fn(x)}, so choose ${a}.`,
    );
  }
  const m = r.pick([3, 4, 5, 6, 7, 8, 9, 11]),
    base = r.take(range(80, 13), 5),
    bad = base.pop() * m + r.pick([1, 2]),
    rest = base.map((x) => x * m);
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  if (rest.some((_, i) => rest.filter((_, j) => i !== j).reduce(gcd, bad) > 1)) return odd(r, i, n);
  return ask(
    'Common divisor',
    `Which number must be removed so the remaining four have a common factor greater than one?\n${r.shuffle([...rest, bad]).join(', ')}`,
    bad,
    rest,
    `All except ${bad} are multiples of ${m}. The quotients are ${base.join(', ')}.`,
  );
}
