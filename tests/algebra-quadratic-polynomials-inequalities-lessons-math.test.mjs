// Phase 10.5b: separate prompt-derived exercise calculations.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function frac(a,b){const g=gcd(a,b);return b/g===1?String(a/g):`${a/g}/${b/g}`}
function rational(x){for(let d=1;d<=10000;d++)if(Math.abs(x*d-Math.round(x*d))<1e-9)return frac(Math.round(x*d),d);throw Error("not rational")}
function roots(A,B,C){const D=B*B-4*A*C;return D<0?[]:D===0?[-B/(2*A)]:[(-B-Math.sqrt(D))/(2*A),(-B+Math.sqrt(D))/(2*A)].sort((a,b)=>a-b)}
function divs(n){return Array.from({length:Math.abs(n)},(_,i)=>i+1).filter(i=>n%i===0)}
function poly(s){const t=s.replace(/\s+/g,"").replace(/−/g,"-").replace(/³/g,"^3").replace(/²/g,"^2");const coeff=[];for(const m of t.matchAll(/([+-]?)(\d*)(x(?:\^(\d+))?)|([+-]?\d+)/g)){const k=m[3]?+(m[4]||1):0;coeff[k]=(coeff[k]||0)+(m[3]?(m[1]==="-"?-1:1)*Number(m[2]||1):+m[5]);}return Array.from({length:coeff.length},(_,i)=>coeff[i]||0)}
function evalPoly(cs,x){return cs.reduceRight((v,c)=>v*x+c,0)}
function countIntegers(lo,hi,p){let n=0;for(let x=Math.ceil(lo);x<=Math.floor(hi);x++)if(p(x))n++;return n}
function calculate(id,prompt){
 const s=prompt.replace(/−/g,"-"),n=[...s.matchAll(/-?\d+(?:\.\d+)?/g)].map(m=>+m[0]),[a,b,c,d,e,f,g,h]=n;
 switch(id.replace("QA03-","")){
 case "15-1":case "15-2":case "15-3":case "16-1":case "16-3":case "17-1":case "17-2":case "17-3":case "18-1":case "18-3":case "19-2":{
 const p=s.match(/(?:-?\d*)x²\s*[+-]\s*\d+x\s*[+-]\s*\d+/)[0],cs=poly(p),[C,B,A]=cs,rs=roots(A,B,C),D=B*B-4*A*C;
 switch(id.slice(5)){
 case "15-1":return Math.max(...rs);
 case "15-2":return rational(rs.find(x=>x>0));
 case "15-3":return D/(4*A*A);
 case "16-1":return rs.length;
 case "16-3":return rs.filter(x=>x>0).length;
 case "17-1":return rs.reduce((v,x)=>v+x**(s.includes("α^3")?3:2),0);
 case "17-2":return rs.reduce((v,x)=>v*(x+n.at(-2)),1);
 case "17-3":return rational(rs[0]/rs[1]+rs[1]/rs[0]);
 case "18-1":return C-B*B/(4*A);
 case "18-3":return countIntegers(rs[0],rs[1],x=>s.includes("≤")?evalPoly(cs,x)<=0:evalPoly(cs,x)<0);
 case "19-2":return rs.find(x=>x!==n.at(-1));
 }}
 case "16-2":return b*b/(4*a);
 case "18-2":return -a*a/(4*b);
 case "19-1":return Math.max(...roots(1,-a/2,b));
 case "20-1":{const [p,q]=[...s.matchAll(/\(([^()]+)\)/g)].map(m=>poly(m[1]));for(let k=Math.max(p.length,q.length)-1;k>=0;k--)if((p[k]||0)!==(q[k]||0))return k;throw Error("zero polynomial")}
 case "20-2":return evalPoly(poly(s.split("P(x)=")[1]),a);
 case "21-1":return evalPoly(poly(s.match(/when (.+) is divided/)[1]),-n.at(-1));
 case "21-2":return (c-b*a**3)/a;
 case "21-3":{const cs=poly(s.match(/When (.+) is divided/)[1]);return cs[2]+cs[3]*Math.abs(n.at(-1))}
 case "21-4":{const cs=poly(s.match(/when (.+) is divided/)[1]),r=Math.abs(n.at(-2)),t=Math.abs(n.at(-1));return (t*evalPoly(cs,r)-r*evalPoly(cs,t))/(t-r)}
 case "22-1":{const cs=poly(s.match(/root of (.+)=0/)[1]),q=[cs[1]+a*(cs[2]+a*cs[3]),cs[2]+a*cs[3],cs[3]];if(evalPoly(cs,a)!==0)throw Error("given root invalid");return Math.max(a,...roots(q[2],q[1],q[0]))}
 case "22-2":return 2*new Set(divs(n.at(-1)).flatMap(p=>divs(a).map(q=>frac(p,q)))).size;
 case "22-3":return Math.abs(b)+Math.abs(d)+Math.abs(f);
 case "23-1":{const cs=poly(s.match(/roots of (.+)=0/)[1]);return (cs[2]/cs[3])**2-2*cs[1]/cs[3]}
 case "23-2":return evalPoly(poly(s.match(/P\(x\)=(.+), find/)[1]),n.at(-1));
 case "23-3":{const cs=poly(s.match(/does (.+)=0/)[1]);return roots(cs[4],cs[2],cs[0]).reduce((v,t)=>v+(t>0?2:t===0?1:0),0)}
 case "24-1":{const [p,q]=[...s.matchAll(/\(([^()]+)\)/g)].map(m=>poly(m[1]));return (p[0]||0)*(q[2]||0)+(p[1]||0)*(q[1]||0)+(p[2]||0)*(q[0]||0)}
 case "24-2":return countIntegers(-a,Math.abs(c),x=>(x+a)*(x+b)**2*(x+c)<0);
 case "25-1":return Math.ceil((c-b)/a);
 case "25-2":return countIntegers(a,b,x=>s.includes("≤")?true:x>a&&x<b);
 case "25-3":{const boundary=(e*b*d-f*a*d+f*c*b)/(f*(d-b));let x=Math.floor(boundary)+1;if((x+a)*d*f-(x+c)*b*f<=e*b*d)throw Error("wrong boundary");return x}
 case "26-1":return countIntegers(-a,Math.abs(b),x=>s.includes("≥")?-(x+a)*(x+b)>=0:-(x+a)*(x+b)>0);
 case "26-2":return countIntegers(-a,Math.abs(b),x=>x!==-b&&(s.includes("≤")?(x+a)/(x+b)<=0:(x+a)/(x+b)<0));
 case "26-3":return countIntegers(-a,Math.abs(b),x=>x!==-c&&(x+a)*(x+b)/(x+c)**2<0);
 case "27-1":return s.includes("≤")?2*b+1:2*b-1;
 case "27-2":return -2*b/a;
 case "27-3":return countIntegers(a,b,x=>Math.abs(x+c)>d);
 case "28-1":return countIntegers(-100,100,x=>Math.abs(x+a)+Math.abs(x+b)<=c);
 case "28-2":return (-a-b+c)/2;
 case "29-1":return 2*Math.sqrt(a*b);
 case "29-2":return b*b/(4*a);
 case "29-3":return countIntegers(-a-b,-a+b,x=>Math.abs(x+a)<=b&&(x+c)*(x+d)<0);
 default:throw Error(id);
 }}
function exercises(c){return [{question:c.example,answer:c.answer},c.variant,c.advanced,c.check]}
function eq(v,a){return typeof v==="number"?Number.isFinite(v)&&Math.abs(v-Number(a))<=1e-8:String(v)===String(a)}
function fingerprint(c){let h=2166136261;for(const ch of JSON.stringify(c))h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h.toString(16)}
const baseline={
  "QA03-15-1": "5c2a27f7",
  "QA03-15-2": "3f3b1a8c",
  "QA03-15-3": "57e2f52b",
  "QA03-16-1": "b47472a",
  "QA03-16-2": "ca83dbf5",
  "QA03-16-3": "2a5e681f",
  "QA03-17-1": "502273d7",
  "QA03-17-2": "f78248e4",
  "QA03-17-3": "aa70b748",
  "QA03-18-1": "52fb5ee8",
  "QA03-18-2": "e556bd8e",
  "QA03-18-3": "5bd8ea0e",
  "QA03-19-1": "3e813f1",
  "QA03-19-2": "8831173e",
  "QA03-20-1": "3562c016",
  "QA03-20-2": "3a2b9014",
  "QA03-21-1": "b32d2aa2",
  "QA03-21-2": "d0cd09cf",
  "QA03-21-3": "436de40c",
  "QA03-21-4": "f03f3859",
  "QA03-22-1": "13908337",
  "QA03-22-2": "28579a0d",
  "QA03-22-3": "73f68815",
  "QA03-23-1": "17b9d6dc",
  "QA03-23-2": "a115e97c",
  "QA03-23-3": "d78c6e94",
  "QA03-24-1": "2bf10630",
  "QA03-24-2": "72ba0317",
  "QA03-25-1": "45c24a17",
  "QA03-25-2": "981c0ee5",
  "QA03-25-3": "382f46d8",
  "QA03-26-1": "de0c1221",
  "QA03-26-2": "549bef75",
  "QA03-26-3": "2ce51362",
  "QA03-27-1": "c7217acd",
  "QA03-27-2": "82864373",
  "QA03-27-3": "21db524f",
  "QA03-28-1": "5b9505e4",
  "QA03-28-2": "d4d39dd9",
  "QA03-29-1": "f9527649",
  "QA03-29-2": "2d03c135",
  "QA03-29-3": "d58e6c83"
};
for(const [name,count] of [["quadratic",14],["polynomials",14],["inequalities",14]])test('Algebra '+name+' lesson exercises',()=>{const concepts=JSON.parse(readFileSync(new URL('../src/content/quant/algebra-'+name+'.json',import.meta.url),'utf8')).flatMap(m=>m.concepts);assert.equal(concepts.length,count);for(const c of concepts){assert.equal(fingerprint(c),baseline[c.id],c.id+' reviewed content changed');for(const q of exercises(c))assert.ok(eq(calculate(c.id,q.question),q.answer),c.id+' '+q.question);}});
