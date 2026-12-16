// Frozen v1 seeds. Changing the generators requires a new paper version.
export function random(seed) {
  let x = seed >>> 0;
  function r(n) {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0;
    return Math.floor((n * x) / 4294967296);
  }
  r.pick = (a) => a[r(a.length)];
  r.shuffle = (xs) => {
    const a = [...xs];
    for (let i = a.length - 1; i > 0; i--) {
      let j = r(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  r.take = (a, n) => r.shuffle(a).slice(0, n);
  return r;
}
export const range = (n, start = 0) => Array.from({ length: n }, (_, i) => start + i);
export const sum = (xs) => xs.reduce((s, x) => s + x, 0);
export const mod = (n, m) => ((n % m) + m) % m;
export const letter = (n) => String.fromCharCode(65 + mod(n, 26));
export const rank = (l) => l.charCodeAt(0) - 64;
export const shift = (l, n) => letter(rank(l) - 1 + n);
export const names =
  'Aditi Aarav Riya Meera Vikram Kabir Charu Diya Neel Isha Anuj Sahil Kiran Harsh Zoya Maya Ravi Uma Tanu Esha Priya Gauri Vijay Sameer Rekha Aman Joy Lalit Iqbal Dev Ritu Deepa Tara Om Suraj Anil Manu Nisha Varun Leena'.split(
    ' ',
  );
export const words =
  'CANDLE ORANGE PREPARE MARKET BRIDGE LAUNCH FRIDAY CASTLE BOTANY MUMBAI FOLDER CREDIT STRING SQUARE POSTAL SCHOOL GARDEN THEORY EXPORT JACKET MASTER PACKET VENDOR DANGER BEAUTY LISTEN UNIQUE TRAVEL REASON WEALTH TRIPLE SIGNAL POLICY CHARGE JUNGLE POETRY DOCTOR NATURE PURPLE BRIGHT MOTHER MOBILE COURSE SEARCH ACTION SILENT DESIGN LAPTOP NUMBER JIGSAW GROUND COFFEE DETAIL FLIGHT PLANET OFFICE MARBLE SECOND PLANTS RESCUE VOYAGE DOCKET SPORTY COLUMN THRONE OBJECT NATIVE FORMAT PLASMA SCHEME ADVICE TARGET ROCKET MINUTE TICKET COMBAT SILVER SEASON THREAD IMPACT FOREST DINNER'.split(
    ' ',
  );
export const subjects =
  'chess drama badminton football cricket squash hockey tennis debate boxing music dance painting archery coding robotics yoga swimming cycling volleyball'.split(
    ' ',
  );
export function ask(skill, prompt, answer, wrong, solution, expected = 40) {
  const a = String(answer),
    other = [...new Set(wrong.map(String))].filter((x) => x !== a);
  if (
    !a ||
    other.length < 4 ||
    !solution ||
    [a, prompt, solution, ...other].some((x) => /undefined|NaN|Infinity/.test(x))
  )
    throw Error(skill + ' ' + prompt + ' ' + a + ' ' + other);
  return { skill, prompt, answer: a, options: [a, ...other.slice(0, 4)], solution, expected };
}
export function offsets(a, wrong = [], min = 0) {
  return [...wrong, ...[1, 2, 3, 4, 5, 6, 7].flatMap((i) => [a - i, a + i])].filter((n) => n >= min);
}
export function num(skill, prompt, a, solution, wrong = [], expected = 40) {
  return ask(skill, prompt, a, offsets(a, wrong), solution, expected);
}
export const pair = (i, j) => [i, j].join(' and ');
export function permutations(a) {
  if (a.length < 2) return [a];
  return a.flatMap((x, i) => permutations(a.filter((_, j) => j !== i)).map((p) => [x, ...p]));
}
export const norm = (x) =>
  String(x)
    .toLowerCase()
    .normalize('NFKC')
    .replace(/[^\p{L}\p{N}]/gu, '');
export const key = (q) =>
  [q.passage, q.prompt, ...q.options.map(norm).sort()].map((x) => norm(x || '')).join('|');
export function seriesLabel(n) {
  return 'LR sectional ' + String(n).padStart(2, '0');
}
export function parameters(n) {
  const cet = n <= 18 || n > 38;
  const [phase, minutes, target] =
    n <= 5
      ? ['Baseline', 48, 50]
      : n <= 15
        ? ['Exam pace', 44, 54]
        : n <= 18
          ? ['Mixed shifts', 44, 56]
          : n <= 25
            ? ['Complex reasoning', 44, 56]
            : n <= 30
              ? ['Difficult shifts', 44, 55]
              : n <= 35
                ? ['Speed & accuracy', 40, 57]
                : n <= 38
                  ? ['Time pressure', 38, 55]
                  : ['Final simulation', 44, 59];
  return { number: n, mode: seriesLabel(n), cet, phase, minutes, target };
}
