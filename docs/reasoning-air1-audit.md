# LR + AR AIR 1 coverage audit

Official 2027: LR 60; AR 10; total 150; 120 minutes; five options; no negative marking. Official source: https://cetcell.mahacet.org/wp-content/uploads/2026/11/Cet_2027_28.pdf (page 2). These are broad official domains, not an exhaustive official chapter list.

## Delivered in this commit
- All nine existing AR chapters registered, with 27 introductory concept entries, worked examples, variants and recall. Figure Classification distinguishes AR from verbal Classification.
- 207 original timed AR questions; 48 additional LR items (24 conditional selection and 24 multiple-solution scheduling). Offline deterministic source, stable IDs and normal practice / CET test integration. Grid and symbol figures use existing visual UI, including stacked grid-shaped answer options. Difficulty labels are provisional, and variants sharing a rule are not independent difficulty calibration.
- Structural validation and independent subset and schedule enumeration test supplied. No official PYQ import, external educator review or population calibration claimed.

## Remaining AIR 1 expansion (targets, not official weights)
LR: verify every concept has at least 10 fresh non-template questions. Prioritize linear, circular, parallel-row, square and mixed-facing seats; multi-variable floors, boxes, scheduling, ranking and matching; branching and non-unique solutions; conditional selection and allocation; machine input-output; advanced syllogism, assumptions, conclusions, arguments, cause-effect, critical reasoning; data sufficiency, routes, tournaments, Venn, formal logic; speed drills for all foundation chapters. Aim for 60/60 in 44 minutes across unseen sectionals.
AR: expand to unlabeled and multi-rule series, missing/wrong figure, figure analogy, odd figure, horizontal/vertical/diagonal reflection, paper folding/cutting, hidden figures and rotated motifs, cube nets and arbitrary dice views, complex overlapping figure counting, 2×2 and 3×3 matrices, figure completion, pattern assembly, rotations/translations, fill/count changes, overlays and multiple simultaneous rules. Add vector-drawn options, complex freeform figures, visual accessibility, distractor audits and unseen 10-question sectionals (7-minute training budget). Aim for 10/10. Use original or licensed questions; record PYQ source/slot and independently verify keys before calling them PYQs.

## Release gates
Test every generated key with an independent solver or reviewer, review ambiguity and figure legibility, enforce five distinct options and stable IDs, test chapter filters and exam selection, use fresh first-attempt accuracy and time, and review wrong/slow/skipped items. Aim for repeated perfect unseen sectionals, not a rank guarantee. No educator review or app build was performed by the authoring connector.

## Advanced AR batch
- Eight new concepts (four figure series and four matrix), each with 12 timed items and four separate lesson exercises: 96 new MCQs, 32 lesson exercises. Total AR timed bank: 303. Vector-rendered 4×4 panel grids with missing-cell placeholders, accessible labels and five choices. Rule families are stated to avoid mathematically underdetermined puzzles; further exam-like unlabeled patterns and educator review remain necessary.
- Independent coordinate-transform and Boolean-overlay tests verify the keys and unique possible answers for the new timed items. A 30-sectional non-overlap check verifies the available inventory, not official exam equivalence.

## Advanced spatial batch
12 concepts, 144 timed MCQs, 48 lesson exercises. Added Figure Completion and Pattern Assembly as internal chapters. Total 447 timed AR items across 11 chapters. Independent inverse-fold and motif/reconstruction solvers check keys; 44 disjoint 10-question sectionals supported. Responsive panels support varying grid sizes. Freeform geometric figures, actual PYQs and independent educator review remain outstanding.

## Advanced cubes, dice and counting figures
13 new concepts, 156 timed items (84 cube/dice, 72 counting) and 52 lesson exercises. Total 603 timed AR questions. Vector dice, cube nets, cuboid schematics and sparse/crossed lattices. Integer lattice corner restriction excludes half-cell crossings; broader freeform figures remain outstanding. Independent boundary polynomial, orientation, net and perimeter verification passed for timed keys. Provisional difficulty and independent educator review remain.

## Advanced figure transformations
15 concepts, 180 timed items (60 each in figure analogy, figure classification, mirror/water images), 60 lesson exercises. Total 783 timed AR items. Shared vector renderer draws symbols, arrows and fixed block glyphs in questions, options and answer comparisons; no font-dependent reflection. Independent coordinate and classification checks validate the timed keys. The compound-rule families are specified, so unrestricted pattern inference, freeform figures and independent educator/PYQ review remain outstanding. 78 disjoint sectional capacity.

## Unlabelled mixed AR batch
10 concepts, 200 timed MCQs and 40 lesson exercises; 983 total AR timed items. Unlabelled series, analogy, matrices and classification are checked for unique keys within finite tested rule families (not all conceivable mathematical rules). Freeform triangles and squares include all line intersections, including fractional-coordinate corners. Geometry solver uses actual segments and an independent intersection/straight-path verifier. New strict unseen advanced sectional selects one question from each of ten concepts in seven minutes and stops if any concept pool is exhausted; 20 disjoint balanced tests from an untouched bank. Review now re-renders question diagrams. Independent educator/PYQ review and broader pattern families remain outstanding.

## Multi-object visual mastery and speed batch
10 concepts, 200 timed items, 40 lesson exercises. Total 1,183 timed AR questions. Orbit renderer: eight positions, sizes, shading, arrows, nested and overlapping shapes. Independent checks verify keys and option encoding. Five-concept speed drill: 125-second shared timer, 20 non-overlapping five-question drills from untouched pools. Timing and difficulty provisional. Batch 6 restored on current main after PR #6 merged before its commit reached the PR.

## Final AR inventory expansion
13 concepts, 317 timed questions and 52 lesson exercises. Total 1,500 timed items across 11 internal chapters. Dual-rule matrices, reverse folds, motif location/counts under dihedral transforms, diagonal arrows, invariant exceptions, unknown orientation assembly, overlay transformation and dice adjacency. Independent key/option checks; 150 disjoint sectional inventory test. Prior orbit JSX syntax fixed separately. Original generated practice, not verified official PYQs; empirical difficulty, human review, browser visual validation pending.

## Advanced LR seating batch
7 concepts, 56 timed shared-stimulus sets, 280 five-option MCQs and 28 separate lesson exercises. Double rows, mixed-facing circle, concentric circles, rectangle/square perimeter, colour attributes, and conditional constraints. Independent occupant-order enumeration verifies every set has a single solution, conditional sets require the conditional clues, and all keys agree. New scratch/solved diagram renderer. Original generated practice; educator review, difficulty and browser layout validation pending.

## Advanced linked-category logical puzzles
8 concepts, 64 shared-stimulus timed sets, 320 MCQs, 32 separate lesson exercises. Six positions, six people, two linked all-different attribute categories; floor/flat, stack, day, month/year, profession/city, comparative rank, conditional distribution and linked attributes. Sequentially solvable category anchors connect prior categories; independent exhaustive checks verify unique category mappings and answer keys, including essential XOR conditions. Interactive scratch and solved tables. Legacy LR quality test updated to include generated modules rather than attempting to read undefined JSON. Original generated content; empirical difficulty and educator/browser review remain pending.

## Advanced machine input-output
8 concepts, 64 shared sets, 320 timed MCQs and 32 distinct lesson exercises. Single/double-end selection, word order, mixed word-number ordering, digit sum, alternating arithmetic, inverse cyclic transforms and mixed permutations. Existing interactive logic table renders input, intermediate and complete solved rows. All six transitions per timed set and all answer keys independently checked; reverse steps independently reconstructed. Rules explicitly supplied; unlabelled rule inference is a remaining enhancement. Legacy quality audit now checks actual registered inventory and every generated concept rather than a stale fixed count.

## Advanced syllogism and inequality mastery
10 concepts, 300 original timed MCQs and 40 lesson exercises. Categorical logic uses universal restrictions and existential witnesses without existential import. Independent region checks and ordered partitions verify all timed keys. Reverse and missing relationships require unique consistent choices. Renamed seating mastery IDs LR11-4-* and machine mastery IDs LR13-3-* to resolve collisions with existing foundation concepts; question IDs unchanged. Difficulty and educator review provisional.

## Advanced critical and verbal reasoning
11 concepts across six chapters, 66 individually authored original timed MCQs and 44 separate lesson exercises (110 distinct scenarios). Bounded inference, necessary assumptions, strong arguments, proportionate action, causal confounding, strengthen/weaken, sufficient premises, paradoxes, evaluation, logical flaws. Five distinct options and item-specific rationale. Structural tests verify uniqueness and coverage, not independently adjudicated natural-language correctness. Difficulty and distractor calibration provisional; educator review pending. Foundational verbal coverage test limited to original foundation IDs.

## Advanced data sufficiency and Venn diagrams
12 concepts, 304 timed questions (264 standalone plus eight five-question survey sets), 48 lesson exercises. Bounded integer DS includes two/three statements, yes/no, redundancy and contradictions. Independent enumeration verifies answer uniqueness, not variable uniqueness. Two-set bounds and inclusive three/four-set counts independently checked by feasible intersection enumeration and inclusion–exclusion inversion. Interactive two/three-set scratch board and four-set exclusive-region tables. Original practice; browser review, educator review and empirical timing/difficulty pending.

## Advanced selection, tournaments and networks
14 concepts, 352 timed MCQs (312 standalone and eight five-question league sets), 56 lesson exercises. Team quotas, conditional selections, labelled room capacities; league fixtures, knockout byes, tie-breaks, missing results and table interpretation; weighted shortest paths, forbidden nodes, directed path counting and bridges. Independent combinations, recursive result search, Floyd–Warshall and topological path counting validate all timed keys. Interactive edge marking with accessible edge list and total marked cost, existing scratch tables. Original generated content; difficulty, educator and browser review pending.

## Advanced family, direction, ranking and binary reasoning
13 concepts, 312 timed MCQs and 52 separate lesson exercises. Family parent links and coded relations, multiple turns, displacement and idealized shadows, rank exchanges and partial orders, five-person truth assignments and forced types across multiple models. Independent ancestry, coordinate, topological-order and truth enumeration checks. Compass and family-tree convention diagrams with editable scratch tables; not a full interactive family-tree editor. Original generated practice; difficulty, browser and educator review pending.

## Advanced pattern recognition
17 concepts, 408 original timed MCQs and 68 separate lesson exercises across Series, Coding-Decoding, Analogy and Classification. Third differences, interleaved quadratics, alternating transformations, incorrect terms, layered alphanumeric progressions, conditional and progressive shifts, variable matrix codes, inverse decoding, numeric/digit and letter analogies, invariant classification. Independent finite-difference, inverse-transform and candidate checks validate timed keys. Explicit rule families reduce ambiguity, but unrestricted pattern discovery and empirical timing remain future work. Existing logic tables reused for working and coding squares. Educator review pending.
