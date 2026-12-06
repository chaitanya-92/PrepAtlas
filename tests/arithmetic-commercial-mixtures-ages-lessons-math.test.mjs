// Phase 10.2: separately calculated lesson exercises; fingerprints track reviewed content, not proof of every formula.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function calculate(id,s){
 const n=[...s.matchAll(/-?\d+(?:\.\d+)?/g)].map(m=>+m[0]),[a,b,c,d,e,f]=n;
 switch(id.replace("QA01-","")){
 case "13-1":return b-a;
 case "13-2":return (b-a)/a*100;
 case "13-3":return (a-b)/a*100;
 case "13-4":return a*(1+(s.includes("loss")?-b:b)/100);
 case "14-1":return a/(1+(s.includes("loss")?-b:b)/100);
 case "14-2":return a*(1+b/100);
 case "14-3":return a*(1-b/100);
 case "14-4":return b/(1-a/100);
 case "15-1":return 100*(1-(1-a/100)*(1-b/100));
 case "15-2":return 100*((1+a/100)*(1-b/100)-1);
 case "15-3":return 100*((1+a/100)/(1-b/100)-1);
 case "15-4":return 100*(1-(1+b/100)/(1+a/100));
 case "16-1":return (a+b)/2;
 case "16-2":{const cp=100/(1+a/100)+100/(1-b/100);return 100*(cp-200)/cp}
 case "16-3":return (a*b+c*d)/(a+c);
 case "16-4":return (a/b-1)*100;
 case "17-1":return (a+b)*(1+c/100);
 case "17-2":return 100*a/(100+a);
 case "18-1":return a*b*c/100;
 case "18-2":return a*b*c/1200;
 case "18-3":return c/(1+a*b/100);
 case "18-4":return s.includes("Find time")?100*b/(a*c):100*b/(a*c);
 case "18-5":return a-b*(c-a)/(d-b);
 case "19-1":return a*((1+b/100)**c-1);
 case "19-2":return a/(1+c/100)**b;
 case "19-3":return 100*((b/a)**(1/c)-1);
 case "19-4":return Math.log(b/a)/Math.log1p(c/100);
 case "20-1":return a*((1+b/100)**2-1-2*b/100);
 case "20-2":return a*((1+b/100)**3-1-3*b/100);
 case "20-3":return a/((1+b/100)**2-1-2*b/100);
 case "21-1":return a*(1+b/200)**(2*c);
 case "21-2":return a*(1+b/400)**(4*c);
 case "21-3":return 100*((1+a/(100*b))**b-1);
 case "22-1":return a*(1+b/100)*(1+d/100);
 case "22-2":return s.startsWith("After")?c/(1-b/100)**a:a*(1-b/100)**c;
 case "22-3":return a/(1+b/100)**-1/(1+1/(1+b/100));
 case "22-4":return (a*c-100*e/d)/(c-b);
 case "23-1":return a*b/100;
 case "23-2":return 100*a/(a+b);
 case "23-3":case "23-4":return (a*b+c*d)/(a+c);
 case "24-1":return (b-a)/gcd(b-c,c-a);
 case "24-2":return c*(b-d)/(b-a);
 case "24-3":return a*(d-b)/(c-d);
 case "24-4":return ((a+c)*d-a*b)/c;
 case "25-1":return a*b/c-a;
 case "25-2":return a*(c-b)/(100-c);
 case "25-3":return a-a*b/c;
 case "25-4":return (a-c)*b/100;
 case "26-1":return b*(a-c)/a;
 case "26-2":{let v=a;for(let i=0;i<c;i++)v-=v*b/a;return v}
 case "26-3":return a*(1-b/a)*(1-c/a);
 case "26-4":return a*(1-c/b);
 case "27-1":return (a*b+c*d+e*f)/(a+c+e);
 case "27-2":return (a*b+c*d)/(a+c)*(1+e/100);
 case "28-1":return a+b;
 case "28-2":return Math.abs(a-b);
 case "28-3":return (a+b)/2;
 case "28-4":return b+a*c;
 case "29-1":return Math.min(a,b)*c/(a+b);
 case "29-2":return Math.max(a,b)*c/Math.abs(a-b);
 case "29-3":return a*c*(d-e)/(a*e-b*d);
 case "29-4":return -b*c*(d-e)/(a*e-b*d);
 case "30-1":return (a-c*b)/(c-1);
 case "30-2":{const r=c/b,t=f/e;return ((r-1)*a+(t-1)*d)/(r-t)}
 case "30-3":return (a+b)/c-b;
 case "30-4":return a-b;
 case "31-1":return (c-2*a-b)/3;
 case "31-2":return (a+c-b)/2;
 case "31-3":return a*(b+c)/(a+1);
 case "31-4":return c+a*(d-b);
 default:throw Error(id);
 }}
function exercises(c){return [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced,{question:c.check.question,answer:c.check.answer,solution:c.check.feedback}]}
function fingerprint(c){let h=2166136261;for(const ch of JSON.stringify(c))h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h.toString(16)}
function expected(id,s){const v=calculate(id,s);return /round to (?:2|two) decimal|nearest paise/i.test(s)?Math.round((v+Number.EPSILON)*100)/100:v}
const baseline={
  "QA01-13-1": "b49f1a6e",
  "QA01-13-2": "a0d165b4",
  "QA01-13-3": "69969bd1",
  "QA01-13-4": "7f05cadb",
  "QA01-14-1": "b3a87696",
  "QA01-14-2": "b1f1c852",
  "QA01-14-3": "97cc89eb",
  "QA01-14-4": "6f8a5f19",
  "QA01-15-1": "512993d6",
  "QA01-15-2": "a9b68585",
  "QA01-15-3": "99ff957a",
  "QA01-15-4": "1a1bde31",
  "QA01-16-1": "7c334dc5",
  "QA01-16-2": "8a40cc0c",
  "QA01-16-3": "7ce7d64e",
  "QA01-16-4": "5b096fb",
  "QA01-17-1": "abe96254",
  "QA01-17-2": "1d340df1",
  "QA01-18-1": "c1a4dad",
  "QA01-18-2": "11e3ced4",
  "QA01-18-3": "3d3aa8c5",
  "QA01-18-4": "ce243dc6",
  "QA01-18-5": "e4ab8894",
  "QA01-19-1": "40e1d672",
  "QA01-19-2": "4f704c3e",
  "QA01-19-3": "683bc95c",
  "QA01-19-4": "88413eab",
  "QA01-20-1": "fa09e39",
  "QA01-20-2": "b7c62e96",
  "QA01-20-3": "53d3f408",
  "QA01-21-1": "110d025d",
  "QA01-21-2": "4d68c67a",
  "QA01-21-3": "e781e2d7",
  "QA01-22-1": "8211de25",
  "QA01-22-2": "e6a96b33",
  "QA01-22-3": "30f942cc",
  "QA01-22-4": "5248659a",
  "QA01-23-1": "e3e5f8e8",
  "QA01-23-2": "8997fc06",
  "QA01-23-3": "d692a5c6",
  "QA01-23-4": "f0bea249",
  "QA01-24-1": "6e99a44c",
  "QA01-24-2": "bd36c849",
  "QA01-24-3": "1d8fdefa",
  "QA01-24-4": "bb38d74",
  "QA01-25-1": "d9404049",
  "QA01-25-2": "a2233c84",
  "QA01-25-3": "9089e048",
  "QA01-25-4": "46fb2c12",
  "QA01-26-1": "c6dee4cd",
  "QA01-26-2": "4a1ac1e7",
  "QA01-26-3": "11f30498",
  "QA01-26-4": "992a1d5d",
  "QA01-27-1": "d3b835ae",
  "QA01-27-2": "2b975437",
  "QA01-28-1": "9a049953",
  "QA01-28-2": "72e8e873",
  "QA01-28-3": "e1b5d2de",
  "QA01-28-4": "a0a0f2eb",
  "QA01-29-1": "b8a38afa",
  "QA01-29-2": "3318e39",
  "QA01-29-3": "ce0bf046",
  "QA01-29-4": "93f2e4c",
  "QA01-30-1": "dbf80a3f",
  "QA01-30-2": "e5622649",
  "QA01-30-3": "8dc26e12",
  "QA01-30-4": "152745f4",
  "QA01-31-1": "ff09cebd",
  "QA01-31-2": "57afa725",
  "QA01-31-3": "f0c6cc76",
  "QA01-31-4": "86674e76"
};
for(const [name,count] of [["profit-loss",18],["interest",19],["mixtures",18],["ages",16]])test('Arithmetic '+name+' lesson exercises',()=>{const concepts=JSON.parse(readFileSync(new URL('../src/content/quant/arithmetic-'+name+'.json',import.meta.url),'utf8')).flatMap(m=>m.concepts);assert.equal(concepts.length,count);for(const c of concepts){assert.equal(fingerprint(c),baseline[c.id],c.id+' reviewed content changed');for(const q of exercises(c)){const v=expected(c.id,q.question);assert.ok(Number.isFinite(v)&&Math.abs(v-Number(q.answer))<=1e-8,c.id+' '+q.question+' expected '+v);}}});
