import test from 'node:test';
import assert from 'node:assert/strict';
import {buildMasteryPack,bandCounts,masteryLabel,exactPYQ,authoredSteps,masteryKey} from '../src/content/chapter-mastery.mjs';
const q=(id,difficulty,extra={})=>({id,chapter:'Series',type:'Pattern',patternId:'fixture-'+id,prompt:'Question '+id,options:[1,2,3,4,5],answer:2,difficulty,solution:'Find the rule. Apply it to get 2.',...extra});
const bank=()=>['Easy','Medium','Hard'].flatMap(d=>Array.from({length:50},(_,i)=>q(d+i,d,{type:'Family '+i%4})));
test('exact quotas, no repeats, levels ordered, unseen preferred',()=>{
 const b=bank(),seen=new Set(['Easy0','Medium0','Hard0']);
 const r=buildMasteryPack(b,{seen,random:()=>0});
 assert.equal(r.rows.length,60);assert.deepEqual(bandCounts(r.rows),{E:10,M:10,C:40});
 assert.equal(new Set(r.rows.map(masteryKey)).size,60);
 assert.deepEqual(r.rows.slice(0,10).map(x=>x.difficulty),Array(10).fill('Easy'));
 assert.deepEqual(r.rows.slice(10,20).map(x=>x.difficulty),Array(10).fill('Medium'));
 assert.ok(r.rows.every(x=>!seen.has(x.id)));
});
test('intact mixed stimulus packs; incomplete reserved group excluded',()=>{
 const rows=Array.from({length:20},(_,i)=>q('e'+i,i<10?'Easy':'Medium'));
 for(let i=0;i<8;i++)for(let n=0;n<5;n++)rows.push(q('c'+i+'-'+n,'Hard',{setId:'g'+i}));
 const complete=new Map([['set:g0',new Set(rows.filter(x=>x.setId==='g0').map(x=>x.id))]]);
 const a=buildMasteryPack(rows,{completeGroups:complete,random:()=>0});
 assert.equal(a.rows.length,60);
 for(let i=0;i<8;i++){const ids=a.rows.map((x,j)=>x.setId==='g'+i?j:-1).filter(j=>j>=0);assert.equal(ids.length,5);assert.equal(ids[4]-ids[0],4)}
 const bad=buildMasteryPack(rows.filter(x=>x.id!=='c0-0'),{completeGroups:complete});
 assert.equal(bad.rows.length,0);assert.equal(bad.available.C,35);
});
test('mixed level sets are kept in original order',()=>{
 const rows=Array.from({length:10},(_,i)=>q('e'+i,'Easy')).concat(Array.from({length:9},(_,i)=>q('m'+i,'Medium')),Array.from({length:39},(_,i)=>q('h'+i,'Hard')),[q('mixedM','Medium',{setId:'mix'}),q('mixedC','Hard',{setId:'mix'})]);
 const r=buildMasteryPack(rows);assert.equal(r.rows.length,60);assert.equal(r.rows.findIndex(x=>x.id==='mixedC'),r.rows.findIndex(x=>x.id==='mixedM')+1);
});
test('PYQ-pattern original never gets exact label; proof and reuse required',()=>{
 const original=q('a','Hard',{source:'pyq-pattern-original'});
 assert.equal(exactPYQ(original),false);assert.match(masteryLabel(original),/^C /);
 const candidate=q('b','Medium',{source:'exact-pyq',reviewStatus:'verified-exact',pyq:{year:2025,shift:'Shift 1',questionNumber:5,url:'https://example.test/paper',rightsConfirmed:true,permissionEvidence:'test licence',paperEvidence:'test paper page 1',keyEvidence:'test key page 2'}});
 assert.equal(exactPYQ(candidate),true);assert.match(masteryLabel(candidate),/^P · Exact PYQ/);assert.equal(exactPYQ({...candidate,pyq:{...candidate.pyq,rightsConfirmed:false}}),false);
});
test('insufficient difficulty is not silently relabelled; duplicate stems excluded',()=>{
 const b=bank().filter(x=>x.difficulty!=='Hard');assert.equal(buildMasteryPack(b).rows.length,0);
 const x=q('x','Hard');assert.equal(masteryKey(x),masteryKey({...x,id:'y',options:[5,4,3,2,1]}));
});
test('authored steps preserve decimal values and do not invent explanations',()=>{
 assert.deepEqual(authoredSteps('Calculate 2.5 × 4 = 10. Divide by 2.'),['Calculate 2.5 × 4 = 10.','Divide by 2.']);
 assert.deepEqual(authoredSteps('Add 2.'),['Add 2.']);
 assert.deepEqual(authoredSteps('1. Compute A.\n2. Compare B.'),['1. Compute A.','2. Compare B.']);
});

test('changed numbers and renamed actors cannot fill the 40 CET slots',()=>{
 const rows=bank().filter(x=>x.difficulty!=='Hard');
 for(let i=0;i<60;i++)rows.push(q('clone'+i,'Hard',{patternId:undefined,prompt:'A is '+(i+1)+'th from the left and B is '+(i+3)+'th from the right. Find the total number of people.'}));
 const r=buildMasteryPack(rows,{random:()=>0});
 assert.equal(r.rows.length,0);assert.equal(r.available.C,2);assert.match(r.reason,/distinct question templates/);
});
test('a diverse bank never selects more than two versions of a template',()=>{
 const rows=bank().map(x=>({...x,patternId:x.difficulty+'-'+Math.floor(Number(x.id.match(/\d+$/)[0])/2)}));
 const r=buildMasteryPack(rows,{random:()=>0});
 assert.equal(r.rows.length,60);const counts=new Map();
 for(const x of r.rows)counts.set(x.patternId,(counts.get(x.patternId)||0)+1);
 assert.ok(Math.max(...counts.values())<=2);
});

test('shortage opens the best available complete practice with unchanged labels',()=>{
 const rows=bank().filter(q=>q.difficulty!=='Easy'||q.id==='Easy0');
 const result=buildMasteryPack(rows,{allowFallback:true,random:()=>0});
 assert.equal(result.rows.length,60);assert.equal(bandCounts(result.rows).E,1);assert.ok(result.reason);
 assert.equal(new Set(result.rows.map(q=>q.id)).size,60);
});
test('short distinct pool opens without padding repeated templates',()=>{
 const rows=bank().slice(0,5);
 const result=buildMasteryPack(rows,{allowFallback:true});
 assert.equal(result.rows.length,5);assert.equal(bandCounts(result.rows).E,5);
});

test('LR set formats are capped and alternating, without splitting five-question sets',()=>{
 const rows=Array.from({length:10},(_,i)=>q('e'+i,'Easy')).concat(Array.from({length:10},(_,i)=>q('m'+i,'Medium')));
 for(let type=0;type<4;type++)for(let variant=0;variant<5;variant++)for(let n=0;n<5;n++)rows.push(q('s'+type+'-'+variant+'-'+n,'Hard',{type:'Layout '+type,setId:'s'+type+'-'+variant}));
 const result=buildMasteryPack(rows,{setFamily:q=>q.type,random:()=>0});
 assert.equal(result.rows.length,60);
 const blocks=result.rows.slice(20).filter((x,i,a)=>i===0||a[i-1].setId!==x.setId);
 assert.equal(blocks.length,8);
 for(let i=1;i<blocks.length;i++)assert.notEqual(blocks[i-1].type,blocks[i].type);
 for(let type=0;type<4;type++)assert.equal(blocks.filter(q=>q.type==='Layout '+type).length,2);
 for(const b of blocks)assert.equal(result.rows.filter(q=>q.setId===b.setId).length,5);
});

test('LR keeps five warm-ups per band and prioritises distinct reviewed papers even with a shared format',()=>{
 const papers=Array.from({length:57},(_,i)=>q('paper'+i,'Medium',{
   source:'private-paper',reviewStatus:'independent-paper-review',paper:{year:2026,number:i+1},
   paperTopic:'Number Series',prompt:`Complete the sequence: ${i+1}, 4, 6, 8, ?`,patternId:'same-format'
 }));
 const copy={...papers[0],id:'other-slot',prompt:'Find the term. 1,4,6,8,?'};
 const r=buildMasteryPack([...bank(),...papers,copy],{reasoning:true,allowFallback:true,seen:new Set(['paper2']),random:()=>0});
 assert.deepEqual(bandCounts(r.rows),{E:5,M:5,C:50});
 assert.ok(r.rows.slice(0,5).every(x=>x.difficulty==='Easy'));
 assert.ok(r.rows.slice(5,10).every(x=>x.difficulty==='Medium'&&!x.paper));
 assert.ok(r.rows.slice(10).every(x=>x.paper));
 assert.ok(!r.rows.some(x=>x.id==='paper2'||x.id==='other-slot'));
});
test('LR partial groups are excluded and a short bank does not pad from lower bands',()=>{
 const rows=bank().filter(x=>x.difficulty!=='Hard');
 for(let j=0;j<4;j++)rows.push(q('s'+j,'Hard',{setId:'set'}));
 const completeGroups=new Map([['set:set',new Set(['s0','s1','s2','s3'])]]);
 const opts={reasoning:true,completeGroups,allowFallback:true};
 assert.deepEqual(bandCounts(buildMasteryPack(rows,opts).rows),{E:5,M:5,C:4});
 assert.deepEqual(bandCounts(buildMasteryPack(rows.slice(0,-1),opts).rows),{E:5,M:5,C:0});
 assert.equal(buildMasteryPack(rows,{...opts,allowFallback:false}).rows.length,0);
});
