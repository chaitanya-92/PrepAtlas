# PrepAtlas

Desktop-first, local-first MAH MBA CET study workspace for the JBIMS goal. Midnight & Indigo design, original content drafts, no invented admission probabilities.

## Run locally
Node.js 22 recommended. 
```sh
npm install
npm run dev
```
Open http://127.0.0.1:5173. Run `npm test` and `npm run build` to check the project. Native development scaffold: install Rust and the OS prerequisites from https://v2.tauri.app/start/prerequisites/ then run `npm run desktop:dev`. Native bundling is disabled until installer assets and packaging are tested.

## Initial scope
- Dashboard with actual local progress, study timer and configurable exam date.
- Curriculum browser; 62 concise Number Series reference drafts across six modules. Other chapters are outlines only.
- Original 30-question training set, 12 easy / 12 medium / 6 hard, timed answers and post-submit solutions.
- Daily tasks, notes, print view, mistake log, scheduled revision and subtype analytics.
- Local webview/browser storage, JSON export. No account, cloud sync, AI API, real mock series or official exam prediction yet.

See docs/content-standard.md. Independent editorial review and native/browser build validation are pending. Do not label draft content as complete or official PYQs. The 99.99 percentile target is aspirational, not a guarantee.

## Expanded learning content
124 expanded concepts across Number Series, Alphabet Series and Alphanumeric Series. All three are selectable in the Series part navigator. Recall answers are stored locally separately from timed practice. Continuous Pattern Series remains pending. Full editorial verification and native smoke testing remain required.

## Logical Reasoning chapters 01–03
Series now contains all 151 planned concepts; Alphabet Test and Number Test each contain 16 proposed concepts. Shared navigation supports chapters, numbered parts, modules and concepts, with stable original IDs for saved progress. All 183 lessons include two worked examples and one recall check. This is an authored training curriculum pending independent educational review, not an official exhaustive exam syllabus. Full practice banks are still pending.

Chapter 04 — Missing Character: 24 authored lessons with 72 structured number/letter matrices and triangle, circle, square and cross exercises. Eight variants require recovering a missing input. All diagrams use the shared compact lesson UI. Independent editorial review remains pending.

Chapter 05 — Analogy: all 90 approved entries across six numbered parts, three worked examples per entry and recall assessment. The physical R.S. Aggarwal book tracker records exercise categories, user-entered pages, attempts, correct answers, time and review notes; it appears at the end of each part. Original educational material, no copied book exercises. Editorial review and full chapter practice bank remain pending.

Chapter 06 — Classification: 65 original concepts, 195 worked examples and 65 five-option recall questions across seven parts. The five core book question types are mapped to Parts 02–06. Foundation and mixed classification are PrepAtlas extensions; visual figure classification is reserved for Abstract Reasoning. Independent semantic review and a standalone practice bank are pending.

Chapter 07 — Coding-Decoding: 53 original concepts, 159 worked examples, 53 recall questions in eight book-aligned parts. Includes direct mappings, matrix coordinates, message intersections, conditional coding and inverse decoding. Compact lesson footer and shared dropdown motion updated; independent native visual verification and complete timed practice bank remain pending.

## Logical Reasoning curriculum coverage
All 30 planned LR chapters are registered in the learning navigator. Chapters 08–30 contain 171 original core concept lessons, 513 worked examples and 171 recall assessments. Including the earlier 415 entries, LR contains 586 concept entries. This is initial theory coverage across every planned chapter, not an independently reviewed exhaustive mastery course. Advanced multi-clue banks, fuller diagram coverage, exam-format tests and editorial verification are still needed. VARC is the next subject in the roadmap.

## Expanded LR practice
790 new five-option training questions across all 30 LR chapters, plus the original 30 Number Series MCQs. 46 four-question shared-stimulus sets (184 questions included in the 790), covering linear/circular seating, floor and attribute puzzles, Venn surveys, message coding and league tables. Chapter/type/level filters, complete-set selection, scratchpad, timer, review, revision and diagrams. Generated variants are not official PYQs; difficulty labels are internal training labels. Six verbal-logic chapters start with five new authored MCQs each, and many concepts still need dedicated fresh drills. Automated verification is not independent human review.

## Quant · Mission AIR 1
Arithmetic initial curriculum (13 parts): 204 concepts, 408 timed MCQs. Number Systems Part 01 adds 12 concepts, 36 worked examples, 12 recall items and 48 timed questions. Quant now has 216 concepts, 648 worked examples, 216 recall checks and 456 timed MCQs. The AIR 1 policy specifies 40/40 in a 34-minute training sectional, 95% unseen accuracy before speed progression, and ten fresh items per concept as an expansion goal. Includes concept-specific Number Systems approach maps, all 13 Arithmetic part maps, 22 visual traces and seven SVG illustrations. Initial coverage is not rank readiness; advanced expansion, independent educator review, source-verified PYQs and native verification remain pending.

### Number Systems Part 02 — Advanced Factors and Prime Factorisation
8 new concepts, 24 worked examples, 8 recall checks, 80 distinct timed five-option MCQs (10 per concept), eight concept-specific flow maps and worked calculation tables. All 112 answers checked by enumeration independently of the formula-based solution, with regression checks. Number Systems total: 20 concepts and 128 timed questions. Quant total: 224 concepts, 672 worked examples, 224 recall checks and 536 timed MCQs. Original training items; difficulty calibration, official PYQs and independent educator review remain pending.

### Number Systems Part 03 — Remainder Theorems and Modular Arithmetic
10 concepts, 30 worked examples, 10 recall assessments, 100 timed five-option MCQs, ten approach maps and calculation tables, plus two responsive residue diagrams. All 140 exercise answers independently recomputed by direct arithmetic or exhaustive search; regression checks included. Number Systems total: 30 concepts and 228 timed MCQs. Quant total: 234 concepts, 702 worked examples, 234 recalls and 636 timed MCQs. Original practice; difficulty calibration and independent educational review pending.

### Number Systems Part 04 — Unit Digit and Cyclicity
10 concepts, 30 worked examples, 10 recall assessments, 100 timed five-option MCQs, ten approach maps and calculation tables, and one responsive power-cycle diagram. All 140 exercise answers checked using direct BigInt arithmetic or exhaustive counts. Number Systems total: 40 concepts and 328 timed MCQs. Quant total: 244 concepts, 732 worked examples, 244 recalls and 736 timed MCQs. Original practice, provisional difficulty; independent educational review pending.

### Number Systems Part 05 — Factorials and Trailing Zeros
11 concepts, 33 worked examples, 11 recall assessments, 110 timed five-option MCQs, eleven approach maps and calculation tables, and a responsive trailing-zero plateau diagram. All 154 exercise answers checked against exact BigInt factorial arithmetic. Number Systems total: 51 concepts and 438 timed MCQs. Quant total: 255 concepts, 765 worked examples, 255 recalls and 846 timed MCQs. Original practice, provisional difficulty; independent educational review pending.

### Number Systems Part 06 — Indices, Surds and Roots
11 concepts, 33 worked examples, 11 recall checks, 110 timed MCQs, eleven approach maps and calculation tables, and a responsive rationalisation diagram. 154 exercises checked using exact power identities, rational identities, root substitution and numerical surd checks. Number Systems total: 62 concepts and 548 timed MCQs. Quant total: 266 concepts, 798 worked examples, 266 recalls and 956 timed MCQs. Original practice, provisional difficulty; independent educational review pending.

### Number Systems Part 07 — Fractions and Decimal Numbers
10 concepts, 30 worked examples, 10 recalls, 100 timed MCQs, ten approach maps and tables, and a recurring-decimal conversion diagram. 140 exercise answers checked; exact-rational and long-division regression included. Number Systems total: 72 concepts and 648 timed MCQs. Quant total: 276 concepts, 828 worked examples, 276 recalls and 1056 timed MCQs. Number Systems expansion target raised to 1000 to reflect the larger planned curriculum, not official weight. Adaptive planner and unseen-question filtering preserved. Original practice and provisional difficulty; independent educator review pending.

### Number Systems Part 08 — Base Systems and Digit Problems
10 concepts, 30 worked examples, 10 recalls, 100 timed MCQs, ten approach maps and tables and a binary place-value diagram. 140 exercise answers checked, with independent conversion and enumeration regression tests. Number Systems total: 82 concepts, 748 timed MCQs. Quant total: 286 concepts, 858 worked examples, 286 recalls, 1156 timed MCQs. Preserves new vocabulary, LR depth and native workflow. Original practice, provisional difficulty; educational review pending.

### Number Systems Part 09 — Advanced Mixed Number Systems Problems
14 mixed-concept lessons, 42 worked examples, 14 recalls, 140 timed MCQs, 14 specific approach maps and tables, and a factor-pair comparison SVG. 196 exercises checked by direct calculation and independent-search regression tests. Initial Number Systems curriculum complete (9/9 parts): 96 concepts, 888 timed MCQs of a 1000-question expansion target. Quant totals: 300 concepts, 900 worked examples, 300 recalls and 1296 timed MCQs. Coverage is not evidence of AIR 1 readiness; difficulty calibration, independent educator review, authentic PYQs, and more varied mixed problems remain pending.

### Algebra Part 01 — Algebraic Fundamentals and Identities
12 concepts, 36 worked examples, 12 recall checks, 120 timed five-option MCQs, 12 approach maps and worked tables, plus square-area and telescoping SVG explanations. 168 exercise values checked; independent regression included. Quant total: 312 concepts, 936 worked examples, 312 recall assessments and 1416 timed MCQs. Algebra initial bank: 120/500. Original training items, provisional difficulty; independent educator review and further diverse questions pending.

### Algebra Part 02 — Linear Equations
12 concepts, 36 worked examples, 12 recall assessments, 120 timed MCQs, 12 approach maps and calculation tables, and two responsive balance and parameter diagrams. 168 exercise values checked; substitution and enumeration regression included. Algebra total: 24 concepts, 240 timed MCQs. Quant total: 324 concepts, 972 worked examples, 324 recalls, 1536 timed MCQs. Original training items; independent educator review, difficulty calibration and broader question diversity pending.

### Algebra Part 03 — Simultaneous Equations
14 concepts, 42 worked examples, 14 recalls, 140 timed five-option MCQs, 14 approach maps and tables, plus two responsive graphical intersection and solution-classification diagrams. 196 exercise values checked, with regression tests. Algebra total: 38 concepts, 380 timed MCQs. Quant total: 338 concepts, 1014 examples, 338 recalls and 1676 timed MCQs. Original practice, provisional difficulty; independent review pending.

### Algebra Part 04 — Quadratic Equations
14 concepts, 42 worked examples, 14 recalls, 140 timed five-option MCQs, 14 approach maps and tables, and three responsive discriminant, vertex and sign-interval diagrams. 196 mathematical answer checks, with regression tests. Algebra total: 52 concepts, 520 timed MCQs. Quant total: 352 concepts, 1056 worked examples, 352 recalls and 1816 timed MCQs. Original practice; difficulty calibration and independent educational review pending.

### Algebra Part 05 — Polynomials and Higher-Degree Equations
14 concepts, 42 worked examples, 14 recalls, 140 timed MCQs, 14 specific approach maps and tables, and two responsive synthetic-division and multiplicity diagrams. All 196 answers checked by alternative calculations; regression tests included. Algebra total: 66 concepts, 660 timed MCQs. Quant total: 366 concepts, 1098 examples, 366 recalls, 1956 timed MCQs. Original practice; further question diversity, educator review and calibration pending.

### Algebra Part 06 — Inequalities and Modulus
14 concepts, 42 worked examples, 14 recalls, 140 timed MCQs, 14 approach maps and calculation tables, and three responsive sign, distance and AM–GM diagrams. 196 answers checked; regression included. Algebra total: 80 concepts, 800 timed MCQs. Quant total: 380 concepts, 1140 examples, 380 recalls, 2096 timed MCQs. Difficulty provisional, some items are parameter variants; further review and diverse questions pending.

### Algebra Part 07 — Logarithms and Exponential Equations
14 concepts, 42 worked examples, 14 recalls, 140 timed MCQs, 14 approach maps and calculation tables, and three responsive inverse-power, domain-check and monotonicity diagrams. 196 answers checked with regression tests; five-option answer positions balanced. Algebra total: 94 concepts, 940 timed MCQs. Quant total: 394 concepts, 1182 examples, 394 recalls, 2236 timed MCQs. Algebra internal expansion target updated from 500 to 1500 to fit the expanded roadmap. Original practice; provisional difficulty, additional diversity and educational review pending.

### Algebra Part 08 — Sequences and Progressions
14 concepts, 42 worked examples, 14 recalls, 140 timed MCQs, 14 approach maps and calculation tables, and three responsive AP-pairing, infinite-GP and second-difference diagrams. 196 answers checked using independent calculations and automated regression tests. Algebra total: 108 concepts, 1080 timed MCQs. Quant total: 408 concepts, 1224 examples, 408 recalls, 2376 timed MCQs. Original practice with provisional difficulty; parameter variants, educator review and further question diversity remain considerations.

### Algebra Part 09 — Functions and Graphs
14 concepts, 42 worked examples, 14 recalls, 140 timed MCQs, 14 specific approach maps and calculation tables, and four responsive composition, restricted inverse, piecewise-boundary and translation diagrams. 196 exercise answers checked; regression included. Algebra total: 122 concepts, 1220 timed MCQs. Quant total: 422 concepts, 1266 examples, 422 recalls, 2516 timed MCQs. Original practice; difficulty provisional and several stems are parameter variants. Educator review, broader variety, official PYQs and native testing remain pending.
