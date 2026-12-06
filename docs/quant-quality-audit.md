# Quant quality audit — Phase 2, inventory and integrity

Scope: registered ordinary Quant practice banks on `feat/quant-arithmetic-foundations`, baseline `0dc9367b54799644304d42dc646778f8f51bf199`. No main merge.

| Chapter | Actual | Target | Gap | Observed concept IDs below 10 |
|---|---:|---:|---:|---:|
| Arithmetic | 408 | 2040 | 1632 | 204 |
| Number Systems | 888 | 1000 | 112 | 12 |
| Algebra | 1500 | 1500 | 0 | 0 |
| Data Interpretation | 680 | 680 | 0 | 0 |
| Geometry | 800 | 800 | 0 | 0 |
| Mensuration | 400 | 400 | 0 | 0 |
| Modern Mathematics | 540 | 540 | 0 | 0 |
| Total | 5216 | 6960 | 1744 | 216 |

120 additional DI holdout questions are excluded from ordinary practice. 1,704 questions are needed to raise already-observed under-covered concept IDs to ten each (Arithmetic 1,632; Number Systems 72). Number Systems has a further 40-question difference between that minimum and its configured target. The complete lesson-to-bank audit may reveal additional gaps. These are structural inventory counts, not verified mastery or rank readiness.

## Defect repaired
Composite mensuration had 100 string-valued `expected` timings and ten string-valued lesson `seconds`, caused by shifted shortcut/trap fields. Corrected timing values (40–60 s), shortcuts, traps and ten worked-visual warnings without changing IDs or answer keys. All other ordinary banks passed the inspected five-option, distinct textual-option, keyed-answer, nonempty prompt/solution and positive timing checks; no within-chapter duplicate question IDs found. This does not validate mathematical answers or semantics.

## Reproducible checks
Run `node scripts/audit-quant-content.mjs` for full lesson-to-bank mapping, registered IDs, timing, options, set references, source-tagging and coverage. `--strict-coverage` also exits nonzero for coverage gaps. Run `npm test` (includes new structural integrity regression), then `npm run build`. The complete audit script and regression suite have not yet been executed on a checked-out repository; connector call limits prevented the full lesson scan. No push workflow run was returned for the baseline commit.

## Next work
1. Run full structural audit and build; repair any reported defects.
2. Expand Arithmetic from 408 to 2,040, prioritising distinct problem structures and checked answers. Expand Number Systems to 1,000.
3. Review answer explanations, diagrams, source rights and distractors; independently calibrate unseen items and sectional performance.
4. Verify offline browser/desktop workflow and only then consider merge.

## Speed Maths expansion — follow-up
Added 64 original timed MCQs to the eight Speed Maths and Simplification concepts, preserving the existing 16. Each now has ten questions. Generation-time arithmetic checks passed for all 64 additions; dedicated reference inputs and a regression test were committed. The ordinary Quant inventory is now 5,280/6,960; Arithmetic is 472/2,040. Remaining target gap: 1,680 (Arithmetic 1,568; Number Systems 112). The earlier table remains the baseline snapshot. Full required-field/timing checks across all 59 lesson parts (692 concepts) found no further malformed fields or within-chapter duplicate module/concept IDs after the composite mensuration repair. Full cross-reference audit, repository test/build execution, difficulty review and offline/browser tests remain pending. Next expansion: Percentages, seven concepts, 56 new items to reach ten per concept.

## Percentages expansion
Added 56 original MCQs across seven concepts, retaining 14 existing questions. Each concept now has ten timed questions. All 56 generation-time numerical checks passed. Includes reverse percentages, successive changes, percentage points, relative change, and expenditure with changing budgets. Ordinary Quant inventory 5,336/6,960; Arithmetic 528/2,040. Remaining gap 1,624. Regression test committed, not executed. Difficulty labels provisional. Next: Ratio and Proportion, 14 concepts, 112 new questions.

## Ratio and Proportion expansion
Added 112 original timed MCQs across 14 concepts, retaining 28 existing items. Each concept now has ten timed questions. All 112 generation-time reference calculations passed; question IDs and exact stems unique within this part including lesson examples. Includes unit conversion, equivalent ratios, cross-products, division, linked ratios, direct/inverse/compound proportion, equal additions, savings and capital-time partnership. Many items share generated structures; labels and distractors need qualitative review. Regression test committed but not run. Ordinary inventory 5,448/6,960; Arithmetic 640/2,040; remaining overall gap 1,512. Next: Averages, 16 concepts, 128 new questions.

## Averages expansion
Added 128 original timed MCQs across 16 concepts, retaining 32 existing questions. Ten questions per concept. All 128 generation-time reference checks passed after correcting the reverse equal-distance speed reference formula before saving. Exact stems unique within this part including lesson examples. Covers total and missing observations, arithmetic progressions, assumed mean, membership changes and corrections, weighted/combined averages, missing group means and sizes, equal/unequal distance speed, required runs and age changes. Generated structures and difficulty labels need qualitative review. Dedicated regression test committed, not executed. Ordinary inventory 5,576/6,960; Arithmetic 768/2,040; remaining gap 1,384. Next: Profit, Loss and Discount, 18 concepts, 144 new questions.

## Profit, Loss and Discount expansion
Added 144 original timed MCQs across 18 concepts, retaining 36 existing questions. Ten per concept. All 144 generation-time reference calculations passed, with unique exact stems within the part including lesson examples, five distinct options and numeric timings. Includes reverse cost and marked prices, successive discounts, target-profit markup and discount, equal-cost and equal-selling-price cases, weighted profit, short-weight calculations, overheads and profit margin. Generated structures, rounding conventions and provisional distractor difficulty require qualitative review. Dedicated regression test committed, not executed. Ordinary inventory 5,720/6,960; Arithmetic 912/2,040; remaining gap 1,240. Next: Simple and Compound Interest, 19 concepts, 152 new questions.

## Simple and Compound Interest expansion
Added 152 original timed MCQs across 19 concepts, retaining 38 existing questions. Ten per concept. All 152 generation-time calculation comparisons passed after fixing the initial numeric conversion error before saving. Includes reverse SI/CI, differences between SI and CI, fractional years, half-yearly/quarterly compounding, effective rates, variable rates, depreciation, instalments and split principal. Unique exact stems within this part including lesson examples. Generated templates and provisional difficulty labels require qualitative review. Regression test committed, not executed. Ordinary inventory 5,872/6,960; Arithmetic 1,064/2,040; remaining gap 1,088. Next: Mixture and Alligation, 18 concepts, 144 new questions.

## Mixture and Alligation expansion
Added 144 original timed MCQs across 18 concepts, retaining 36 existing questions. Ten per concept. All 144 generation-time reference calculations passed, including iterative component subtraction for repeated replacements. Unique exact stems within this part including lesson examples. Covers concentration, weighted price, forward/reverse alligation, dilution, pure-component addition, evaporation, withdrawals, equal/unequal replacements, three-ingredient mixtures and target profit. Generated patterns (including fixed replacement/dilution ratios), rounding and distractors require qualitative review and difficulty calibration. Dedicated regression test committed, not executed. Ordinary inventory 6,016/6,960; Arithmetic 1,208/2,040; remaining target gap 944. Next: Problems on Ages, 16 concepts, 128 new questions.

## Problems on Ages expansion
Added 128 original timed MCQs across 16 concepts, retaining 32 existing questions. Ten per concept. All 128 generation-time reference calculations passed, including bounded integer enumeration for two dated ratios. Duplicate-stem overlap between ratio concepts was corrected before saving; exact stems unique within this part including lesson examples. Covers time shifts, invariant differences, sums, dated ratios, parent-child and milestone ages, three-person equations, newborn and group replacement. Generated structures and provisional distractors/difficulty labels require qualitative review. Dedicated regression test committed, not executed. Ordinary inventory 6,144/6,960; Arithmetic 1,336/2,040; remaining target gap 816. Next: Time and Work, 20 concepts, 160 new questions.

## Time and Work expansion
Added 160 original timed MCQs across 20 concepts, retaining 40 existing questions. Ten per concept. All 160 generation-time reference calculations passed, including day-by-day schedule simulation for alternating workers, rotating schedules and rest periods. Covers rate, LCM, efficiency, pairwise rates, staged work, worker-hours, workforce changes, wages and fractional jobs. Generated patterns, rounding conventions, distractors and provisional difficulty labels require qualitative review. Dedicated regression test committed, not executed. Ordinary inventory 6,304/6,960; Arithmetic 1,496/2,040; remaining target gap 656. Next: Pipes and Cisterns, 16 concepts, 128 new questions.

## Pipes and Cisterns expansion
Added 128 original timed MCQs across 16 concepts, retaining 32 existing questions. Ten per concept. All 128 generation-time reference calculations passed, including shift-by-shift simulations for alternating inlets and alternating inlet/outlet cycles that stop as soon as the tank fills. Covers capacity, net flow, unknown rates, leaks, staged operations, partial filling, unit conversions and variable flow. Unique exact stems within this part including lesson examples. Generated templates, rounding and distractor difficulty need qualitative review. Dedicated regression test committed, not executed. Ordinary inventory 6,432/6,960; Arithmetic 1,624/2,040; remaining target gap 528. Next: Time, Speed and Distance, 20 concepts, 160 new questions.

## Time, Speed and Distance expansion
Added 160 original timed MCQs across 20 concepts, retaining 40 existing questions. Ten per concept. All 160 generation-time reference calculations passed, including lap-time enumeration for simultaneous return to the starting point. Covers speed conversions, fixed-distance inverse proportion, early/late arrivals, average speed with stoppages, relative motion, pursuit, meeting points, races and circular tracks. Exact stems unique within this part including lesson examples. Generated templates, rounding and difficulty labels require qualitative review. Dedicated regression test committed, not executed. Ordinary inventory 6,592/6,960; Arithmetic 1,784/2,040; remaining target gap 368. Next: Trains, 16 concepts, 128 new questions.

## Trains expansion
Added 128 original timed MCQs across 16 concepts, retaining 32 existing questions. Ten per concept. All 128 generation-time reference calculations passed; exact stems unique within the part including lesson examples. Covers point and platform crossings, relative motion, passenger observations, inverse speed and length, initial gaps, tunnels, successive structures and fixed observers. Generated structures, distractors and provisional difficulty labels require qualitative review. Dedicated regression test committed, not executed. Ordinary inventory 6,720/6,960; Arithmetic 1,912/2,040; remaining target gap 240. Next: Boats and Streams, 16 concepts, 128 new questions.

## Boats and Streams expansion
Added 128 original timed MCQs across 16 concepts, retaining 32 existing questions. Ten per concept. All 128 generation-time reference calculations passed, including relative-position calculation for dropped objects and turning boats. Covers upstream/downstream motion, inverse speeds, round-trip distances and times, raft drift, meeting boats, overtaking and changing currents. Exact stems unique within this part including lesson examples. Generated templates, rounding and distractor difficulty require qualitative review. Dedicated regression test committed, not executed.

Arithmetic inventory target reached: 2,040 questions across 204 concepts, 13/13 parts expanded. Ordinary Quant inventory 6,848/6,960; remaining target gap 112, all in Number Systems. Next: identify 12 under-covered Number Systems concepts and add 72 questions to reach ten per concept, then add 40 varied mixed/advanced questions to reach 1,000. Count completion is not mastery or independently calibrated examination readiness.

## Final Number Systems expansion
Added 72 original questions to 12 foundations concepts (four to ten questions each, 48 to 120) and 40 additional mixed questions across ten advanced concepts (140 to 180 in the mixed bank). All 112 generation-time reference checks passed, including integer enumeration, BigInt factorial/power calculations, divisibility and restricted divisor checks. Number Systems target 1,000/1,000 across 96 concepts. Ordinary Quant inventory now 6,960/6,960 across 692 concepts, plus 120 separate DI holdout questions. This is the planned inventory milestone, not verified exam readiness. Fixed audit script filter to avoid treating Modern Mathematics set-theory lessons as DI data sets. Two additional regression tests committed, not executed. Qualitative question review remains necessary; templates recur and some distractors are generic. Next: run full strict-coverage audit, all regression tests, TypeScript/build checks, offline/browser validation, then resolve defects and calibrate genuinely fresh mixed tests and official PYQs.
