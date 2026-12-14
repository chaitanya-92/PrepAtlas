import test from 'node:test';
import assert from 'node:assert/strict';
import {mergeExactPYQ} from '../src/content/exact-pyq-import.mjs';
import {isPYQ,masteryLabel} from '../src/content/chapter-mastery.mjs';
const q={id:'exact-mahcet-fixture',chapter:'Series',type:'Test fixture',difficulty:'Easy',expected:30,prompt:'Fixture only: 2, 4, 6, ?',options:['7','8','9','10','11'],answer:'8',solution:'1. Difference is two.\n2. Add two to six.',pyq:{year:2025,shift:'Slot 1',questionNumber:1,url:'https://example.test/fixture',rightsConfirmed:true,permissionEvidence:'fixture permission',paperEvidence:'fixture page',keyEvidence:'fixture key'}};
test('complete authorized records can be added and are P',()=>{const [v]=mergeExactPYQ([],[q],['Series']);assert.ok(isPYQ(v));assert.match(masteryLabel(v),/^P · Exact PYQ/);assert.throws(()=>mergeExactPYQ([v],[q],['Series']));});
test('reference-only and unreviewed data cannot become exact P',()=>{for(const v of [{...q,options:['A','B','C','D','E'],answer:'B'},{...q,pyq:{...q.pyq,permissionEvidence:''}},{...q,pyq:{...q.pyq,keyEvidence:''}},{...q,prompt:'Open the source question'},{...q,solution:'8'}])assert.throws(()=>mergeExactPYQ([],[v],['Series']));});
