# Minimal Monochrome release audit

Scope: shared palette, unified navigation shell, reading typography and regression coverage. Existing educational data, scoring and profile storage are intentionally unchanged.

- Light: shell #F0F0F0, content #FFFFFF, text #18181B, primary #27272A, selected #E4E4E7, muted #52525B, border #D4D4D8.
- Dark: shell #18181B, content #27272A, text #FAFAFA, primary #F4F4F5. Green/red retained only for semantic correctness feedback.
- Existing locally bundled Inter retained; lessons 16px, passages 17px, answers 16px, equations 16px; tabular digits. No network font dependency added.
- Existing Radix and Motion primitives retained. No new runtime dependency.

## Release gates

Run npm install, npm test, npm run build and the browser-ui workflow (Chromium). Inspect screenshots at 1440, 1100, 900, 720 and smaller widths. Verify both appearances, keyboard focus, reduced motion, scroll ownership and all primary routes. Manually verify profile isolation, target attempt switching, timer, practice, test submission/discard, scoring, revision and restart/offline persistence. Validate native macOS and Windows builds and independently audit question keys, syllabus, PYQ provenance and benchmark difficulty. Do not mark any gate passed without evidence.

## Status at commit

Source inspected; changes and browser regression tests authored. Browser/native test execution and independent content verification are not established by this commit. Existing math renderer is not replaced with KaTeX in this change. No claim of AIR 1 readiness or comprehensive production approval is made.
