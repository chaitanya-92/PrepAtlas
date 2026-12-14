# Hosted past papers and local imports

## Study flow

Open Practice, choose Section → Category → Chapter, then select a year or All PYQs. The archive includes unscored questions. Use Scored PYQs for worked questions with reviewed answers. Full bank combines eligible scored questions and existing drills. Retry mistakes uses the most recent submitted answer and ignores skipped items. Related topics can point to the same paper ID. Chapter totals can overlap.

Chapter assignments are editorial and some provider papers are memory-based. Check the original page for diagrams, shared instructions and ambiguous extractions. A page can show adjacent questions or answers. Personal approvals and corrections apply to the local archive. Automatically extracted keys do not count towards scores. Practice and archive progress are separate.

## Hosted mode

The database schema is in `scripts/pyq-schema.sql`. Keep the source documents, extracted questions and credentials out of the repository. Store stable paper metadata, one source page per row and one original record per source question. Keep corrections in the review JSON and secondary tags in its `also` array. Tags use the same category or category::chapter keys as the practice selector.

Use server-only `PYQ_DATABASE_URL` with a dedicated read-only role granted schema usage and SELECT on the three archive tables. Anyone visiting the website can read the hosted catalog, question text, solutions and original pages. Practice loads the catalog in the background and caches reviewed rows on the device for session recovery. The full archive loads in yearly requests and original pages load on demand. The production build checks the API handlers against the configured database and reports aggregate counts only.

## Local archives

The PYQ library accepts private `prepatlas-private-pyq-v1` JSON packs up to 180 MB with optional embedded JPEG pages. A local setup HTML file can also transfer an archive through a one-time browser handshake. Local imports stay on the device in IndexedDB. Import merges by identity and rejects conflicting source text or options. The online view prefers hosted records when IDs overlap. Keep a backup of local files. Desktop and local development continue to support device-only imports.
