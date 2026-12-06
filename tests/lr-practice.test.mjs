import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {generateBank} from '../scripts/generate-lr-bank.mjs';
import {generateAdvanced} from '../scripts/generate-advanced-lr.mjs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/'+p,import.meta.url),'utf8'));
const bank=read('lr-practice.json'),sets=read('lr-sets.json'),adv=read('lr-advanced-practice.json'),advSets=read('lr-advanced-sets.json'),all=[...bank,...adv],allSets=[...sets,...advSets];
const perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(y=>[x,...y]));
test('Reproducible LR datasets, unique stable question IDs and 30 chapter coverage',()=>{
 assert.deepEqual(generateBank(),{bank,sets});assert.deepEqual(generateAdvanced(),{questions:adv,sets:advSets});
 assert.equal(all.length,790);assert.equal(allSets.length,46);assert.equal(new Set(all.map(q=>q.id)).size,790);
 assert.deepEqual([...new Set(all.map(q=>q.chapter))].sort(),read('curriculum.json')[0].chapters.slice().sort());
 for(const q of all){assert.equal(q.options.length,5,q.id);assert.equal(new Set(q.options).size,5,q.id);assert.ok(q.options.includes(q.answer),q.id);assert.ok(q.solution&&q.prompt&&q.expected>0);if(q.setId)assert.ok(allSets.some(s=>s.id===q.setId&&s.chapter===q.chapter));}
 for(const s of allSets)assert.equal(all.filter(q=>q.setId===s.id).length,4,s.id);
 const singles=all.filter(q=>!q.setId);assert.equal(new Set(singles.map(q=>q.chapter+' '+q.prompt)).size,singles.length,'standalone prompt uniqueness');
});
test('Independent enumeration verifies every shared stimulus and question answer',()=>{
 for(const s of allSets){const v=s.verification,q=all.filter(x=>x.setId===s.id);let expected=[];
 if(v.kind==='permutation'||v.kind==='circle'){
  const domain=v.kind==='circle'?perm(v.names.slice(1)).map(p=>[v.names[0],...p]):perm(v.names);
  const solutions=domain.filter(r=>v.clues.every(([op,x,y,d])=>op==='at'?r[y]===x:v.kind==='circle'?((r.indexOf(x)-r.indexOf(y)+r.length)%r.length)===d:r.indexOf(x)-r.indexOf(y)===d));
  assert.equal(solutions.length,1,s.id);const r=solutions[0];assert.deepEqual(r,v.order);
  if(v.kind==='circle'){
   const outward=s.context.match(/\. (.+?) face the centre; (.+?) face outside\./);assert.ok(outward,s.id);const inward=new Set(outward[1].split(', '));
   for(const item of q){if(item.prompt.startsWith('Which pair')){const [a,b]=item.answer.split(' and ');assert.equal((r.indexOf(a)-r.indexOf(b)+8)%8,4);assert.equal(item.options.filter(o=>{const [x,y]=o.split(' and ');return (r.indexOf(x)-r.indexOf(y)+8)%8===4}).length,1);continue;}
    const m=item.prompt.match(/^Who sits (opposite|second left of|second right of|immediately right of|immediately left of) ([A-H])\?$/);assert.ok(m,item.prompt);const [,direction,ref]=m;let delta=4;if(direction!=='opposite'){const magnitude=direction.startsWith('second')?2:1;const left=direction.includes('left');delta=(left===inward.has(ref)?1:-1)*magnitude;}assert.equal(item.answer,r[(r.indexOf(ref)+delta+8)%8],item.id);
   }continue;
  }
  expected=q.map(item=>{const seat=item.prompt.match(/(?:seat|floor) (\d+)(?: from left)?\?/);if(seat)return r[+seat[1]-1];const between=item.prompt.match(/between ([A-Z]) and ([A-Z])/);assert.ok(between,item.prompt);return Math.abs(r.indexOf(between[1])-r.indexOf(between[2]))-1});
 }else if(v.kind==='venn3'){
  const [ao,bo,co,ab,ac,bc,t,none]=v.regions;assert.ok(v.regions.every(x=>Number.isInteger(x)&&x>=0));assert.equal(ao+ab+ac+t,v.A);assert.equal(bo+ab+bc+t,v.B);assert.equal(co+ac+bc+t,v.C);assert.equal(ab+t,v.ab);assert.equal(ac+t,v.ac);assert.equal(bc+t,v.bc);assert.equal(t,v.t);assert.equal(v.regions.reduce((a,b)=>a+b,0),v.total);expected=[v.total-none,ab+ac+bc,ao,none];
 }else if(v.kind==='matching'){
  const valid=[];for(const c of perm(v.colors))for(const j of perm(v.jobs)){if(v.clues.every(([op,a,b])=>op==='notColor'?c[a]!==b:op==='notJob'?j[a]!==b:c.indexOf(a)===j.indexOf(b)))valid.push({c,j});}assert.equal(valid.length,1,s.id);const {c,j}=valid[0];assert.deepEqual(c,v.answerColors);assert.deepEqual(j,v.answerJobs);
  expected=q.map(item=>{let m=item.prompt.match(/^What is ([A-E])'s profession/);if(m)return j[v.names.indexOf(m[1])];m=item.prompt.match(/^Which colour belongs to ([A-E])/);if(m)return c[v.names.indexOf(m[1])];m=item.prompt.match(/^Who owns the (\w+) bag/);if(m)return v.names[c.findIndex(x=>x.toLowerCase()===m[1])];m=item.prompt.match(/^What is the bag colour of the (\w+)/);assert.ok(m);return c[j.findIndex(x=>x.toLowerCase()===m[1])]});
 }else if(v.kind==='code'){
  const valid=perm(v.tokens).filter(p=>v.lines.every(l=>{const decoded=l.tokens.map(t=>v.words[p.indexOf(t)]);return l.words.every(w=>decoded.includes(w))}));assert.equal(valid.length,1,s.id);const p=valid[0];assert.deepEqual(p,v.order);expected=q.map(item=>{let m=item.prompt.match(/^What is the code for (\w+)/);if(m)return p[v.words.indexOf(m[1])];m=item.prompt.match(/^Which word is represented by (\w+)/);if(m)return v.words[p.indexOf(m[1])];m=item.prompt.match(/^Give the codes for (\w+) and (\w+) in order/);assert.ok(m);return p[v.words.indexOf(m[1])]+', '+p[v.words.indexOf(m[2])]});
 }else if(v.kind==='league'){
  const map=new Map(v.teams.map(t=>[t,{wins:0,draws:0,losses:0}]));let draws=0;
  for(const [a,b,result] of v.games){if(result==='Draw'){draws++;map.get(a).draws++;map.get(b).draws++;}else{assert.ok(result===a||result===b);map.get(result).wins++;map.get(result===a?b:a).losses++;}}
  expected=q.map(item=>{let m=item.prompt.match(/team ([A-E])/);if(m){const r=map.get(m[1]);return item.prompt.includes('points')?3*r.wins+r.draws:r.losses;}return item.prompt.includes('drawn')?draws:v.games.length*3-draws});
 }else assert.fail('unknown '+v.kind);
 assert.deepEqual(q.map(x=>x.answer),expected.map(String),s.id);
 }
});
test('Independent computations for mathematical, spatial and formal-logic standalone variants',()=>{
 const nums=s=>(s.match(/\d+(?:\.\d+)?/g)||[]).map(Number),alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ',rank=c=>alphabet.indexOf(c),rotate=(s,k)=>Array.from(s,c=>alphabet[(rank(c)+k+26)%26]).join('');
 let checked=0;
 for(const q of bank.filter(q=>!q.setId)){
  let expected;const ns=nums(q.prompt);const ans=q.answer;
  switch(q.chapter){
  case 'Series': {const a=ns,g=a.slice(1).map((n,i)=>n-a[i]);expected=q.type==='Geometric progression'?a.at(-1)*a[1]/a[0]:q.type==='Second difference'?a.at(-1)+2*g.at(-1)-g.at(-2):a.at(-1)+g[0];break;}
  case 'Alphabet Test': {const m=q.prompt.match(/right of ([A-Z])/);expected=alphabet[rank(m[1])+ns[0]];break;}
  case 'Number Test':{const d=String(ns[0]).split('').map(Number);expected=q.type==='Digit sum'?d.reduce((a,b)=>a+b,0):q.type==='Digit product'?d.reduce((a,b)=>a*b,1):Number(d.reverse().join(''));break;}
  case 'Missing Character':{const rows=q.diagram.cells.map(r=>r.map(Number));const rules=[(a,b)=>a*b+2,(a,b)=>a*a+b*b,(a,b)=>a+b];const valid=rules.filter(f=>rows.slice(0,-1).every(([a,b,c])=>f(a,b)===c));assert.equal(valid.length,1,q.id);expected=valid[0](...rows.at(-1).slice(0,2));break;}
  case 'Analogy':{const [a,b,c,d,x]=ns;const rules=[x=>x*x+1,x=>3*x-2,x=>x**3];const v=rules.filter(f=>f(a)===b&&f(c)===d);assert.equal(v.length,1,q.id);expected=v[0](x);break;}
  case 'Classification':{const ok=q.prompt.includes('perfect squares')?n=>Number.isInteger(Math.sqrt(n)):n=>n%7===0;const odd=q.options.filter(x=>!ok(Number(x)));assert.equal(odd.length,1,q.id);expected=odd[0];break;}
  case 'Coding-Decoding':{const m=q.prompt.match(/^([A-Z]+) → ([A-Z]+); ([A-Z]+) → ([A-Z]+)\. Encode ([A-Z]+)/);const k=(rank(m[2][0])-rank(m[1][0])+26)%26;assert.equal(rotate(m[1],k),m[2]);assert.equal(rotate(m[3],k),m[4]);expected=rotate(m[5],k);break;}
  case 'Blood Relations':{const rel=q.diagram.relations;expected=(rel[1]==='father'?'Paternal':'Maternal')+' '+(rel[0]==='father'?'grandfather':'grandmother');break;}
  case 'Direction Sense':{const [x,y]=q.diagram.points.at(-1);expected=Math.round(Math.hypot(x,y)*100)/100;break;}
  case 'Ranking and Ordering':expected=ns[0]-ns[1]+1;break;
  case 'Seating Arrangements':{const d=q.diagram,k=ns[2];expected=((d.anchor-1+(d.inward?k:-k)+d.size)%d.size)+1;break;}
  case 'Puzzles':expected=ns[0]-1;break;
  case 'Machine Input-Output':{const a=ns.slice(0,-1),n=ns.at(-1),prefix=a.slice().sort((x,y)=>x-y).slice(0,n);expected=[...prefix,...a.filter(x=>!prefix.includes(x))].join(' ');break;}
  case 'Syllogism':{const statements=q.prompt.split('\n')[0],kind=statements.startsWith('Some')?1:statements.includes('. All ')?0:2;let first=true,second=true,models=0;for(let mask=0;mask<256;mask++){const regions=Array.from({length:8},(_,i)=>i).filter(i=>mask&(1<<i));const subset=(a,b)=>regions.every(r=>!(r&a)||!!(r&b)),overlap=(a,b)=>regions.some(r=>(r&a)&&(r&b)),someOutside=(a,b)=>regions.some(r=>(r&a)&&!(r&b));let ok=kind===0?subset(1,2)&&subset(2,4):kind===1?overlap(1,2)&&!overlap(2,4):subset(1,2)&&overlap(2,4);if(!ok)continue;models++;first&&=kind===0?subset(1,4):kind===1?someOutside(1,4):overlap(1,4);second&&=kind===0?subset(4,1):kind===1?!overlap(1,4):overlap(4,2);}assert.ok(models);expected=first?second?'Both':'I only':second?'II only':'Neither';break;}
  case 'Inequalities':{const m=q.prompt.match(/^[A-Z]([≥=< >]+)[A-Z]([≥=< >]+)[A-Z]/);const cmp=(a,s,b)=>s==='≥'?a>=b:s==='='?a===b:s==='<'?a<b:a>b;const possibilities=new Set();for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)if(cmp(a,m[1],b)&&cmp(b,m[2],c))possibilities.add(a>c?'>':a<c?'<':'=');assert.equal(possibilities.size,1);expected=[...possibilities][0];break;}
  case 'Venn Diagrams':expected=ns[0]-ns[1]-ns[2]+ns[3];break;
  case 'Data Sufficiency':expected=q.prompt.includes('x²')?'I only':q.prompt.includes('integer')?'Both together':'Either alone';break;
  case 'Clocks and Calendars':{const h=q.diagram.hour,m=q.diagram.minute;const diff=Math.abs((h+m/60)*30-m*6);expected=Math.min(diff,360-diff);break;}
  case 'Mathematical Operations':expected=ns[1]*ns[2]-ns[0];break;
  case 'Logical Sequence of Words':{const list=q.prompt.match(/order (.*?)\. Which/)[1].split(', ');expected=list.sort()[ns[0]-1];break;}
  case 'Selection and Distribution':expected=Math.ceil(ns[0]/ns[1]);break;
  case 'Games and Tournaments':expected=q.type==='Knockout'?ns[0]-1:ns[0]*(ns[0]-1)/2;break;
  case 'Routes and Networks':{const edges=q.diagram.edges;const direct=edges.find(([a,b])=>a==='A'&&b==='C')[2],via=edges.find(([a,b])=>a==='A'&&b==='B')[2]+edges.find(([a,b])=>a==='B'&&b==='C')[2];expected=Math.min(direct,via);break;}
  case 'Binary Logic':{const [p,r,s]=Array.from(q.prompt.matchAll(/=(true|false)/g),m=>m[1]==='true');const t=q.prompt.includes('XOR')?p!==r&&s:q.prompt.includes('implies')?(!p||r)&&s:!(p&&r)||s;expected=t?'True':'False';break;}
  default:continue;
  }assert.equal(String(expected),String(ans),q.id+' '+q.prompt);checked++;
 }assert.equal(checked,576);
});
