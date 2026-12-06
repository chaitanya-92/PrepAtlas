import {readFileSync} from 'node:fs';
// Original fixed answer vectors remain tested on their stable question IDs in the expanded live bank.
// Expansion tests independently check all additional records, and the global audit checks the full bank.
export function readLegacyQuant(p){const x=JSON.parse(readFileSync(new URL('../src/content/quant/'+p,import.meta.url),'utf8'));const n=/^arithmetic(?:-[a-z-]+)?-practice\.json$/.test(p)||p==='arithmetic-practice.json'?2:p==='number-systems-practice.json'?4:p==='number-systems-mixed-practice.json'?10:0;return n?x.filter(q=>Number(q.id.match(/-P(\d+)$/)?.[1])<=n):x;}
