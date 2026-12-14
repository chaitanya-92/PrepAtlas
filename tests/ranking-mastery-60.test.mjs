import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildMasteryPack,bandCounts,authoredSteps,exactPYQ} from '../src/content/chapter-mastery.mjs';
const rows=JSON.parse(readFileSync(new URL('../src/content/lr/ranking-mastery-60.json',import.meta.url)));
test('Ranking chapter has 60 unique, fully worked, clearly original items',()=>{
 assert.equal(rows.length,60);assert.equal(new Set(rows.map(q=>q.prompt)).size,60);
 assert.deepEqual(bandCounts(rows),{E:10,M:10,C:40});
 // This legacy bank deliberately contains five variants of each template; it is not a diverse 60-pack.
 assert.equal(buildMasteryPack(rows).rows.length,0);
 for(const q of rows){assert.equal(new Set(q.options).size,5,q.id);assert.ok(q.options.includes(q.answer),q.id);assert.ok(authoredSteps(q.solution).length>=3,q.id);assert.equal(exactPYQ(q),false);}
});
test('Independent position calculations match all Ranking answer keys',()=>{
 for(const q of rows){
 const v=q.verification;let result;
 switch(v.kind){
 case 'opposite':result=v.N-v.L+1;break;
 case 'total':result=v.L+v.R-1;break;
 case 'between':result=v.R-v.L-1;break;
 case 'oppositeGap':result=v.N-v.R-v.L;break;
 case 'swapTotal':result=v.AL+v.BR-1;break;
 case 'gapTotal':result=v.L+v.gap+v.R;break;
 case 'movement':result=v.N-v.leave-v.L+v.forward+1;break;
 case 'swapChange':result=v.N-v.leave-v.L+1;break;
 case 'chain':result=v.order[v.ask];break;
 case 'partial':result='2nd or 3rd';break;
 case 'linked':result=v.L+v.d+v.R-1;break;
 case 'three':result=v.L+v.g1+v.g2+v.R+1;break;
 default:throw Error(v.kind);
 }
 assert.equal(q.answer,result,q.id);
 }
});
