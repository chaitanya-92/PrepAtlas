// Phase 10.4: prompt-derived Number Systems lesson exercise verification.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function lcm(a,b){return a/gcd(a,b)*b}
function mod(a,m){return ((a%m)+m)%m}
function pow(a,e,m){let r=1n,b=BigInt(a)%BigInt(m),k=BigInt(e),z=BigInt(m);while(k){if(k%2n)r=r*b%z;b=b*b%z;k/=2n}return Number((r+z)%z)}
function factors(n){const f=[];for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e++}if(e)f.push([p,e])}if(n>1)f.push([n,1]);return f}
function tau(n){return factors(n).reduce((a,[p,e])=>a*(e+1),1)}
function divs(n){const ds=[];for(let i=1;i*i<=n;i++)if(n%i===0){ds.push(i);if(i*i!==n)ds.push(n/i)}return ds}
function sum(xs){return xs.reduce((a,b)=>a+b,0)}
function fact(n){let f=1n;for(let i=2n;i<=BigInt(n);i++)f*=i;return f}
function val(n,p){let e=0;while(n>0){n=Math.floor(n/p);e+=n}return e}
function zeros(x,b=10n){let k=0;while(x%b===0n){x/=b;k++}return k}
function last(x){while(x%10n===0n)x/=10n;return Number(x%10n)}
function frac(a,b){const g=gcd(a,b),n=a/g*Math.sign(b),d=Math.abs(b/g);return d===1?String(n):`${n}/${d}`}
function recurring(s){const m=s.match(/0\.(\d*)\((\d+)\)/),p=m[1],r=m[2];return [Number(p+r)-Number(p),10**p.length*(10**r.length-1)]}
function places(a,b){b=Math.abs(b/gcd(a,b));let x=0,y=0;while(b%2===0){b/=2;x++}while(b%5===0){b/=5;y++}return b===1?Math.max(x,y):-1}
function digitCount(k,max,m){let count=0;function rec(ds){if(ds.length===k){if(Number(ds.join(""))%m===0)count++;return}for(let i=ds.length?0:1;i<=max;i++)if(!ds.includes(i))rec([...ds,i])}rec([]);return count}
function calculate(id,prompt){
 const s=prompt.replace(/−/g,"-"),n=[...s.matchAll(/-?\d+(?:\.\d+)?/g)].map(m=>+m[0]),[a,b,c,d,e,f,g]=n;
 switch(id.replace("QA02-","")){
 case "1-1":if(s.includes("√"))return Math.sqrt(a)/b>=1&&Number.isInteger(Math.sqrt(a)/b)?"Natural":"Rational";if(s.includes("/"))return "Rational";return a===0?"Whole":a<0?"Integer":"Natural";
 case "1-2":return s.includes("odd factors")?n.filter(x=>x%2).length:s.includes("How many primes")?Array.from({length:b-a+1},(_,i)=>a+i).filter(x=>x>1&&tau(x)===2).length:tau(a)===2?"Prime":"Composite";
 case "2-1":case "2-2":case "2-3":{const m=s.match(/(\d*x\d*) divisible by (\d+)/),digits=Array.from({length:10},(_,i)=>i).filter(i=>Number(m[1].replace("x",i))%Number(m[2])===0);return s.includes("sum")?sum(digits):s.includes("Count")?digits.length:digits[0]}
 case "2-4":return Math.floor(b/lcm(c,d))-Math.floor((a-1)/lcm(c,d));
 case "3-1":return divs(a).length;
 case "3-2":return sum(divs(a));
 case "3-3":return gcd(a,b);
 case "3-4":return lcm(a,b);
 case "4-1":return gcd(b-a,c-a);
 case "4-2":{if(s.startsWith("Bells")){const L=lcm(lcm(a,b),c);return L*(Math.floor(d/L)+1)}const L=lcm(lcm(c,d),e);return b+L*(Math.floor((a-b)/L)+1)}
 case "5-1":return divs(a).filter(x=>x%b===0&&x%c!==0).length;
 case "5-2":return divs(a).filter(x=>s.includes("cubes")?Math.round(Math.cbrt(x))**3===x:Math.sqrt(x)%1===0).length;
 case "6-1":case "6-2":{const k=id.endsWith("1")?2:3;return factors(a).reduce((v,[p,e])=>v*p**(s.includes("divided")?e%k:mod(-e,k)),1)}
 case "7-1":return divs(a).filter(x=>x<=a/x&&(!s.includes("HCF")||gcd(x,a/x)===1)).length;
 case "7-2":{for(let i=1;i<100000;i++)if(tau(i)===a)return i;throw Error("search bound")}
 case "8-1":return divs(b/a).filter(x=>x<=b/a/x&&gcd(x,b/a/x)===1).length;
 case "8-2":{const m=s.includes("multiples of")?a:0,N=m?gcd(gcd(b,c),d):gcd(gcd(a,b),c);return divs(N).filter(x=>m?x%m===0:s.includes("odd")?x%2===1:s.includes("even")?x%2===0:Math.sqrt(x)%1===0).length}
 case "9-1":return s.includes("quotient")?Math.floor(a/b):mod(a,b);
 case "9-2":{const z=s.match(/remainder of (.+) when divided by (\d+)/),expr=z[1],ns=[...expr.matchAll(/\d+/g)].map(x=>+x[0]);const [x,y,zv]=ns;return mod(expr.includes("²")?x*x-y*zv:expr.includes("(")?x*(y-zv):expr.includes("×")?x*y+zv:x+y-zv,+z[2])}
 case "10-1":case "10-2":return pow(a,b,c);
 case "11-1":case "11-2":{const m=s.match(/0≤x<(\d+) satisfying (\d+)x ≡ (\d+)/),M=+m[1],A=+m[2],B=+m[3],xs=Array.from({length:M},(_,i)=>i).filter(x=>A*x%M===B%M);return s.includes("sum")?sum(xs):s.includes("number of")?xs.length:xs[0]}
 case "12-1":{for(let x=a+1;x<=a+lcm(d,e);x++)if(x%d===b&&x%e===c)return x;return "No solution"}
 case "12-2":{for(let x=0;x<lcm(c,d);x++)if(x%c===a&&x%d===b)return x;return "No solution"}
 case "13-1":{const m=s.match(/P\(x\)=([-\d]+)x³ ([+-]) (\d+)x² ([+-]) (\d+)x ([+-]) (\d+)/),cs=[+m[1],Number(m[2]+m[3]),Number(m[4]+m[5]),Number(m[6]+m[7])],x=s.includes("polynomial remainder")?-Number(s.match(/divided by x \+ (\d+)/)[1]):a,v=cs.reduce((z,k)=>z*x+k,0);return s.includes("polynomial remainder")?v:mod(v,b)}
 case "13-2":{const ex=n.at(-2),m=n.at(-1);return mod(sum(Array.from({length:ex+1},(_,i)=>pow(b,i,m))),m)}
 case "14-1":return pow(a,b,10);
 case "14-2":return mod(pow(b,c,10)+(s.includes(" - ")?-1:1)*pow(d,e,10),10);
 case "14-3":return mod(pow(b,c,10)*pow(d,e,10)+f,10);
 case "15-1":return pow(a,BigInt(b)**BigInt(c),10);
 case "15-2":return Array.from({length:b},(_,i)=>pow(c,i+1,10)).filter(v=>v===d).length;
 case "16-1":case "16-2":return pow(a,b,100);
 case "17-1":return mod(sum(Array.from({length:n.at(-1)},(_,i)=>pow(a,i+1,10))),10);
 case "17-2":return last(n.reduce((v,x)=>v*BigInt(x),1n));
 case "17-3":return pow(a,fact(b),10);
 case "18-1":return val(b,a);
 case "18-2":return zeros(fact(b),BigInt(a));
 case "19-1":return zeros(fact(a));
 case "19-2":return zeros(fact(a),BigInt(b));
 case "20-1":return zeros(fact(a)/fact(b));
 case "20-2":return zeros(fact(a)**BigInt(b)*fact(c)**BigInt(d));
 case "21-1":{let i=0;while(val(i,5)<a)i++;return i}
 case "21-2":{const xs=Array.from({length:5*a+5},(_,i)=>i).filter(i=>val(i,5)===a);return s.includes("sum")?sum(xs):xs.length}
 case "22-1":{let i=0,k=BigInt(a)**BigInt(b);while(fact(i)%k)i++;return i}
 case "22-2":return zeros(fact(a)/(fact(b)*fact(a-b)));
 case "23-1":return last(fact(a));
 case "24-1":return b*c+e-g;
 case "24-2":return frac(b**Math.abs(c),a**Math.abs(c));
 case "24-3":{const root=Math.round(a**(1/c)),v=root**Math.abs(b);return b<0?frac(1,v):String(v)}
 case "25-1":return (e*Math.log(d)-c*Math.log(b))/Math.log(a);
 case "25-2":return (b*Math.log(a)-d*Math.log(c))/Math.log(e);
 case "26-1":return Math.sqrt(a/b);
 case "26-2":{const vs=s.match(/√\d+/g).map(v=>+v.slice(1));return (Math.sqrt(vs[0])+Math.sqrt(vs[1])-Math.sqrt(vs[2]))/Math.sqrt(vs[3])}
 case "26-3":return a*a-b*b*c;
 case "27-1":{let A=a*b,B=-a*c,C=b*b-c*c*d;if(C<0){A=-A;B=-B;C=-C}return (A+B)/gcd(gcd(A,B),C)}
 case "27-2":return (a+Math.sqrt(a*a-4*c))/2;
 case "28-1":{const m=s.match(/√\((\d+)x ([+-]) (\d+)\) = x-(\d+)/),A=+m[1],B=Number(m[2]+m[3]),C=+m[4],z=-2*C-A,w=C*C-B,roots=[(-z+Math.sqrt(z*z-4*w))/2,(-z-Math.sqrt(z*z-4*w))/2].filter(x=>x>=C&&Math.abs(Math.sqrt(A*x+B)-(x-C))<1e-8);if(roots.length!==1)throw Error("root ambiguity");return roots[0]}
 case "29-1":return a*d-c*b;
 case "29-2":return frac(a*d*f+c*e*b,b*d*f);
 case "29-3":return frac((a*d+c*b)*f,b*d*e);
 case "30-1":{const v=s.match(/\d+\.\d+/)[0],den=10**v.split(".")[1].length;return frac(Math.round(Number(v)*den),den)}
 case "30-2":case "30-3":return frac(...recurring(s));
 case "31-1":return places(a,b);
 case "31-2":{let r=a%b,k=0;const seen=new Map();while(r&&!seen.has(r)){seen.set(r,k++);r=r*10%b}return r?k-seen.get(r):0}
 case "32-1":return Math.max(0,Math.ceil(d*c/e)-Math.floor(a*c/b)-1);
 case "32-2":{const ds=s.match(/\d+\.\d+/g),x=ds[0],y=ds[1],X=10**x.split(".")[1].length,Y=10**y.split(".")[1].length;return frac(Math.round(+x*X)*Y*10**d,Math.round(+y*Y)*X)}
 case "33-1":return parseInt(String(a),b);
 case "33-2":return a.toString(b).toUpperCase();
 case "33-3":return parseInt(String(a),2).toString(b).toUpperCase();
 case "34-1":case "34-2":{const ds=[...String(a)].map(Number);for(let base=Math.max(2,...ds.map(x=>x+1));base<=b+1;base++)if(ds.reduce((v,x)=>v*base+x,0)===b)return base;throw Error("no base")}
 case "34-3":return (parseInt(String(a),c)+parseInt(String(b),c)).toString(c).toUpperCase();
 case "35-1":{for(let i=10;i<100;i++){const x=Math.floor(i/10),y=i%10;if(x+y===a&&i-(10*y+x)===b)return i}throw Error("no digits")}
 case "35-2":{for(let i=100;i<1000;i++){const x=Math.floor(i/100),y=Math.floor(i/10)%10,z=i%10;if(x+y+z===a&&y===b&&i-(100*z+10*y+x)===c)return i}throw Error("no digits")}
 case "36-1":return digitCount(a,c,s.includes("even")?2:1);
 case "36-2":{const m=s.match(/make (\d)x(\d)y divisible by (\d+)/);let k=0;for(let x=0;x<10;x++)for(let y=0;y<10;y++)if(Number(m[1]+x+m[2]+y)%Number(m[3])===0)k++;return k}
 case "37-1":{let count=0;for(let i=a;i<=b;i++)if(i%d===c&&i%f===e&&i%g!==0)count++;return count}
 case "37-2":return Math.min(...divs(b/a).filter(x=>gcd(x,b/a/x)===1).map(x=>a*(x+b/a/x)));
 case "37-3":return divs(a).filter(x=>Number.isInteger(Math.sqrt(x))&&places(1,x)>=0).length;
 case "38-1":return Math.max(0,Math.floor(val(a,2)/2)-Math.ceil(e/2)+1)*Math.max(0,Math.floor(val(a,5)/2)-Math.ceil(e/2)+1);
 case "38-2":return last(fact(a)/fact(b));
 case "38-3":{const fs=new Map(factors(a));for(const p of [2,5])if(!fs.has(p))fs.set(p,0);return [...fs].reduce((v,[p,e])=>v*p**(3*Math.ceil(Math.max(e,p===2||p===5?c:0)/3)-e),1)}
 case "39-1":return pow(a,BigInt(b)**BigInt(c),100);
 case "39-2":{const M=lcm(n.at(-2),n.at(-1));return mod(-sum(Array.from({length:n.at(-3)},(_,i)=>pow(a,i+1,M))),M)}
 case "40-1":{const m=s.match(/through (\d+)\) make \((\d)x(\d)\) in base (\d+) divisible by (\d+)/);const [k,A,C,B,M]=m.slice(1).map(Number);return Array.from({length:k+1},(_,x)=>A*B*B+x*B+C).filter(v=>v%M===0).length}
 case "40-2":return digitCount(3,b,c);
 case "40-3":{const xs=[];for(let x=1;x<=9;x++)for(let y=1;y<x;y++)if(x+y===a)xs.push(gcd(10*x+y,10*y+x));return Math.min(...xs)}
 case "41-1":{const [x,y]=recurring(s);return tau(y/gcd(x,y))}
 case "41-2":return places(a,b*b-c*c*d);
 case "41-3":{const N=Math.round(a**(b/c));return N%d===0?tau(N/d):0}
 default:throw Error(id);
 }}
function exercises(c){return [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced,{question:c.check.question,answer:c.check.answer,solution:c.check.feedback}]}
function eq(v,a){return typeof v==="number"?Number.isFinite(v)&&Math.abs(v-Number(a))<1e-8:String(v)===String(a)}
function fingerprint(c){let h=2166136261;for(const ch of JSON.stringify(c))h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h.toString(16)}
const baseline={
  "QA02-1-1": "65216288",
  "QA02-1-2": "e6f37fcc",
  "QA02-2-1": "a310d4a2",
  "QA02-2-2": "db8a2168",
  "QA02-2-3": "ad34511f",
  "QA02-2-4": "52880eb5",
  "QA02-3-1": "f4c7d449",
  "QA02-3-2": "604836e2",
  "QA02-3-3": "e8e2bc9d",
  "QA02-3-4": "2fcbb9ce",
  "QA02-4-1": "b854da5d",
  "QA02-4-2": "21d205b7",
  "QA02-5-1": "b21345d7",
  "QA02-5-2": "a566b025",
  "QA02-6-1": "d7c613b6",
  "QA02-6-2": "2d5e7d17",
  "QA02-7-1": "3e3e61f5",
  "QA02-7-2": "41670ea9",
  "QA02-8-1": "4b3bb657",
  "QA02-8-2": "60879b0e",
  "QA02-9-1": "635e8c91",
  "QA02-9-2": "128dd2f0",
  "QA02-10-1": "95d8fc05",
  "QA02-10-2": "18efbe4",
  "QA02-11-1": "51afb05a",
  "QA02-11-2": "f2f26b24",
  "QA02-12-1": "915655",
  "QA02-12-2": "591ccd0e",
  "QA02-13-1": "7b06ece4",
  "QA02-13-2": "7dd45e73",
  "QA02-14-1": "df1e1d66",
  "QA02-14-2": "7e39fd89",
  "QA02-14-3": "76739113",
  "QA02-15-1": "3bf8d882",
  "QA02-15-2": "41f6fff2",
  "QA02-16-1": "d2d59b7a",
  "QA02-16-2": "6ecf94b8",
  "QA02-17-1": "122ed67e",
  "QA02-17-2": "ed03b60",
  "QA02-17-3": "7197c817",
  "QA02-18-1": "554fb4ea",
  "QA02-18-2": "3921468e",
  "QA02-19-1": "b9f73edb",
  "QA02-19-2": "df9e2dca",
  "QA02-20-1": "bcb3a1f",
  "QA02-20-2": "e392b658",
  "QA02-21-1": "383f17b2",
  "QA02-21-2": "a2a21463",
  "QA02-22-1": "6797b591",
  "QA02-22-2": "ca6f3c09",
  "QA02-23-1": "1e489e33",
  "QA02-24-1": "aa2ca250",
  "QA02-24-2": "6f2447f5",
  "QA02-24-3": "2e32c418",
  "QA02-25-1": "816f01c0",
  "QA02-25-2": "98263c0a",
  "QA02-26-1": "8e6f85c6",
  "QA02-26-2": "30a88730",
  "QA02-26-3": "344ef78",
  "QA02-27-1": "b47e4006",
  "QA02-27-2": "e6bc76ab",
  "QA02-28-1": "6fe2b011",
  "QA02-29-1": "eff969f6",
  "QA02-29-2": "d5a13bb6",
  "QA02-29-3": "7851c773",
  "QA02-30-1": "c19b29d5",
  "QA02-30-2": "c9e2c1d3",
  "QA02-30-3": "cee35630",
  "QA02-31-1": "6520c8ff",
  "QA02-31-2": "88542da7",
  "QA02-32-1": "bd3fc772",
  "QA02-32-2": "dec632c3",
  "QA02-33-1": "5868f10a",
  "QA02-33-2": "bf423bbf",
  "QA02-33-3": "4fb4e5c5",
  "QA02-34-1": "a1a4165a",
  "QA02-34-2": "64060a17",
  "QA02-34-3": "76f341ca",
  "QA02-35-1": "5ad3bc8f",
  "QA02-35-2": "c5713cfa",
  "QA02-36-1": "356ec6f1",
  "QA02-36-2": "ede7f1e4",
  "QA02-37-1": "a768ae3e",
  "QA02-37-2": "9f1b73d",
  "QA02-37-3": "8e935bd1",
  "QA02-38-1": "854ee22c",
  "QA02-38-2": "d4f54252",
  "QA02-38-3": "33f478e2",
  "QA02-39-1": "39bcf395",
  "QA02-39-2": "7de45b89",
  "QA02-40-1": "a41e2888",
  "QA02-40-2": "2674b589",
  "QA02-40-3": "556a9ef6",
  "QA02-41-1": "cbef6620",
  "QA02-41-2": "15fef67c",
  "QA02-41-3": "cb52828"
};
for(const [name,count] of [["foundations",12],["advanced-factors",8],["remainders",10],["cyclicity",10],["factorials",11],["indices",11],["fractions",10],["bases",10],["mixed",14]])test('Number Systems '+name+' lesson exercises',()=>{const concepts=JSON.parse(readFileSync(new URL('../src/content/quant/number-systems-'+name+'.json',import.meta.url),'utf8')).flatMap(m=>m.concepts);assert.equal(concepts.length,count);for(const c of concepts){assert.equal(fingerprint(c),baseline[c.id],c.id+' reviewed content changed');for(const q of exercises(c)){const v=calculate(c.id,q.question);assert.ok(eq(v,q.answer),c.id+' '+q.question+' expected '+v);}}});
