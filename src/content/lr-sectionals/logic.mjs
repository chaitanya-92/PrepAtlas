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

export function venn(r, i, n, hard) {
  const [a, b, c] = r.take(subjects, 3),
    [p, q, z, u, v, w, t, out] = range(8).map(() => 2 + r(19));
  if (!i) {
    const mode = n % 4,
      union = p + q + z,
      total = union + out;
    const body = `In a club of ${total} students, ${p + z} take part in ${a}, ${q + z} take part in ${b} and ${out} take part in neither. `;
    const answer = [z, p + q, p, q][mode];
    return num(
      'Two sets',
      body +
        [
          'How many take part in both?',
          'How many take part in exactly one of the two?',
          `How many take part in ${a} only?`,
          `How many take part in ${b} only?`,
        ][mode],
      answer,
      `At least one = ${total}−${out}=${union}. Both = ${p + z}+${q + z}−${union}=${z}. Only ${a}: ${p}. Only ${b}: ${q}. Exactly one: ${p + q}.`,
      [p, q, z, p + q, p + z, q + z],
    );
  }
  const m = n % 5,
    A = p + u + w + t,
    B = q + v + u + t,
    C = z + w + v + t,
    count = p + q + z + u + v + w + t;
  const ans = [p + q + z, u + v + w, u + v + w + t, count, p][m];
  return num(
    'Overlapping sets',
    `Students chose ${a} (${A}), ${b} (${B}) and ${c} (${C}). The pairwise overlaps for the first and second, second and third, and first and third are ${u + t}, ${v + t} and ${w + t}, respectively. These include the ${t} students who chose all three. How many chose ` +
      [
        'exactly one activity?',
        'exactly two activities?',
        'at least two activities?',
        'at least one activity?',
        `${a} only?`,
      ][m],
    ans,
    `Subtract ${t} from each pair to obtain ${u}, ${v}, ${w} in exactly two. The single-only regions are ${A}−${u}−${w}−${t}=${p}, ${B}−${u}−${v}−${t}=${q} and ${C}−${w}−${v}−${t}=${z}. Sum the required regions to get ${ans}.`,
    [ans + t, ans - t, ans + 2 * t, ans - 2 * t, ans + u, ans + v],
    55,
  );
}
const nouns =
  'bakers teachers poets runners critics singers artists writers bankers lawyers pilots dancers chefs doctors judges editors farmers drivers architects traders swimmers actors scientists engineers sailors'.split(
    ' ',
  );
export function logic(r, i, n, hard) {
  if (!i) {
    const [a, b, c, d] = r.take(nouns, 4),
      k = (n + r(5)) % 5;
    const common = `All ${a} are ${b}. No ${b} are ${c}. `;
    const rules = [
      `Some ${a} are ${d}.`,
      `Some ${d} are ${c}.`,
      `All ${d} are ${a}.`,
      `Some ${c} are ${d}.`,
      `Some ${b} are ${d}.`,
    ];
    const answers = [
      `Some ${d} are not ${c}`,
      `Some ${c} are not ${a}`,
      `No ${d} are ${c}`,
      `Some ${d} are not ${b}`,
      `Some ${d} are not ${c}`,
    ];
    const wrong = [
      `All ${b} are ${a}`,
      `Some ${a} are ${c}`,
      `All ${b} are ${d}`,
      `All ${c} are ${b}`,
      `All ${d} are ${b}`,
      `No ${a} are ${d}`,
      `All ${d} are ${c}`,
      `No ${d} are ${c}`,
    ];
    const why = [
      `The ${d} who are ${a} must belong to ${b}.`,
      `The ${c} who are ${d} cannot be ${b} and so cannot be ${a}.`,
      `Every one of the ${d} belongs to ${a} and hence ${b}.`,
      `The ${d} who are ${c} cannot belong to ${b}.`,
      `At least one of the ${d} belongs to ${b}.`,
    ][k];
    return ask(
      'Syllogism',
      `${common}${rules[k]} Which statement necessarily follows?`,
      answers[k],
      r.shuffle(wrong.filter((_, j) => k !== 2 || ![4, 7].includes(j))),
      `${why} The ${b} and ${c} groups cannot overlap. Thus: ${answers[k]}.`,
      40,
    );
  }
  const [a, b, c, d, e, f] = r.take(range(26).map(letter), 6),
    k = r(2),
    s = k ? '≥' : '>',
    t = k ? '<' : '≤';
  const ans = r.pick([`${a} > ${c}`, `${d} < ${a}`, `${a} > ${e}`]);
  return ask(
    'Chain comparison',
    `Given ${a} ${s} ${b} > ${c} = ${d} ≥ ${e} ${t} ${f}, which comparison is necessarily true?`,
    ans,
    r.shuffle([`${b} < ${e}`, `${a} > ${f}`, `${c} < ${f}`, `${b} = ${d}`, `${e} > ${a}`, `${d} ≥ ${f}`]),
    `The strict step from ${b} to ${c} gives ${a} > ${c} = ${d} ≥ ${e}. The chain changes direction at ${e}, so the position of ${f} relative to ${a}, ${b} or ${d} is undetermined. Therefore ${ans}.`,
  );
}
const ds = [
  'I alone is sufficient',
  'II alone is sufficient',
  'Either statement alone is sufficient',
  'Both together are needed',
  'Even both together are insufficient',
];
export function sufficiency(r, i, n, hard) {
  const k = (n + 2 * i + r(3)) % 5;
  if (i === 0) {
    const x = 8 + r(35),
      y = 2 + r(6),
      [a, b] = r.take(names, 2);
    const facts = [
      `${a} has ${y} more than ${b}`,
      `They have ${2 * x + y} in total`,
      `${b} has ${x}`,
      `${a} has ${x + y}`,
      `${a} has more than ${b}`,
    ];
    const [m, h] = [
      [3, 0],
      [1, 3],
      [3, 3],
      [0, 1],
      [4, 1],
    ][k];
    const right = k === 2 ? `Twice the number held by ${a} is ${2 * (x + y)}` : facts[h];
    return ask(
      'Sufficiency · values',
      `${a} and ${b} each have a positive whole number of tokens. How many does ${a} hold?\nI. ${facts[m]}.\nII. ${right}.\nDecide which information is sufficient.`,
      ds[k],
      ds,
      [
        `I directly states ${x + y}. A difference alone leaves many totals.`,
        `A total alone allows many splits. II states ${x + y}.`,
        `I gives ${x + y}. Dividing the value in II by 2 gives the same number.`,
        `Each alone allows many splits. Add the sum and the difference and halve: (${2 * x + y}+${y})/2 = ${x + y}.`,
        `Both splits (${x + y}, ${x}) and (${x + y + 1}, ${x - 1}) satisfy both statements.`,
      ][k],
      45,
    );
  }
  const a = r.pick(names),
    p = 4 + r(20),
    q = 5 + r(19),
    N = p + q - 1;
  const left = `${a} has rank ${p} from the left`,
    right = `${a} has rank ${q} from the right`,
    all = `The line contains ${N} people`,
    gap = `There are ${N - 1} other people in the line`;
  const [u, v] = [
    [gap, left],
    [right, gap],
    [gap, all],
    [left, right],
    [left, `At least ${q - 1} people stand to the right of ${a}`],
  ][k];
  return ask(
    'Sufficiency · ranks',
    `How many people are standing in a single line including ${a}?\nI. ${u}.\nII. ${v}.\nWhich statements are sufficient?`,
    ds[k],
    ds,
    [
      `Add one to the other ${N - 1} people. The left rank alone is insufficient.`,
      `The right rank leaves the left side unknown. II fixes the total at ${N}.`,
      `I gives ${N - 1}+1. II gives ${N} directly.`,
      `Either rank leaves the opposite side open. Combine: ${p}+${q}−1 = ${N}.`,
      `Both ${N} and ${N + 1} satisfy the given lower bound. The total is not fixed.`,
    ][k],
    40,
  );
}
export function machine(r, i, n, hard) {
  if (n % 3 === 0 || (hard && n % 2)) {
    const input = r.take(range(89, 10), hard ? 9 : 7),
      steps = 2 + r(3),
      smallFirst = n % 2 === 0;
    const left = [],
      right = [],
      free = [...input],
      explanation = [];
    for (let i = 0; i < steps; i++) {
      const takeLowest = (i % 2 === 0) === smallFirst;
      const chosen = (takeLowest ? Math.min : Math.max)(...free);
      free.splice(free.indexOf(chosen), 1);
      if (takeLowest) left.push(chosen);
      else right.unshift(chosen);
      explanation.push('Step ' + (i + 1) + ' → ' + [...left, ...free, ...right].join(' '));
    }
    const answer = [...left, ...free, ...right],
      pos = left.length + r(free.length);
    return ask(
      'Alternating input–output',
      'A machine alternates two actions, starting with ' +
        (smallFirst ? 'A' : 'B') +
        '. A fixes the least remaining number at the leftmost free place. B fixes the greatest at the rightmost free place. Other entries retain their relative order. Each placement is a step, even if nothing moves.\nInput: ' +
        input.join(' ') +
        '\nAfter step ' +
        steps +
        ', which number is at position ' +
        (input.length - pos) +
        ' from the right?',
      answer[pos],
      r.shuffle(input),
      explanation.join('\n') + '\nRead position ' + (pos + 1) + ' from the left.',
      52,
    );
  }
  const asc = n % 2,
    sz = hard ? 8 : 7,
    source = r.take(range(80, 10), sz),
    s = [...source],
    steps = [],
    count = 2 + r(3),
    left = n % 4 < 2;
  for (let k = 0; k < count; k++) {
    const part = left ? s.slice(k) : s.slice(0, sz - k);
    const chosen = (asc ? Math.min : Math.max)(...part);
    s.splice(s.indexOf(chosen), 1);
    s.splice(left ? k : sz - k - 1, 0, chosen);
    steps.push(s.join(' '));
  }
  const idx = r(sz),
    target = s[idx];
  return ask(
    'Input–output',
    `In each step a machine takes the ${asc ? 'smallest' : 'largest'} number still unfixed and places it at the ${left ? 'leftmost' : 'rightmost'} free position. The other free numbers keep their relative order. A placement counts even when nothing moves.\nInput: ${source.join(' ')}\nWhich number is at position ${idx + 1} from the left after step ${count}?`,
    target,
    r.shuffle(source),
    steps.map((s, i) => `Step ${i + 1}: ${s}`).join('\n') + `\nRead position ${idx + 1}: ${target}.`,
    45,
  );
}
export function operators(r, i, n, hard) {
  if (!i) {
    const sym = r.shuffle(['@', '#', '%', '&']),
      b = 2 + r(8),
      c = 2 + r(8),
      a = b * c,
      d = 2 + r(7),
      e = 2 + r(6),
      f = 2 + r(8);
    const z = d * e + c - f;
    return ask(
      'Substituted operators',
      `If ${sym[0]} means ×, ${sym[1]} means −, ${sym[2]} means ÷ and ${sym[3]} means +, evaluate using standard precedence:\n${d} ${sym[0]} ${e} ${sym[3]} ${a} ${sym[2]} ${b} ${sym[1]} ${f}`,
      z,
      [z + 2 * f, z + c, z - 1, z + 1, z - 3],
      `Replace before calculating. ${d} × ${e} + ${a} ÷ ${b} − ${f} = ${d * e} + ${c} − ${f} = ${z}.`,
    );
  }
  const m = 2 + r(4),
    d = 2 + r(5),
    a = 2 + r(7),
    b = 2 + r(6),
    c = 1 + r(8),
    t = (x, y) => m * x + y - d;
  return num(
    'Defined operation',
    `For integers x and y, x ◆ y = ${m}x + y − ${d}. Calculate (${a} ◆ ${b}) ◆ ${c}.`,
    t(t(a, b), c),
    `First ${a} ◆ ${b} gives ${t(a, b)}. Now ${m} × ${t(a, b)} + ${c} − ${d} = ${t(t(a, b), c)}.`,
    [t(a, t(b, c)), t(t(a, b), c) + d, m * t(a, b)],
  );
}
