import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/quant/'+p+'.json',import.meta.url),'utf8'));
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const lcm=(a,b)=>a*b/gcd(a,b);
const ds=n=>{const out=[];for(let d=1;d*d<=n;d++)if(n%d===0){out.push(d);if(d*d!==n)out.push(n/d)}return out};
const fact=n=>{let a=1n;for(let i=2;i<=n;i++)a*=BigInt(i);return a};
const digits=n=>String(n).split('').map(Number);
const reverse=n=>Number(String(n).split('').reverse().join(''));
const ends=n=>{while(n%10n===0n)n/=10n;return Number(n%10n)};
function direct(rule,x,expected){const [u,v,w,t,z,h]=x;
 switch(rule){
 case 'crt':{let a=0;for(let i=1;i<=h;i++)if(i%u===w%u&&i%v===t%v&&i%z!==0)a++;return a}
 case 'pair':{let a=Infinity,L=u*v;for(let i=1;i<=L;i++)if(u*L%i===0){let j=u*L/i;if(gcd(i,j)===u&&lcm(i,j)===L)a=Math.min(a,i+j)}return a}
 case 'square':return ds(u).filter(n=>{if(!Number.isInteger(Math.sqrt(n)))return false;while(n%2===0)n/=2;while(n%5===0)n/=5;return n===1}).length;
 case 'factSquare':{const N=fact(u),lower=10n**BigInt(v);let a=0;for(let p=1n;N%p===0n;p*=4n)for(let q=1n;N%q===0n;q*=25n)if(N%(p*q)===0n&&p*q%lower===0n)a++;return a}
 case 'ratio':return ends(fact(u)/fact(v));
 case 'cube':{const target=10n**BigInt(v);for(let n=1;n<=expected;n++){const P=BigInt(u)*BigInt(n);if(P%target===0n&&BigInt(Math.round(Math.cbrt(Number(P))))**3n===P)return n}throw Error('No cube')}
 case 'tower':return Number(BigInt(u)**(BigInt(v)**BigInt(w))%100n);
 case 'sum':{let S=0n;for(let i=1;i<=v;i++)S+=BigInt(u)**BigInt(i);for(let a=0;a<=w*t;a++)if((S+BigInt(a))%BigInt(w)===0n&&(S+BigInt(a))%BigInt(t)===0n)return a;throw Error('No correction')}
 case 'base':{let a=0;for(let d=0;d<u;d++)if(parseInt(''+v+d+w,u)%t===0)a++;return a}
 case 'digits':{let a=0;for(let n=100;n<1000;n++){const d=digits(n);if(new Set(d).size===3&&d.every(j=>j<=u)&&n%v===0)a++}return a}
 case 'decimal':{let A=10**u.length,B=10**v.length-1,N=Number(u)*B+Number(v),D=A*B;return ds(D/gcd(N,D)).length}
 case 'surd':{const d=Math.abs(u*u-v*v*w),seen=new Set();let rem=t%d,n=0;while(rem&&!seen.has(rem)){seen.add(rem);rem=rem*10%d;n++}return rem?-1:n}
 case 'index':{const N=u**w;assert.equal(BigInt(N)**BigInt(v),BigInt(u**v)**BigInt(w));return ds(N).filter(d=>d%t===0).length}
 case 'rev':{let a=Infinity;for(let n=11;n<100;n++){const r=reverse(n);if(n%10&&n>r&&digits(n).reduce((p,d)=>p+d,0)===u)a=Math.min(a,gcd(n,r))}return a}
 default:throw Error(rule)
 }}
test('Mixed Number Systems: 196 independently recomputed exercises and 140 MCQs',()=>{
 const name='number-systems-mixed',cs=read(name).flatMap(m=>m.concepts),qs=read(name+'-practice'),maps=read(name+'-visuals'),records=read(name+'-verification');
 assert.equal(cs.length,14);assert.equal(new Set(cs.map(c=>c.id)).size,14);assert.equal(qs.length,140);assert.equal(new Set(qs.map(q=>q.id)).size,140);
 const prompts=new Set(),slots=[0,0,0,0,0];
 for(const c of cs){const bank=qs.filter(q=>q.concept===c.id),record=records.find(r=>r.id===c.id);assert.equal(bank.length,10);assert.equal(record.inputs.length,14);
 const stems=[c.example,c.variant.question,c.advanced.question,c.check.question,...bank.map(q=>q.prompt)],answers=[c.answer,c.variant.answer,c.advanced.answer,c.check.answer,...bank.map(q=>q.answer)];
 for(let i=0;i<14;i++){assert.ok(!prompts.has(stems[i]),stems[i]);prompts.add(stems[i]);const expected=direct(record.rule,record.inputs[i],record.answers[i]);assert.equal(Number(answers[i]),expected,c.id+' item '+i);assert.equal(record.answers[i],expected)}
 assert.equal(maps[c.id].steps.length,3);assert.ok(maps[c.id].table.length>1&&maps[c.id].trace.length>0);
 for(const q of bank){assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.equal(q.source,'original-training');slots[q.options.indexOf(q.answer)]++}
 }
 assert.equal(prompts.size,196);assert.deepEqual(slots,[28,28,28,28,28]);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("makePart('Number Systems','Advanced Mixed Number Systems Problems',9,quantMixedNumbers"));assert.ok(index.includes('...quantMixedNumbersPractice'));
});
