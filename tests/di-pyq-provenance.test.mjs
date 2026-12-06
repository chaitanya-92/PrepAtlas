// Phase 6.6: provenance and source-link regression checks, not official-key certification.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const registry=JSON.parse(readFileSync(new URL('../src/content/quant/di-pyq-sources.json',import.meta.url),'utf8'));
const baseline={
  "di-pyq-2025-s1-11": [
    "apti-2025-qa1",
    2025,
    "provider-labelled slot 1",
    11,
    "A",
    "reference-agrees",
    "https://www.apti4all.com/cat-mba/previous-year-papers/mah-cet/mah-cet-2025-qa-slot-1",
    "Quantitative Aptitude",
    "Row totals: highest 478."
  ],
  "di-pyq-2025-s1-12": [
    "apti-2025-qa1",
    2025,
    "provider-labelled slot 1",
    12,
    "E",
    "reference-agrees",
    "https://www.apti4all.com/cat-mba/previous-year-papers/mah-cet/mah-cet-2025-qa-slot-1",
    "Quantitative Aptitude",
    "465 minus 455 = 10."
  ],
  "di-pyq-2025-s1-13": [
    "apti-2025-qa1",
    2025,
    "provider-labelled slot 1",
    13,
    "E",
    "disputed",
    "https://www.apti4all.com/cat-mba/previous-year-papers/mah-cet/mah-cet-2025-qa-slot-1",
    "Quantitative Aptitude",
    "40 × 200 / 120 = 66 2/3; no exact option."
  ],
  "di-pyq-2025-s1-21": [
    "apti-2025-qa1",
    2025,
    "provider-labelled slot 1",
    21,
    "D",
    "reference-agrees",
    "https://www.apti4all.com/cat-mba/previous-year-papers/mah-cet/mah-cet-2025-qa-slot-1",
    "Quantitative Aptitude",
    "Statement totals A–E: 420, 240, 705, 315, 645; only B and C true."
  ],
  "di-pyq-2025-s1-23": [
    "apti-2025-qa1",
    2025,
    "provider-labelled slot 1",
    23,
    "B",
    "reference-agrees",
    "https://www.apti4all.com/cat-mba/previous-year-papers/mah-cet/mah-cet-2025-qa-slot-1",
    "Quantitative Aptitude",
    "(0.12×5/8+0.21×3/7)/0.19×100 ≈ 86.84%."
  ],
  "di-pyq-2025-s1-24": [
    "apti-2025-qa1",
    2025,
    "provider-labelled slot 1",
    24,
    "A",
    "reference-agrees",
    "https://www.apti4all.com/cat-mba/previous-year-papers/mah-cet/mah-cet-2025-qa-slot-1",
    "Quantitative Aptitude",
    "6000000×(0.12×3/8+0.21×4/7−0.19×3/8)=562500; nearest 560000."
  ],
  "di-pyq-2025-s2-31": [
    "cetking-2025-s2-31-33",
    2025,
    "provider-labelled slot 2 LR",
    31,
    "D",
    "reference-agrees",
    "https://cetking.com/mba-cet-2025-slot-2-q31-33-automobiles-are-the-most-preferred-mode/",
    "Logical Reasoning",
    "Independent split gives 1400 and 600, ratio 7:3."
  ],
  "di-pyq-2025-s2-32": [
    "cetking-2025-s2-31-33",
    2025,
    "provider-labelled slot 2 LR",
    32,
    "A",
    "reference-agrees",
    "https://cetking.com/mba-cet-2025-slot-2-q31-33-automobiles-are-the-most-preferred-mode/",
    "Logical Reasoning",
    "Independent split gives 1000 minus 450 = 550."
  ],
  "di-pyq-2025-s2-33": [
    "cetking-2025-s2-31-33",
    2025,
    "provider-labelled slot 2 LR",
    33,
    "C",
    "reference-agrees",
    "https://cetking.com/mba-cet-2025-slot-2-q31-33-automobiles-are-the-most-preferred-mode/",
    "Logical Reasoning",
    "For electric cars specifically, the complementary share gives 220."
  ],
  "di-pyq-2025-s2-34": [
    "cetking-2025-s2-34-37",
    2025,
    "provider-labelled slot 2 LR",
    34,
    "C",
    "reference-agrees",
    "https://cetking.com/mba-cet-2025-slot-2-q34-37-a-survey-was-conducted-about-the/",
    "Logical Reasoning",
    "Holding total population constant, the revised share gives 67,200."
  ],
  "di-pyq-2025-s2-35": [
    "cetking-2025-s2-34-37",
    2025,
    "provider-labelled slot 2 LR",
    35,
    "B",
    "reference-agrees",
    "https://cetking.com/mba-cet-2025-slot-2-q34-37-a-survey-was-conducted-about-the/",
    "Logical Reasoning",
    "Combined subgroup counts give 92,160."
  ],
  "di-pyq-2025-s2-36": [
    "cetking-2025-s2-34-37",
    2025,
    "provider-labelled slot 2 LR",
    36,
    "C",
    "reference-agrees",
    "https://cetking.com/mba-cet-2025-slot-2-q34-37-a-survey-was-conducted-about-the/",
    "Logical Reasoning",
    "Simplify 52:48 by four."
  ],
  "di-pyq-2025-s2-37": [
    "cetking-2025-s2-34-37",
    2025,
    "provider-labelled slot 2 LR",
    37,
    "E",
    "reference-agrees",
    "https://cetking.com/mba-cet-2025-slot-2-q34-37-a-survey-was-conducted-about-the/",
    "Logical Reasoning",
    "The ratio is 12/13, approximately 92.3%."
  ],
  "di-pyq-2025-s2-63": [
    "cetking-2025-s2-63-64",
    2025,
    "provider-labelled slot 2 LR",
    63,
    "C",
    "reference-agrees",
    "https://cetking.com/mba-cet-2025-slot-2-q63-64-a-quick-survey-at-the-end/",
    "Logical Reasoning",
    "The happiness category fixes the common ratio unit at ten; two male subgroups total 20."
  ],
  "di-pyq-2025-s2-64": [
    "cetking-2025-s2-63-64",
    2025,
    "provider-labelled slot 2 LR",
    64,
    "A",
    "reference-agrees",
    "https://cetking.com/mba-cet-2025-slot-2-q63-64-a-quick-survey-at-the-end/",
    "Logical Reasoning",
    "First-time classification leaves five neutral female respondents, the unique minimum."
  ]
};
test('DI reported PYQs retain checked provenance and remain link-only',()=>{
 const {sources,items}=registry;
 assert.equal(new Set(sources.map(s=>s.id)).size,sources.length);
 assert.equal(new Set(items.map(i=>i.id)).size,items.length);
 for(const i of items){
  const s=sources.find(s=>s.id===i.sourceId);
  assert.ok(s&&s.kind==='reported-paper',i.id+' missing reported paper');
  assert.equal(i.url,s.url);assert.equal(new URL(i.url).protocol,'https:');
  assert.equal(i.reuse,'link-only');assert.equal(i.officialFinalKeyVerified,false);
  assert.match(i.key,/^[A-E]$/);assert.ok(['reference-agrees','disputed'].includes(i.status));
  assert.ok(!('prompt' in i)&&!('options' in i),i.id+' must not copy source question');
  if(baseline[i.id])assert.deepEqual([i.sourceId,i.year,i.shift,i.number,i.key,i.status,i.url,i.section,i.note],baseline[i.id],i.id+' re-review required');
 }
 for(const id of Object.keys(baseline))assert.ok(items.some(i=>i.id===id),id+' missing reference');
 const eligible=items.filter(i=>i.status==='reference-agrees'&&i.reuse==='link-only'&&/^[A-E]$/.test(i.key));
 assert.ok(eligible.length>=14);
 assert.ok(!eligible.some(i=>i.id==='di-pyq-2025-s1-13'));
 assert.equal(registry.calibration.historicalOnly,true);
});
test('linked practice mapper uses source-specific labels and excludes disputed questions',()=>{
 const src=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 const mapper=src.split('\n').find(l=>l.startsWith('export const diLinkedPYQs:'));
 assert.ok(mapper?.includes("i.status==='reference-agrees'"));
 assert.ok(mapper?.includes("i.reuse==='link-only'"));
 assert.ok(mapper?.includes('i.year')&&mapper?.includes('i.shift')&&mapper?.includes('i.number'));
 assert.ok(!mapper?.includes('2025 QA slot 1 paper'));
});
