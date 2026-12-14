import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateInline,inlineContent} from '../src/content/inline-pyq.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/lr/'+p,import.meta.url)));
const bank=new Map(read('source-linked-pyq.json').map(q=>[q.id,q]));
const inline=read('inline-pyq-data.json');
test('every bundled inline item matches an eligible source reference and complete option list',()=>{for(const [id,v] of Object.entries(inline)){const q=bank.get(id);assert.ok(q,id);assert.equal(q.reviewStatus,'reference-agrees',id);assert.ok(validateInline(q,v),id);assert.deepEqual(inlineContent(q),v,id);assert.ok(q.solution.trim(),id);}});
