// Phase 10.1: separately calculated arithmetic lesson exercises; fingerprints mark reviewed content, not proof of every formula.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function calculate(id,s){
 const n=[...s.matchAll(/-?\d+(?:\.\d+)?/g)].map(m=>+m[0]),[a,b,c,d,e,f]=n;
 switch(id.replace("QA01-","")){
 case "1-1":return a+b;
 case "1-2":case "1-4":case "2-3":return a*b;
 case "1-3":return a*a;
 case "2-1":return a*b/c;
 case "2-2":return a/b*c+d;
 case "2-4":return Math.round(a/10)*Math.round(b/10)*100;
 case "3-1":return a*b/100;
 case "3-2":return b/a*100;
 case "3-3":return a*(1+b/100);
 case "4-1":return b/(1+(s.includes("decrease")?-a:a)/100);
 case "4-2":return a+b+a*b/100;
 case "4-3":return (b-a)/a*100;
 case "4-4":return b/(1+a/100);
 case "5-1":return (a+b)/gcd(a,b);
 case "5-2":return a*100/gcd(a*100,b);
 case "5-3":return b*c/a;
 case "5-4":return a*d>c*b?1:2;
 case "6-1":return a*b/(b+c);
 case "6-2":return a*c/(b+c+d);
 case "6-3":return Math.max(a,b)*c/Math.abs(a-b);
 case "6-4":return (a*c+b*d)/gcd(a*c,b*d);
 case "7-1":return b*c/a;
 case "7-2":return a*b/c;
 case "7-3":return b*d*e/(a*c);
 case "8-1":return a*c*(d-e)/(a*e-b*d);
 case "8-2":return c*b/a-d;
 case "8-3":return e*a*b/(a*b+c*d);
 case "9-1":return (a+b+c)/3;
 case "9-2":return 4*a-b-c-d;
 case "9-3":return b+(a-1)*c/2;
 case "9-4":return (a+b+c)/3;
 case "10-1":return (a*b+c)/(a+1);
 case "10-2":return (a*b-c)/(a-1);
 case "10-3":return b+(d-c)/a;
 case "10-4":return a+(d-c)/b;
 case "11-1":return (a*b+c*d)/(b+d);
 case "11-2":return (a*b+c*d)/(a+c);
 case "11-3":return (a*b-c*d)/e;
 case "11-4":return a*(d-b)/(c-d);
 case "12-1":return 2*a*b/(a+b);
 case "12-2":return (a+c)/(a/b+c/d);
 case "12-3":return (b+1)*c-a*b;
 case "12-4":return (a*(b+c)+d)/(a+1);
 default:throw Error(id);
 }}
function exercises(c){return [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced,{question:c.check.question,answer:c.check.answer,solution:c.check.feedback}]}
function fingerprint(c){let h=2166136261;for(const ch of JSON.stringify(c))h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h.toString(16)}
const baseline={
  "QA01-1-1": "49979542",
  "QA01-1-2": "1f2304d4",
  "QA01-1-3": "51c333e4",
  "QA01-1-4": "7dc7aba",
  "QA01-2-1": "74955d48",
  "QA01-2-2": "45822e4e",
  "QA01-2-3": "3f52919c",
  "QA01-2-4": "420f00d9",
  "QA01-3-1": "ec1117cb",
  "QA01-3-2": "e6ff2cff",
  "QA01-3-3": "74d1dfc2",
  "QA01-4-1": "bdee119d",
  "QA01-4-2": "71630761",
  "QA01-4-3": "fcfeee5d",
  "QA01-4-4": "da6f32e6",
  "QA01-5-1": "c8261e73",
  "QA01-5-2": "8ad9e02a",
  "QA01-5-3": "c0d91531",
  "QA01-5-4": "2fda3ec3",
  "QA01-6-1": "43415563",
  "QA01-6-2": "54819911",
  "QA01-6-3": "d4b44b17",
  "QA01-6-4": "4163dc25",
  "QA01-7-1": "6c4c96f9",
  "QA01-7-2": "48aaa92a",
  "QA01-7-3": "a002bade",
  "QA01-8-1": "666a4e67",
  "QA01-8-2": "abb73dbf",
  "QA01-8-3": "3ec76934",
  "QA01-9-1": "e3152813",
  "QA01-9-2": "e136d50f",
  "QA01-9-3": "a2104c3f",
  "QA01-9-4": "e9d67ab1",
  "QA01-10-1": "f9aa2a87",
  "QA01-10-2": "d01adff5",
  "QA01-10-3": "33a77b8e",
  "QA01-10-4": "fa8a7061",
  "QA01-11-1": "efe6e0f2",
  "QA01-11-2": "5922459c",
  "QA01-11-3": "98232e67",
  "QA01-11-4": "ea86ed97",
  "QA01-12-1": "d7c2b403",
  "QA01-12-2": "dbcf8e32",
  "QA01-12-3": "f3b39e85",
  "QA01-12-4": "97584d9e"
};
for(const [name,count] of [["speed",8],["percentage",7],["ratio",14],["averages",16]])test('Arithmetic '+name+' lesson exercises',()=>{const concepts=JSON.parse(readFileSync(new URL('../src/content/quant/arithmetic-'+name+'.json',import.meta.url),'utf8')).flatMap(m=>m.concepts);assert.equal(concepts.length,count);for(const c of concepts){assert.equal(fingerprint(c),baseline[c.id],c.id+' reviewed content changed');for(const q of exercises(c)){const v=calculate(c.id,q.question);assert.ok(Number.isFinite(v)&&Math.abs(v-Number(q.answer))<=1e-8,c.id+' '+q.question+' expected '+v);}}});
