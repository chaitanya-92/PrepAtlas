// Phase 10.3: separately calculated work, flow and motion lesson exercises; fingerprints track reviewed content, not proof of every formula.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function cycle(total,rates){let t=0;for(let i=0;i<100000;i++){const r=rates[i%rates.length];if(r>0&&total<=r)return t+total/r;total-=r;t++}throw Error("cycle did not finish")}
function fillDrain(total,inlet,outlet){let t=0,v=0;for(let i=0;i<100000;i++){if(v+inlet>=total)return t+(total-v)/inlet;v=Math.max(0,v+inlet-outlet);t+=2}throw Error("never fills")}
function calculate(id,s){
 const n=[...s.matchAll(/-?\d+(?:\.\d+)?/g)].map(m=>+m[0]),[a,b,c,d,e,f,g]=n;
 switch(id.replace("QA01-","")){
 case "32-1":return 100*b/a;
 case "32-2":return 1/(1/a+1/b);
 case "32-3":return c*a/b;
 case "32-4":return a/(1+(s.includes("decreases")?-b:b)/100);
 case "33-1":return 1/(1/a+1/b+1/c);
 case "33-2":return 1/(1/b-1/a);
 case "33-3":return (a/b+a/d-a/c)/2;
 case "33-4":return 100*(1-b/a);
 case "34-1":return (1-c*(1/a+1/b))*a;
 case "34-2":return (1-c/a)/(1/a+1/b);
 case "34-3":return cycle(c,[a,b]);
 case "34-4":return cycle(d,[...Array(b).fill(a),c]);
 case "35-1":return a*b/c;
 case "35-2":return a*b*c/(d*e);
 case "35-3":return b*e*f*g/(a*c*d);
 case "35-4":return a*(b-c)/d;
 case "36-1":return e*a*b/(a*b+c*d);
 case "36-2":return (a*b+c*d)*e;
 case "36-3":return cycle(d,[...Array(b).fill(a),...Array(c).fill(0)]);
 case "36-4":return 100*b/a;
 case "37-1":return a/b;
 case "37-2":return Math.max(0,a-b*c);
 case "37-3":return 1/(1/a+1/b);
 case "37-4":return 1/(1/a-1/b);
 case "38-1":return 1/(1/a+1/b-1/c);
 case "38-2":return 1/(1/b-1/a);
 case "38-3":return 1/(1/a-1/b);
 case "38-4":return a/(c-b);
 case "39-1":return (a-b*c)/(b-d);
 case "39-2":return (c-(a+b)*d)/a;
 case "39-3":return a*(1-b/100)/c;
 case "39-4":return cycle(c,[a,b]);
 case "40-1":return fillDrain(c,a,b);
 case "40-2":return c/(a+b/60);
 case "40-3":return a*(b-c);
 case "40-4":return c+(a-b*c)/d;
 case "41-1":return a*b;
 case "41-2":return a*5/18;
 case "41-3":return a*b/60;
 case "41-4":return a*b/c;
 case "42-1":return a-a/(1+b/100);
 case "42-2":return (b+d)/60/(1/a-1/c);
 case "42-3":return 2/(1/a+1/b);
 case "42-4":return (a+b)/2;
 case "43-1":return (a*b+c*d)/(a+c+e/60);
 case "43-2":return a/(b+c);
 case "43-3":return c/(a-b);
 case "43-4":return a*b/(c-a);
 case "44-1":return a*b/(b+c);
 case "44-2":return c*b/a;
 case "44-3":return a*(1-c/b);
 case "44-4":return a/c-a/b;
 case "45-1":return a/(b+c);
 case "45-2":return a/Math.abs(b-c);
 case "45-3":return (a/b)*(a/c)/gcd(a/b,a/c);
 case "45-4":return Math.floor(d*(s.includes("opposite")?b+c:Math.abs(b-c))/a);
 case "46-1":return a/(b*5/18);
 case "46-2":return (a+c)/(b*5/18);
 case "46-3":return a*5/18*c-b;
 case "46-4":return b*5/18*c-a;
 case "47-1":return (a+b)/((c+d)*5/18);
 case "47-2":return (a+c)/((b-d)*5/18);
 case "47-3":return a/(s.includes("opposite")?b+c:Math.abs(b-c));
 case "47-4":return b/(s.includes("opposite")?a+c:Math.abs(a-c));
 case "48-1":return b/(c-a);
 case "48-2":return (a+b)/d+(s.includes("opposite")?-c:c);
 case "48-3":return (b-a)/(d-c)*c-a;
 case "48-4":return (a+c+d)/(b-e);
 case "49-1":return (a+b+c)/(d+e);
 case "49-2":return (c-a)/b;
 case "49-3":return (a+c+d+e)/b;
 case "49-4":return (a*c+b*d)/(a+b);
 case "50-1":return a+b;
 case "50-2":return a-b;
 case "50-3":return (a+(s.includes("Find current")?-b:b))/2;
 case "50-4":return c/(a+(s.includes("upstream")?-b:b));
 case "51-1":return a/(b+c)+a/(b-c);
 case "51-2":return 2/(1/(a+b)+1/(a-b));
 case "51-3":return c/(1/(a+b)+1/(a-b));
 case "51-4":return a/(b-c)-a/(b+c);
 case "52-1":return (a/b+(s.includes("Find current")?-c/d:c/d))/2;
 case "52-2":return c*(a-b)/(a+b);
 case "52-3":return Math.abs(a-b/c);
 case "52-4":return d/(c-a/b);
 case "53-1":return a/(b+c);
 case "53-2":return c/a;
 case "53-3":return b/(a+c)+d/(a-e);
 case "53-4":return 2*b*c/60;
 default:throw Error(id);
 }}
function exercises(c){return [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced,{question:c.check.question,answer:c.check.answer,solution:c.check.feedback}]}
function fingerprint(c){let h=2166136261;for(const ch of JSON.stringify(c))h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h.toString(16)}
function expected(id,s){const v=calculate(id,s);return /round to (?:2|two) decimal/i.test(s)?Math.round((v+Number.EPSILON)*100)/100:v}
const baseline={
  "QA01-32-1": "666a0c30",
  "QA01-32-2": "84d405d6",
  "QA01-32-3": "66752666",
  "QA01-32-4": "b9dc0ff2",
  "QA01-33-1": "2e70705b",
  "QA01-33-2": "dfcda23e",
  "QA01-33-3": "67e8d923",
  "QA01-33-4": "b7e920ae",
  "QA01-34-1": "42062b4a",
  "QA01-34-2": "b94dc41d",
  "QA01-34-3": "7051cb17",
  "QA01-34-4": "40ac533e",
  "QA01-35-1": "248457d9",
  "QA01-35-2": "efd866a6",
  "QA01-35-3": "b449c9e2",
  "QA01-35-4": "2683e6ce",
  "QA01-36-1": "77b3cd2c",
  "QA01-36-2": "66818cae",
  "QA01-36-3": "23d744e2",
  "QA01-36-4": "bbdb8596",
  "QA01-37-1": "e29d119b",
  "QA01-37-2": "30cec24c",
  "QA01-37-3": "35b83d4c",
  "QA01-37-4": "346ee892",
  "QA01-38-1": "e0dfdecd",
  "QA01-38-2": "dffdaf75",
  "QA01-38-3": "f5585c33",
  "QA01-38-4": "14537dfc",
  "QA01-39-1": "ec830cd0",
  "QA01-39-2": "822783e2",
  "QA01-39-3": "8a4a0350",
  "QA01-39-4": "9ae65e34",
  "QA01-40-1": "64d85dc2",
  "QA01-40-2": "86df87cd",
  "QA01-40-3": "82a30b1e",
  "QA01-40-4": "8b7dfc10",
  "QA01-41-1": "c5de8601",
  "QA01-41-2": "da0f6845",
  "QA01-41-3": "1670698e",
  "QA01-41-4": "1d765e88",
  "QA01-42-1": "6b98b056",
  "QA01-42-2": "4018651c",
  "QA01-42-3": "a2145fc3",
  "QA01-42-4": "889ccb6b",
  "QA01-43-1": "ed194ead",
  "QA01-43-2": "39d16df",
  "QA01-43-3": "441ecb46",
  "QA01-43-4": "82ef166c",
  "QA01-44-1": "c6ad78ed",
  "QA01-44-2": "ef335b93",
  "QA01-44-3": "2f46de63",
  "QA01-44-4": "8339b025",
  "QA01-45-1": "276243a7",
  "QA01-45-2": "a845d9be",
  "QA01-45-3": "9fbcd66f",
  "QA01-45-4": "50cd07d5",
  "QA01-46-1": "8d236478",
  "QA01-46-2": "ad144ac0",
  "QA01-46-3": "df6fd85a",
  "QA01-46-4": "9efabe91",
  "QA01-47-1": "1507c2b",
  "QA01-47-2": "cbdecc72",
  "QA01-47-3": "62319dfa",
  "QA01-47-4": "a8b28046",
  "QA01-48-1": "f5bf2c1a",
  "QA01-48-2": "9dabcd78",
  "QA01-48-3": "aaf4c552",
  "QA01-48-4": "61464442",
  "QA01-49-1": "b9e2544a",
  "QA01-49-2": "94c329de",
  "QA01-49-3": "a1435228",
  "QA01-49-4": "9d328a23",
  "QA01-50-1": "46cae68e",
  "QA01-50-2": "bc4cd5e3",
  "QA01-50-3": "34204be4",
  "QA01-50-4": "e23a5657",
  "QA01-51-1": "13337261",
  "QA01-51-2": "c124e8de",
  "QA01-51-3": "beca91ce",
  "QA01-51-4": "20ad038",
  "QA01-52-1": "1a9a2335",
  "QA01-52-2": "85227e47",
  "QA01-52-3": "d999bf2c",
  "QA01-52-4": "2cb640f",
  "QA01-53-1": "3ff5900c",
  "QA01-53-2": "f8ec1969",
  "QA01-53-3": "4368bd46",
  "QA01-53-4": "f88556fd"
};
for(const [name,count] of [["work",20],["pipes",16],["distance",20],["trains",16],["boats",16]])test('Arithmetic '+name+' lesson exercises',()=>{const concepts=JSON.parse(readFileSync(new URL('../src/content/quant/arithmetic-'+name+'.json',import.meta.url),'utf8')).flatMap(m=>m.concepts);assert.equal(concepts.length,count);for(const c of concepts){assert.equal(fingerprint(c),baseline[c.id],c.id+' reviewed content changed');for(const q of exercises(c)){const v=expected(c.id,q.question);assert.ok(Number.isFinite(v)&&Math.abs(v-Number(q.answer))<=1e-8,c.id+' '+q.question+' expected '+v);}}});
