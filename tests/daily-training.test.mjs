import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';

let app, d, c, v, held;
before(async () => {
  app = await createServer({
    configFile: false,
    server: { middlewareMode: true, hmr: false, watch: null },
    appType: 'custom',
  });
  const load = (path) => app.ssrLoadModule('/src/content/' + path + '.ts');
  c = await load('calculation-practice');
  v = await load('vocab-practice');
  d = await load('daily-training');
  held = (await load('mock-series-bank')).reservedMockIds();
});
after(() => app?.close());
function valid(q) {
  assert.ok(q.prompt?.trim() && !q.prompt.includes('undefined'), q.id);
  assert.ok(q.options.length >= 3, q.id);
  assert.equal(new Set(q.options).size, q.options.length, q.id);
  assert.equal(q.options.filter((o) => o === q.answer).length, 1, q.id);
  assert.ok(q.explanation || q.solution || q.hintBody, q.id);
}
test('Four calculation rounds cover all 15 skills with a single exact answer', () => {
  assert.equal(
    c.calculationRounds.reduce((a, b) => a + b.minutes, 0),
    30,
  );
  for (let i = 0; i < 60; i++) {
    const qs = c.calculationDay('day' + i).flat();
    assert.equal(qs.length, 120);
    assert.equal(new Set(qs.map((q) => q.prompt)).size, 120);
    assert.equal(new Set(qs.map((q) => q.skill)).size, 15);
    for (const q of qs) {
      assert.equal(q.options.filter((o) => c.checkAnswer(o, q)).length, 1, q.prompt);
      assert.ok(c.checkAnswer(q.answer, q), q.prompt);
    }
  }
  assert.equal(c.checkAnswer('72/91', { numericValue: 73 / 91 }), false);
  assert.equal(c.checkAnswer('6/8', { numericValue: 0.75 }), true);
});
test('Vocabulary balances all skills, counts separate goals and excludes quarantined items', () => {
  assert.equal(v.vocabProgress({ newWords: 0, revisions: 0, mcqs: 90 }), 20);
  for (let i = 0; i < 28; i++) {
    const a = v.generateVocabSession({
      skill: 'mix',
      difficulty: 'medium',
      count: 20,
      seed: 'daily-vocab-' + i,
    });
    assert.equal(a.length, 20);
    assert.equal(new Set(a.map((x) => x.term.toLowerCase())).size, 20);
    assert.equal(new Set(a.map((x) => x.skill)).size, 11);
    assert.ok(a.every((q) => q.pyqStatus !== 'quarantined'));
  }
  for (const q of v.vocabDeck()) valid(q);
});
test('Daily verbal proportions and actual level match, with numbered mock questions withheld', () => {
  const bank = d.verbalPool('mix', 'All');
  assert.equal(bank.length, d.VERBAL_TOTAL_QUESTIONS);
  for (const q of bank) {
    valid(q);
    assert.ok(!held.has(q.id.replace(/^pair-/, '')));
  }
  for (let i = 1; i <= 28; i++) {
    const date = '2026-12-' + String(i).padStart(2, '0');
    const a = d.generateVerbalSession('mix', 30, 'daily-verbal-mix-' + date);
    assert.equal(new Set(a.map((x) => x.prompt)).size, 30);
    assert.ok(a.every((x) => x.difficulty !== 'Easy'));
    for (const s of d.VERBAL_SKILLS.filter((s) => s.id !== 'mix'))
      assert.equal(a.filter((x) => x.skill === s.id).length, s.dailyQ, s.id);
  }
  for (const level of ['Easy', 'Medium', 'Hard'])
    assert.ok(d.generateVerbalSession('mix', 30, 'sample', level).every((q) => q.difficulty === level));
});
test('RC rotation holds three real tiers steady, protects full papers and avoids repeats for a week', () => {
  const library = d.unlockedReadings(),
    previous = [];
  for (const p of library) {
    assert.ok(p.questions.length >= 4);
    for (const q of p.questions) {
      assert.ok(!held.has(q.id));
      valid(q);
    }
  }
  for (let i = 0; i < 7; i++) {
    const seed = 'day' + i;
    const slots = d.getDailyRcTiers(seed, previous, library);
    const ids = slots.map((x) => x.passage.id);
    assert.deepEqual(
      slots.map((x) => x.passage.difficulty),
      ['Easy', 'Medium', 'Hard'],
    );
    assert.deepEqual(
      d.getDailyRcTiers(seed, previous.concat(ids[0]), library, ids).map((x) => x.passage.id),
      ids,
    );
    previous.push(...ids);
  }
  assert.equal(new Set(previous).size, 21);
  assert.equal(
    d.unlockedReadings(Object.fromEntries([...held].map((id) => [id, 'seen']))).length,
    d.RC_PASSAGES.length,
  );
});
test('All reasoning and visual modes generate distinct, on-topic and reproducible sets', () => {
  for (const [skills, gen, count] of [
    [d.REASONING_SKILLS, d.generateReasoningSession, 40],
    [d.ABSTRACT_SKILLS, d.generateAbstractSession, 20],
  ]) {
    for (const s of skills)
      for (let i = 1; i <= 8; i++) {
        const a = gen(s.id, 40, 'seed' + i);
        assert.equal(a.length, 40, s.id);
        assert.equal(new Set(a.map((x) => JSON.stringify([x.prompt, x.svgSpec]))).size, a.length, s.id);
        for (const q of a) {
          valid(q);
          if (s.id !== 'mix') assert.equal(s.id, q.skill);
          if (q.svgSpec) {
            const { options, kind, shapes } = q.svgSpec;
            assert.equal(new Set(Object.values(options).map((v) => JSON.stringify(v))).size, 5);
            assert.ok(options[q.answer]);
            if (kind === 'matrix') assert.equal(shapes.length, 8);
            if (kind === 'classification') {
              const flags = Object.entries(options)
                .filter(([k]) => k !== q.answer)
                .map(([, v]) => v.solid === (v.dots % 2 === 0));
              assert.ok(flags.every((f) => f === flags[0]));
              const odd = options[q.answer];
              assert.notEqual(flags[0], odd.solid === (odd.dots % 2 === 0));
            }
          }
        }
      }
    const a = gen('mix', count, 'fixed');
    assert.deepEqual(a, gen('mix', count, 'fixed'));
    assert.equal(new Set(a.map((q) => q.skill)).size, skills.length - 1);
  }
});
