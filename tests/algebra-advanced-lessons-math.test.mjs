// Phase 10.5c: separate prompt-derived exercise calculations.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function frac(a,b){const g=gcd(a,b);return b/g===1?String(a/g):`${a/g}/${b/g}`}
function rational(x){if(!Number.isFinite(x))throw Error("nonfinite");for(let d=1;d<=150000;d++)if(Math.abs(x*d-Math.round(x*d))<1e-8)return frac(Math.round(x*d),d);throw Error("not rational "+x)}
function roots(A,B,C){const D=B*B-4*A*C;return D<0?[]:D===0?[-B/(2*A)]:[(-B-Math.sqrt(D))/(2*A),(-B+Math.sqrt(D))/(2*A)].sort((a,b)=>a-b)}
function sum(xs){return xs.reduce((x,y)=>x+y,0)}
function range(a,b){return Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i)}
function count(a,b,p){return range(a,b).filter(p).length}
function calculate(id,prompt){
 const s=prompt.replace(/−/g,"-"),n=[...s.matchAll(/-?\d+(?:\.\d+)?/g)].map(m=>+m[0]),[a,b,c,d,e,f,g,h]=n,log=(x,y)=>Math.log(y)/Math.log(x);
 switch(id.replace("QA03-","")){
 case "30-1":return log(a,b/c);
 case "30-2":return log(a,b)+(s.includes(" - ")?-1:1)*log(c,d);
 case "30-3":return rational(log(a,b));
 case "30-4":return rational(log(a,b)*log(c,d));
 case "31-1":return rational(a**(1/b));
 case "31-2":return count(-c+1,b-1,x=>x+c!==1);
 case "32-1":return roots(1,b+d,b*d-f).find(x=>x>Math.max(-b,-d));
 case "32-2":{const x=(f*d-b)/(1-f);if(x+b<=0||x+d<=0)throw Error("invalid log domain");return x}
 case "32-3":{const k=log(a,d);return (k*e-c)/(b-k)}
 case "32-4":{const m=s.match(/(\d+)\^\(2x\)\s*([+-])\s*(\d+)×\d+\^x\s*([+-])\s*(\d+)/);return sum(roots(1,Number(m[2]+m[3]),Number(m[4]+m[5])).filter(t=>t>0).map(t=>log(+m[1],t)))}
 case "33-1":return a**c-(s.includes("≤")?0:1);
 case "33-2":return b**Math.abs(d)-(s.includes("≥")?0:1);
 case "34-1":{const v=b**(1/c);if(v<=0||v===1)throw Error("invalid base");return -2*a}
 case "34-2":{const m=s.match(/L²\s*([+-])\s*(\d+)L\s*([+-])\s*(\d+)/),rs=roots(1,Number(m[1]+m[2]),Number(m[3]+m[4])).map(t=>b**t);return rational(s.includes("product")?rs.reduce((x,y)=>x*y,1):sum(rs))}
 case "35-1":return a+(c-1)*b;
 case "35-2":{const delta=(d-b)/(c-a),first=b-(a-1)*delta;return e===undefined?first:first+(e-1)*delta}
 case "35-3":return sum(range(0,a-1).map(k=>b+k*c));
 case "35-4":{let total=0;for(let k=1;k<1000;k++){total+=a+(k-1)*b;if(total===c)return k}throw Error("no positive n")}
 case "36-1":return a*b**(c-1);
 case "36-2":return sum(range(0,a-1).map(k=>b*c**k));
 case "36-3":return rational(a/(1-b/c));
 case "36-4":{const k=s.includes("second inserted")?2:1;return b*(c/b)**(k/(a+1))}
 case "37-1":return s.includes("harmonic mean")?rational(2/(b/a+d/c)):rational(1/(b/a+(e-1)*(d/c-b/a)));
 case "37-2":return sum(range(0,a-1).map(k=>(n.at(-3)+k*n.at(-2))*n.at(-1)**k));
 case "38-1":return sum(range(a,b).map(x=>s.includes("squares")?x*x:x));
 case "38-2":return sum(range(b,c).map(k=>k**3+a*k*k));
 case "38-3":{let num=0,den=1;for(const k of range(c,d)){const t=k*(k+b),g=gcd(den,t);num=num*(t/g)+den/g;den*=t/g;const h=gcd(num,den);num/=h;den/=h}return frac(num,den)}
 case "38-4":return a+(e-1)*(b-a)+(e-1)*(e-2)/2*(c-2*b+a);
 case "39-1":return a*d*d+b*d+c;
 case "39-2":return count(a,b,x=>x+c>=0&&x+d!==0);
 case "39-3":return Math.max(a*(d+b)**2+c,a*(e+b)**2+c);
 case "40-1":return a*(d*d+c)+b;
 case "40-2":return (c-b)/a;
 case "40-3":return -a+(s.includes("x≤")?-1:1)*Math.sqrt(d-b);
 case "41-1":return f<c?a*f+b:f*f+d;
 case "41-2":return Math.floor(a/b)+Math.ceil(a/b);
 case "41-3":return s.includes(")+f(")?a*d*d+c:b*d;
 case "42-1":return a-c;
 case "42-2":return a/d;
 case "42-3":return Math.max(...roots(1,-b,a-c));
 case "43-1":{let x=c;for(let i=0;i<d;i++)x=a*x+b;return x}
 case "43-2":return [...new Set([-d+b/c,-d-b/c])].filter(x=>x>=a).length;
 case "44-1":case "44-2":{const m=s.match(/(-?\d+)x²\s*([+-])\s*(\d+)x\s*([+-])\s*\(?(-?\d+)\)?/),A=+m[1],B=Number(m[2]+m[3]),C=(m[4]==="-"?-1:1)*Number(m[5]);return C-B*B/(4*A)}
 case "44-3":{const x=Math.max(a,Math.min(b,-d));return c*(x+d)**2+e}
 case "44-4":{const x=-c/b;return Math.min(a*(b*Math.floor(x)+c)**2+d,a*(b*Math.ceil(x)+c)**2+d)}
 case "45-1":return (a/2)**2;
 case "45-2":return 2*Math.sqrt(a);
 case "45-3":return 2*Math.sqrt(b*c);
 case "45-4":return a*a/2;
 case "45-5":return (a/3)**3;
 case "46-1":{const x=Math.max(a/2,b);return x*(a-x)}
 case "46-2":return Math.floor(a/2)*Math.ceil(a/2);
 case "47-1":return a*a/8;
 case "47-2":return Math.max(...range(0,a).map(k=>(a-k)*(b+k)));
 case "47-3":return a/(2*Math.sqrt(b));
 case "48-1":return s.includes("x³")?b**3-3*b:b*b-2;
 case "48-2":return s.includes("(x-y)")?a*a-4*b:(a*a-2*b)**2-2*b*b;
 case "48-3":{const x=roots(1,2*b-1,b*b-a).find(x=>x>=-b);return s.includes("What is")?x+n.at(-1):x}
 case "48-4":{const x=roots(1,-c,b).find(x=>x>a);return s.includes("Find x-")?x-a:x}
 case "48-5":{const x=roots(1,a+b,a*b-2**c).find(x=>x>Math.max(-a,-b));return s.includes("Find x-")?x+n.at(-1):x}
 case "49-1":return s.includes("smaller root")?-a/2-c/2:(a/2)**2-(c/2)**2;
 case "49-2":return s.includes("Find xy")?(a*a-b)/2:Math.sqrt(2*b-a*a);
 case "49-3":return d*b/a;
 case "50-1":return count(1,a-1,x=>x*(a-x)>=b&&(!s.includes("x≤y")||x<=a-x));
 case "50-2":{const u=roots(1,1,-c).find(x=>x>=0),rs=[...new Set([-a+u,-a-u])];return s.includes("product")?rs.reduce((x,y)=>x*y,1):sum(rs)}
 case "50-3":{const first=2*b/a-d;return s.includes("first term")?first:(d-first)/(a-1)}
 case "51-1":{const x=Math.max(b/4,c),y=b-2*x;return s.includes("value of y")?y:x*y}
 case "51-2":{const rs=[...new Set([(-a-c+Math.sqrt(d))/b,(-a-c-Math.sqrt(d))/b])];return s.includes("product")?rs.reduce((x,y)=>x*y,1):sum(rs)}
 case "51-3":{const m=s.match(/2²ˣ-(\d+)·2ˣ\+(\d+)/),rs=roots(1,-Number(m[1]),Number(m[2])).filter(t=>t>0).map(t=>Math.log2(t));return s.includes("product")?rs.reduce((x,y)=>x*y,1):sum(rs)}
 default:throw Error(id);
 }}
function exercises(c){return [{question:c.example,answer:c.answer},c.variant,c.advanced,c.check]}
function eq(v,a){return typeof v==="number"?Number.isFinite(v)&&Math.abs(v-Number(a))<=1e-8:String(v)===String(a)}
function fingerprint(c){let h=2166136261;for(const ch of JSON.stringify(c))h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h.toString(16)}
const baseline={
  "QA03-30-1": "7f70f96b",
  "QA03-30-2": "fa29fe9b",
  "QA03-30-3": "402f1b06",
  "QA03-30-4": "cbf40ce0",
  "QA03-31-1": "74744dd3",
  "QA03-31-2": "50b75efe",
  "QA03-32-1": "d30ce34b",
  "QA03-32-2": "3a4819c4",
  "QA03-32-3": "cb174c6a",
  "QA03-32-4": "c0d49be0",
  "QA03-33-1": "958beafa",
  "QA03-33-2": "edbb0619",
  "QA03-34-1": "c9c9e571",
  "QA03-34-2": "b732ad5d",
  "QA03-35-1": "bcd2861a",
  "QA03-35-2": "2f9f312a",
  "QA03-35-3": "5678b4ee",
  "QA03-35-4": "5cace2d7",
  "QA03-36-1": "bf81f3e2",
  "QA03-36-2": "3d980049",
  "QA03-36-3": "c3a5305",
  "QA03-36-4": "4a2b08b9",
  "QA03-37-1": "6ac6c4af",
  "QA03-37-2": "4dd6f06c",
  "QA03-38-1": "bd817f40",
  "QA03-38-2": "1bca1787",
  "QA03-38-3": "e65a9269",
  "QA03-38-4": "3e4b1f5b",
  "QA03-39-1": "d4e8d2d",
  "QA03-39-2": "94db6a04",
  "QA03-39-3": "5790ce95",
  "QA03-40-1": "b8f62488",
  "QA03-40-2": "50a53c30",
  "QA03-40-3": "1a6b386f",
  "QA03-41-1": "93c7fb77",
  "QA03-41-2": "e072f5c4",
  "QA03-41-3": "4d49e384",
  "QA03-42-1": "a64f1b4b",
  "QA03-42-2": "6c8003fc",
  "QA03-42-3": "a7c33693",
  "QA03-43-1": "34f4a6fd",
  "QA03-43-2": "6476553",
  "QA03-44-1": "4ad2dba2",
  "QA03-44-2": "1409e301",
  "QA03-44-3": "5258167f",
  "QA03-44-4": "d92efbe9",
  "QA03-45-1": "c51f1708",
  "QA03-45-2": "331250e",
  "QA03-45-3": "63987de7",
  "QA03-45-4": "d007cb29",
  "QA03-45-5": "b6e80dfd",
  "QA03-46-1": "dffb975f",
  "QA03-46-2": "26b0a955",
  "QA03-47-1": "8730b981",
  "QA03-47-2": "f4bdb0e",
  "QA03-47-3": "a5ebc8a9",
  "QA03-48-1": "35ec115c",
  "QA03-48-2": "28f6a693",
  "QA03-48-3": "b7ba1128",
  "QA03-48-4": "482fbd31",
  "QA03-48-5": "7d2df04",
  "QA03-49-1": "36e59b4a",
  "QA03-49-2": "137cb3f4",
  "QA03-49-3": "ab620fa",
  "QA03-50-1": "8277eeb8",
  "QA03-50-2": "744542c0",
  "QA03-50-3": "d6a7c1e2",
  "QA03-51-1": "cc2ab6b6",
  "QA03-51-2": "9fec1278",
  "QA03-51-3": "649758b9"
};
for(const [name,n] of [["logarithms",14],["sequences",14],["functions",14],["extrema",14],["mixed",14]])test('Algebra '+name+' lesson exercises',()=>{const concepts=JSON.parse(readFileSync(new URL('../src/content/quant/algebra-'+name+'.json',import.meta.url),'utf8')).flatMap(m=>m.concepts);assert.equal(concepts.length,n);for(const c of concepts){assert.equal(fingerprint(c),baseline[c.id],c.id+' reviewed content changed');for(const q of exercises(c))assert.ok(eq(calculate(c.id,q.question),q.answer),c.id+' '+q.question);}});
