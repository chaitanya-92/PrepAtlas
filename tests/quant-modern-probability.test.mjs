import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const ref=(f,x)=>{const [a,b,c,d,e]=x;let g=0,N=0;const add=(ok)=>{N++;if(ok)g++};switch(f){
case 0:for(let j=1;j<=a;j++)add(c===0?j%b===0:c===1?j%b!==0:j<=b);break;
case 1:for(let j=0;j<a;j++){let A=j<b,B=j<d||j>=b&&j<b+c-d;add(e===0?A||B:e===1?!A&&!B:A!==B);}break;
case 2:{function walk(t,h){if(t===b){add(d===0?h===0:d===1?h>0:h===c);return;}for(let j=0;j<a;j++)walk(t+1,h+Number(j===0));}walk(0,0);break;}
case 3:for(let j=0;j<a+b;j++)for(let k=0;k<a+b;k++)if(j!==k){let r=Number(j<a)+Number(k<a);add(r===[2,1,0][c]);}break;
case 4:for(let j=0;j<a;j++){let A=j<b,B=j<d||j>=b&&j<b+c-d;if(e===0?B:e===1?A:!B)add(e===1?B:A);}break;
case 5:if(c===1){for(let j=0;j<2**b;j++)add(j.toString(2).split("1").length===3);}else for(let j=1;j<=6;j++)for(let k=1;k<=6;k++)add(c===0?j+k===a:j+k>=a+4);break;
case 6:if(d===0){for(let j=0;j<52;j++)add(j%13===a-1||Math.floor(j/13)===b);}else for(let j=0;j<52;j++)for(let k=0;k<52;k++)if(j!==k)add(d===1?j%13===a-1&&k%13===a-1:Math.floor(j/13)===b&&Math.floor(k/13)===c);break;
case 7:{function walk(start,s){if(s.length===c){let t=s.filter(j=>j<a).length;add(d===0?t===2:d===1?t>0:t===0||t===c);return;}for(let j=start;j<=a+b-(c-s.length);j++)walk(j+1,[...s,j]);}walk(0,[]);break;}
case 8:for(let j=0;j<100;j++)for(let k=0;k<100;k++){let A=j<a,D=k<(A?b:c);if(d===0||(d===1?D:!D))add(d===0?D:d===1?A:!A);}break;
case 9:for(let j=0;j<10;j++)for(let k=0;k<10;k++){let A=j<a,B=k<b;add(c===0?A||B:c===1?A!==B:!A&&!B);}break;
}let m=g,n=N;while(n){let t=m%n;m=n;n=t;}return N===m?String(g/m):`${g/m}/${N/m}`;};
test('Probability: 100 MCQs and 140 enumeration checks',()=>{const cs=read('modern-probability').flatMap(m=>m.concepts),qs=read('modern-probability-practice'),rec=read('modern-probability-verification'),slots=[0,0,0,0,0],stems=new Set();assert.equal(cs.length,10);assert.equal(qs.length,100);for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),r=rec.find(z=>z.id===c.id),a=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)],ss=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)];assert.equal(bank.length,10);r.inputs.forEach((x,i)=>{assert.equal(ref(r.rule,x),a[i]);assert.ok(!stems.has(ss[i]));stems.add(ss[i]);});for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;}}assert.deepEqual(slots,[20,20,20,20,20]);assert.equal(stems.size,140);assert.ok(readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8').includes("makePart('Modern Mathematics','Probability',4,quantModernProbability"));});
