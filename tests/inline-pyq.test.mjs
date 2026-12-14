import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {inlineContent,importInlineData,validateInline} from '../src/content/inline-pyq.mjs';
const bank=new Map(JSON.parse(readFileSync(new URL('../src/content/lr/source-linked-pyq.json',import.meta.url))).map(q=>[q.id,q]));
test('screenshot examples render real option values in source order',()=>{
 const a=bank.get('linked-mahcet-2026-s5-10'),b=bank.get('linked-mahcet-2026-s5-8');
 assert.equal(inlineContent(a).options[4],'8246, 6824, 2468');
 assert.equal(inlineContent(b).options[0],'222');
 assert.equal(a.answer,'E');assert.equal(b.answer,'A');
});
test('local imports require all five choices and a matching key; references are unchanged',()=>{
 const q=bank.get('linked-mahcet-2026-s5-8'),v={prompt:'Imported question',options:['1','2','3','4','5'],answer:'A'};
 assert.equal(validateInline(q,{...v,answer:'B'}),null);
 assert.equal(validateInline(q,{...v,options:['A','B','C','D','E']}),null);
 const {next,count}=importInlineData(JSON.stringify({[q.id]:v}),bank);
 assert.equal(count,1);assert.equal(inlineContent(q,next).prompt,v.prompt);
 assert.deepEqual(q.options,['A','B','C','D','E']);
 assert.throws(()=>importInlineData(JSON.stringify({unknown:v}),bank));
});
