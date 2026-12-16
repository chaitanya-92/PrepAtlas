import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { sectionalPapers } from '../src/content/lr-sectionals/index.mjs';
import { norm, key } from '../src/content/lr-sectionals/core.mjs';
import reviewed from '../src/content/lr-sectionals/reviewed.json' with { type: 'json' };
import { sectionScore } from '../src/content/cet-exam.mjs';
import { questionRefs, resolveCheckpoint, checkpointStatus } from '../src/content/session-checkpoint.mjs';

const papers = sectionalPapers();
const questions = papers.flatMap((p) => p.questions);
const bank = new Map(questions.map((q) => [q.id, q]));

test('40 fixed LR sectionals, phase clocks, options, and distinct questions across forms', () => {
  assert.equal(papers.length, 40);
  assert.equal(papers.filter((p) => p.cet).length, 20);
  assert.equal(questions.length, 2400);
  assert.equal(bank.size, 2400);
  assert.equal(new Set(questions.map(key)).size, 2400);
  assert.equal(new Set(questions.map((q) => q.chapter)).size, 30);
  const patterns = questions.flatMap((q) => (q.structure ? [q.structure] : []));
  assert.equal(new Set(patterns).size, patterns.length);
  for (const [idx, p] of papers.entries()) {
    const n = idx + 1;
    assert.equal(p.number, n);
    assert.equal(p.questions.length, 60);
    assert.equal(p.cet, n <= 18 || n >= 39);
    assert.equal(p.minutes, n <= 5 ? 48 : n <= 30 ? 44 : n <= 35 ? 40 : n <= 38 ? 38 : 44);
    assert.equal(new Set(p.questions.map((q) => q.skill)).size, 60, p.mode);
    for (const q of p.questions) {
      assert.equal(q.subject, 'Logical Reasoning');
      assert.ok(q.expected > 0 && q.prompt.trim() && q.solution.trim(), q.id);
      assert.equal(q.options.length, 5);
      assert.equal(new Set(q.options.map((x) => x.trim().toLowerCase())).size, 5, q.id);
      assert.equal(q.options.filter((x) => x === q.answer).length, 1, q.id);
      assert.doesNotMatch([q.prompt, q.solution, ...q.options].join(' '), /undefined|NaN|Infinity/);
    }
  }
  // A seed or option-order edit changes historical scores and resumability.
  // Release a new version instead of regenerating a live question in place.
  const hash = createHash('sha256')
    .update(JSON.stringify(questionRefs(questions)))
    .digest('hex');
  assert.equal(hash, '233d1cdd34e6312a44440083c4c21bec12b369ede04b66701d12b7edd80d21f7');
});

test('Only CET forms draw reviewed questions, keeping exact source choice order and attribution', () => {
  const sources = new Map(reviewed.map((row) => [row[0], row]));
  assert.equal(sources.size, 130);
  for (const p of papers) {
    const rows = p.questions.filter((q) => q.sourceId);
    assert.equal(rows.length, p.pyqs);
    assert.equal(rows.length, p.cet ? (p.number <= 10 ? 7 : 6) : 0);
    for (const q of rows) {
      const [id, chapter, page, prompt, options, index, solution] = sources.get(q.sourceId);
      assert.deepEqual(
        [q.chapter, q.prompt, q.options, q.answer, q.solution],
        [chapter, prompt, options, options[index], solution],
      );
      const paper = q.paper;
      assert.equal(paper.page, page);
      assert.ok(id.startsWith('pdf-' + paper.year + '-s' + paper.slot + '-' + paper.number + '-'));
      sources.delete(id);
    }
    for (const q of p.questions.filter((q) => !q.sourceId)) assert.equal(q.paper, undefined);
  }
  assert.equal(sources.size, 0);
});

test('120 independent stimuli, no split sets and no repeated standalone originals', () => {
  const passages = new Set(),
    standalone = new Set();
  for (const { questions: qs } of papers) {
    const groups = new Set(qs.map((q) => q.passage).filter(Boolean));
    assert.equal(groups.size, 3);
    for (const passage of groups) {
      const block = qs.filter((q) => q.passage === passage);
      assert.ok(block.length >= 3 && block.length <= 5);
      assert.equal(qs.indexOf(block.at(-1)) - qs.indexOf(block[0]), block.length - 1);
      passages.add(norm(passage));
    }
    for (const q of qs.filter((q) => !q.passage && !q.paper)) {
      assert.equal(standalone.has(norm(q.prompt)), false, q.id);
      standalone.add(norm(q.prompt));
    }
  }
  assert.equal(passages.size, 120);
});

test('Recompute clocks, calendar days, truth tables and digit rotations from their displayed prompts', () => {
  let count = 0;
  for (const q of questions) {
    let expected;
    if (q.skill === 'Clock hands') {
      const [, h, m] = q.prompt.match(/(\d+):(\d+)/).map(Number);
      const angle = (30 * h - 5.5 * m + 360) % 360;
      expected = String(Math.min(angle, 360 - angle));
    } else if (q.skill === 'Calendar shift') {
      const [, date] = q.prompt.match(/\d{4}-\d{2}-\d{2}/g);
      expected = new Date(date + 'T00:00:00Z').toLocaleDateString('en-US', {
        weekday: 'long',
        timeZone: 'UTC',
      });
    } else if (q.skill === 'Truth count') {
      const [intro, ...claims] = q.prompt.split('\n');
      const target = +intro.match(/Exactly (\d+) of/)[1];
      const valid = claims
        .map((c) => c.split(':')[0])
        .filter(
          (name) =>
            claims.filter((c) => {
              const claim = c.split(': ')[1];
              const mentioned = claim.match(/\b[A-Z][a-z]+\b/g).includes(name);
              return /neither|not /.test(claim) ? !mentioned : mentioned;
            }).length === target,
        );
      assert.equal(valid.length, 1);
      expected = valid[0];
    } else if (q.skill === 'Digit shift') {
      const [text, digits] = q.prompt.split('\n'),
        [rotate, position] = text.match(/\d+/g).map(Number);
      const transform = (x) => Number(x.repeat(2).slice(rotate, rotate + 3));
      expected = digits
        .trim()
        .split(/\s+/)
        .sort((x, y) => transform(x) - transform(y))[position - 1];
    } else continue;
    count++;
    assert.equal(q.answer, expected, q.id);
  }
  assert.ok(count >= 140);
});

test('All forms restore in order, preserve deadlines and use +1/0 scoring', () => {
  for (const p of papers) {
    const [a, b] = p.questions;
    const answers = { [a.id]: a.answer, [b.id]: b.options.find((x) => x !== b.answer) };
    const d = {
      schema: 1,
      kind: 'cet',
      id: p.mode,
      mode: p.mode,
      chapter: '',
      tag: false,
      questions: questionRefs(p.questions),
      answers,
      index: 2,
      elapsed: 12000,
      savedAt: 12000,
      deadline: p.minutes * 60000,
      duration: p.minutes * 60,
      reused: 0,
      scratch: {},
      times: {},
      marked: {},
      guesses: { [a.id]: true },
    };
    assert.deepEqual(resolveCheckpoint(d, bank), p.questions);
    assert.equal(checkpointStatus(d, bank, new Set(), d.deadline - 1), 'ready');
    assert.equal(checkpointStatus(d, bank, new Set(), d.deadline), 'expired');
    assert.deepEqual(sectionScore(p.questions, answers), {
      correct: 1,
      attempted: 2,
      wrong: 1,
      skipped: 58,
      total: 60,
    });
    assert.equal(
      sectionScore(p.questions, Object.fromEntries(p.questions.map((q) => [q.id, q.answer]))).correct,
      60,
    );
  }
});
