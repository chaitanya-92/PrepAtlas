import { test } from 'node:test';
import assert from 'node:assert/strict';
import forms from '../src/content/sectional-forms.json' with { type: 'json' };
import { clozeGroups } from '../src/content/varc/sectional-cloze.mjs';

for (const [name, papers] of Object.entries(forms))
  test(name + ' has 40 distinct 40-question forms', () => {
    assert.equal(papers.length, 40);
    for (const ids of papers) assert.equal(ids.length, 40);
    assert.equal(new Set(papers.flat()).size, 1600);
  });
test('Cloze passages stay together and each blank has five choices with a key', () => {
  assert.equal(clozeGroups.length, 27);
  for (const group of clozeGroups) {
    const paper = forms.VARC.findIndex((ids) => ids.includes(group[0].id));
    assert.ok(paper >= 0);
    const ids = forms.VARC[paper],
      start = ids.indexOf(group[0].id);
    assert.deepEqual(
      ids.slice(start, start + 3),
      group.map((q) => q.id),
    );
    group.forEach((q) => {
      assert.equal(new Set(q.options).size, 5);
      assert.ok(q.options.includes(q.answer));
      assert.equal(q.passage.split('_____').length, 4);
      assert.ok(q.solution.length > 15);
    });
  }
});
