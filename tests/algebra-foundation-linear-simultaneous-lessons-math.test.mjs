// Phase 10.5a: separate prompt-derived exercise calculations.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function frac(a,b){const g=gcd(a,b);return b/g===1?String(a/g):`${a/g}/${b/g}`}
function roots(A,B,C){const D=B*B-4*A*C;return D<0?[]:D===0?[-B/(2*A)]:[(-B-Math.sqrt(D))/(2*A),(-B+Math.sqrt(D))/(2*A)].sort((a,b)=>a-b)}
function powers(s,p,k){let a=2,b=s;for(let i=2;i<=k;i++)[a,b]=[b,s*b-p*a];return k===0?2:b}
function calculate(id,prompt){
 const s=prompt.replace(/−/g,"-"),n=[...s.matchAll(/-?\d+(?:\.\d+)?/g)].map(m=>+m[0]),[a,b,c,d,e,f,g,h]=n;
 switch(id.replace("QA03-","")){
 case "1-1":return a*d*d+b*d+c;
 case "1-2":return a*d+b*c;
 case "2-1":return s.includes("(a+b)²-")?4*b:s.includes("(a-b)²")?a*a-4*b:a*a-2*b;
 case "2-2":return a*b;
 case "2-3":return a**3+(s.includes("a-b=")?3:-3)*a*b;
 case "3-1":return a*b+c*d+e*f+g*h;
 case "3-2":return Math.max(...roots(1,-a,-b));
 case "3-3":return (c*c+a)/(c+b);
 case "4-1":return powers(b,1,c);
 case "4-2":return powers(a,b,c);
 case "4-3":return frac(n.at(-1)-b,b*n.at(-1));
 case "5-1":return 4*b*b;
 case "6-1":return (c+b)/a;
 case "6-2":return (c*d+e-a*b)/(a-c);
 case "6-3":return (e*b*d/f-a*d-c*b)/(b+d);
 case "7-1":{const x=c+b;if(x===-b)return "No solution";return x}
 case "7-2":return b-a;
 case "7-3":return (c-b*d)/a;
 case "8-1":return b/a-(a-1)*(s.includes("odd")?2:1)/2;
 case "8-2":return a/(c-1)-b;
 case "8-3":return (c-a)/(b-d);
 case "9-1":return a*(b/c-1);
 case "9-2":return (d-b+c)/a;
 case "9-3":return [...new Set([(c-b)/a,(-c-b)/a])].filter(x=>x>=d).length;
 case "10-1":return (d-c*a)/(b-c);
 case "10-2":return (f-c)/(d-a);
 case "10-3":return (a*f-c*d)/(a*e-b*d);
 case "11-1":return (c/d+g/h)*a/2;
 case "11-2":return a*d/b;
 case "11-3":return (d+b)/(a-c);
 case "12-1":{const y=c-a;return (f-d*(a-y)-y)/(2-d)}
 case "12-2":return c*(a+b)/2-d*(a-b)/2;
 case "13-1":return (d-a*b)/(c-b);
 case "13-2":return (a*c-100*(f?d/e:d))/(c-b);
 case "13-3":return (a/b-c/d)/2;
 case "13-4":{for(let i=10;i<=99;i++){const j=10*(i%10)+Math.floor(i/10);if(i+j===a&&i-j===b)return i}throw Error("no digit solution")}
 case "14-1":{const m=s.match(/(\d+)\/x\+(\d+)\/y=(-?\d+(?:\/\d+)?) and \d+\/x-\d+\/y=(-?\d+(?:\/\d+)?)/);const read=v=>{const [x,y="1"]=v.split("/");return +x/+y};return 2*+m[1]/(read(m[3])+read(m[4]))}
 case "14-2":{let z=0;for(let x=0;x*a<=c;x++)if((c-a*x)%b===0)z++;return z}
 default:throw Error(id);
 }}
function exercises(c){return [{question:c.example,answer:c.answer},c.variant,c.advanced,c.check]}
function eq(v,a){return typeof v==="number"?Number.isFinite(v)&&Math.abs(v-Number(a))<=1e-8:String(v)===String(a)}
function fingerprint(c){let h=2166136261;for(const ch of JSON.stringify(c))h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h.toString(16)}
const baseline={
  "QA03-1-1": "ae751fa1",
  "QA03-1-2": "7b412c4f",
  "QA03-2-1": "12028ce8",
  "QA03-2-2": "207e7815",
  "QA03-2-3": "57e95d61",
  "QA03-3-1": "583831f7",
  "QA03-3-2": "e2eb8185",
  "QA03-3-3": "67dc9e12",
  "QA03-4-1": "3a56b624",
  "QA03-4-2": "9764319e",
  "QA03-4-3": "34269201",
  "QA03-5-1": "c441862f",
  "QA03-6-1": "6ac0a23a",
  "QA03-6-2": "872549b4",
  "QA03-6-3": "246bfa90",
  "QA03-7-1": "e5b6496a",
  "QA03-7-2": "aeb23563",
  "QA03-7-3": "7e68bbd8",
  "QA03-8-1": "e577dd21",
  "QA03-8-2": "f7367ff9",
  "QA03-8-3": "9435a26",
  "QA03-9-1": "a4e3a11",
  "QA03-9-2": "1ac24e21",
  "QA03-9-3": "bfb6eea1",
  "QA03-10-1": "139e94e0",
  "QA03-10-2": "838d398f",
  "QA03-10-3": "484e4c6",
  "QA03-11-1": "33b2dd4b",
  "QA03-11-2": "4f5ea915",
  "QA03-11-3": "f2a8efff",
  "QA03-12-1": "1fa1333c",
  "QA03-12-2": "813bfd05",
  "QA03-13-1": "4a8c8a2",
  "QA03-13-2": "5c77b7d6",
  "QA03-13-3": "8c017a36",
  "QA03-13-4": "7a101614",
  "QA03-14-1": "40f4fb6a",
  "QA03-14-2": "8aa1d451"
};
for(const [name,count] of [["fundamentals",12],["linear",12],["simultaneous",14]])test('Algebra '+name+' lesson exercises',()=>{const concepts=JSON.parse(readFileSync(new URL('../src/content/quant/algebra-'+name+'.json',import.meta.url),'utf8')).flatMap(m=>m.concepts);assert.equal(concepts.length,count);for(const c of concepts){assert.equal(fingerprint(c),baseline[c.id],c.id+' reviewed content changed');for(const q of exercises(c))assert.ok(eq(calculate(c.id,q.question),q.answer),c.id+' '+q.question);}});
