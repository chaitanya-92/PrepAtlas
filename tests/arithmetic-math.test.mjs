// Phase 3, Arithmetic batch 1: independent prompt-derived calculations.
// The review fingerprint pins the exact prompt, answer, options and written solution.
// A changed fingerprint requires a fresh review; this does not establish educator approval.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const load=name=>JSON.parse(readFileSync(new URL('../src/content/quant/arithmetic-'+name+'.json',import.meta.url),'utf8'));
function calculate(q) {
 const p=Number(q.id.match(/-P(\d+)$/)?.[1]);
 const c=q.concept.replace("QA01-","");
 const s=q.prompt.replace(/(\d),(?=\d{3}\b)/g,"$1").replace(/33⅓/g,"33.333333333333336").replace(/−/g,"-");
 const n=[...s.matchAll(/-?\d+(?:\.\d+)?/g)].map(m=>Number(m[0]));
 const [a,b,d,e]=n;
 const pct=(x,y)=>x*y/100, change=(x,y)=>(y-x)/x*100, factor=x=>1+x/100;
 const select=arr=>{if(!Number.isInteger(p)||p<1||p>arr.length)throw Error("Unknown variant "+q.id);return arr[p-1]};
 switch(c){
 case "1-1": return p<=6?a+b:p===7?a+b+d:p<=9?a-b:b-a;
 case "1-2":case "1-4":case "2-3":return a*b;
 case "1-3":return a*a;
 case "2-1":return p<=7?a*b/d:a*b*d/(e*n[4]);
 case "2-2":return p<=4?a/b*d+e:p<=6?a/(b+d)*e:p<=8?a*a-b*d+e:a-b-d;
 case "2-4":{const m=s.includes("hundred")?100:10;return Math.round(a/m)*Math.round(b/m)*m*m;}
 case "3-1":return select([pct(a,b),pct(a,b),pct(a,b),pct(a,b),pct(a,b),pct(a,b),pct(a,b)+pct(d,e),pct(a,b+d),b-pct(a,b),pct(a,b)]);
 case "3-2":return select([a/b*100,a/b*100,a/b*100,b/a*100,b/a*100,a/b*100,a/b*100,(a-b)/a*100,b/a*100,(a-b-d)/a*100]);
 case "3-3":return select([a*factor(b),a*factor(b),a*factor(b),a*factor(-b),a*factor(-b),pct(a,b),a*factor(-b),change(a,b),-change(a,b),-change(a,b)]);
 case "4-1":return select([b/factor(a),b/factor(-a),b/factor(a),a/factor(-b),a/(b/100),b/factor(-a),b-b/factor(a),b/factor(-a)-b,a/factor(a),100/factor(-a)-100]);
 case "4-2":return select([(factor(a)*factor(b)-1)*100,(factor(a)*factor(b)-1)*100,(factor(a)*factor(-b)-1)*100,(factor(-a)*factor(b)-1)*100,(factor(a)**2-1)*100,(1-factor(-a)**2)*100,a*factor(b)*factor(-d)*factor(e),(factor(a)*factor(b)*factor(d)-1)*100,(factor(a)-factor(b))/factor(a)*100,(factor(a)*factor(-b)-1)*100]);
 case "4-3":return select([change(a,b),change(a,b),a-b,change(a,b),-change(a,b),b-a,a*factor(b),b/a*100,change(a,b),b/factor(-a)]);
 case "4-4":return select([b/factor(a),b/factor(a),b/factor(a),(1/factor(-a)-1)*100,(1-1/factor(a))*100,a/factor(-b),e/(a/b*factor(d)),(factor(a)*factor(-b)-1)*100,(1-1/factor(a))*100,(factor(a)/factor(b)-1)*100]);
 default: throw Error("Unimplemented concept "+c);
 }
}
function snapshot(q){let h=2166136261;for(const ch of JSON.stringify([q.id,q.concept,q.prompt,q.options,q.answer,q.solution])){h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;}return h.toString(16).padStart(8,"0")}
function close(a,b){return Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(a),Math.abs(b))}
const reviewed={
  "QA01-1-1-P1": "4ee3524f",
  "QA01-1-1-P2": "bfd01459",
  "QA01-1-2-P1": "749b3e4e",
  "QA01-1-2-P2": "16ad431b",
  "QA01-1-3-P1": "6c18aa90",
  "QA01-1-3-P2": "0d0f0708",
  "QA01-1-4-P1": "638d28a7",
  "QA01-1-4-P2": "b8d4975d",
  "QA01-2-1-P1": "cceb180e",
  "QA01-2-1-P2": "890a8901",
  "QA01-2-2-P1": "0b86bdf2",
  "QA01-2-2-P2": "9e00f66f",
  "QA01-2-3-P1": "912c5810",
  "QA01-2-3-P2": "62da1ae7",
  "QA01-2-4-P1": "c602bf45",
  "QA01-2-4-P2": "5d1ec762",
  "QA01-3-1-P1": "dc247923",
  "QA01-3-1-P2": "c6e61144",
  "QA01-3-2-P1": "d402d9cb",
  "QA01-3-2-P2": "164c2769",
  "QA01-3-3-P1": "18642929",
  "QA01-3-3-P2": "c6ee7a33",
  "QA01-4-1-P1": "f7de1531",
  "QA01-4-1-P2": "5f66061d",
  "QA01-4-2-P1": "c11e3be4",
  "QA01-4-2-P2": "c93cbe5c",
  "QA01-4-3-P1": "adcff50f",
  "QA01-4-3-P2": "50a288c1",
  "QA01-4-4-P1": "209d9d64",
  "QA01-4-4-P2": "782168e4",
  "QA01-1-1-P3": "f58f3309",
  "QA01-1-1-P4": "be489480",
  "QA01-1-1-P5": "ff9f8dc2",
  "QA01-1-1-P6": "4ac234bd",
  "QA01-1-1-P7": "d3d5e8cb",
  "QA01-1-1-P8": "00e1b68e",
  "QA01-1-1-P9": "14c186c7",
  "QA01-1-1-P10": "43b262f5",
  "QA01-1-2-P3": "aea0cbdd",
  "QA01-1-2-P4": "283efe34",
  "QA01-1-2-P5": "e6c8985e",
  "QA01-1-2-P6": "0fe3ab29",
  "QA01-1-2-P7": "8a21ff0a",
  "QA01-1-2-P8": "49b2023a",
  "QA01-1-2-P9": "8f87792b",
  "QA01-1-2-P10": "446089ba",
  "QA01-1-3-P3": "56358f50",
  "QA01-1-3-P4": "b353e18d",
  "QA01-1-3-P5": "65e624b8",
  "QA01-1-3-P6": "a67867df",
  "QA01-1-3-P7": "3e1b8216",
  "QA01-1-3-P8": "36625523",
  "QA01-1-3-P9": "59e80f3f",
  "QA01-1-3-P10": "2de59e39",
  "QA01-1-4-P3": "107296fb",
  "QA01-1-4-P4": "ba1fe213",
  "QA01-1-4-P5": "4cfd9bf0",
  "QA01-1-4-P6": "49ad0b16",
  "QA01-1-4-P7": "4d5c14f0",
  "QA01-1-4-P8": "9c3df470",
  "QA01-1-4-P9": "2e88a30e",
  "QA01-1-4-P10": "83dd3327",
  "QA01-2-1-P3": "c2208647",
  "QA01-2-1-P4": "126d181e",
  "QA01-2-1-P5": "026549d1",
  "QA01-2-1-P6": "a53d64b6",
  "QA01-2-1-P7": "b10d4ddf",
  "QA01-2-1-P8": "bd7eae8d",
  "QA01-2-1-P9": "ab0d86e0",
  "QA01-2-1-P10": "9cde9eb7",
  "QA01-2-2-P3": "4cb58c9c",
  "QA01-2-2-P4": "ceb356e0",
  "QA01-2-2-P5": "bbedad27",
  "QA01-2-2-P6": "c4fc2c56",
  "QA01-2-2-P7": "288858bf",
  "QA01-2-2-P8": "4c497ffd",
  "QA01-2-2-P9": "8c0bf0ee",
  "QA01-2-2-P10": "c6dfd1c3",
  "QA01-2-3-P3": "266dcd7c",
  "QA01-2-3-P4": "fb035d70",
  "QA01-2-3-P5": "051c07f7",
  "QA01-2-3-P6": "82a8778d",
  "QA01-2-3-P7": "9bf5af21",
  "QA01-2-3-P8": "a3c5768c",
  "QA01-2-3-P9": "e4af7ef2",
  "QA01-2-3-P10": "605401c4",
  "QA01-2-4-P3": "c7acbabd",
  "QA01-2-4-P4": "b07ff183",
  "QA01-2-4-P5": "7db249db",
  "QA01-2-4-P6": "44f8075f",
  "QA01-2-4-P7": "85c27d56",
  "QA01-2-4-P8": "219b21ee",
  "QA01-2-4-P9": "e5f9cee2",
  "QA01-2-4-P10": "798f7017",
  "QA01-3-1-P3": "84312222",
  "QA01-3-1-P4": "37914b7c",
  "QA01-3-1-P5": "d7501f59",
  "QA01-3-1-P6": "d6dfa7b2",
  "QA01-3-1-P7": "a76940b0",
  "QA01-3-1-P8": "9cead6da",
  "QA01-3-1-P9": "1431fb13",
  "QA01-3-1-P10": "dea7fc24",
  "QA01-3-2-P3": "9d575051",
  "QA01-3-2-P4": "724eb698",
  "QA01-3-2-P5": "23405365",
  "QA01-3-2-P6": "c4f9f35e",
  "QA01-3-2-P7": "ddd15821",
  "QA01-3-2-P8": "f7f27b6a",
  "QA01-3-2-P9": "0814cdc6",
  "QA01-3-2-P10": "ba08f631",
  "QA01-3-3-P3": "adfa3780",
  "QA01-3-3-P4": "9cfbe420",
  "QA01-3-3-P5": "e45676b6",
  "QA01-3-3-P6": "557ae42a",
  "QA01-3-3-P7": "237204de",
  "QA01-3-3-P8": "ae656cf1",
  "QA01-3-3-P9": "9f15443c",
  "QA01-3-3-P10": "b15a9a59",
  "QA01-4-1-P3": "bde75f94",
  "QA01-4-1-P4": "854fe1f2",
  "QA01-4-1-P5": "cf7045e9",
  "QA01-4-1-P6": "1fa1974c",
  "QA01-4-1-P7": "6fbf4b67",
  "QA01-4-1-P8": "2709131e",
  "QA01-4-1-P9": "261360f5",
  "QA01-4-1-P10": "b1c8ba56",
  "QA01-4-2-P3": "bf02bef2",
  "QA01-4-2-P4": "c9f179f3",
  "QA01-4-2-P5": "63c9d9b1",
  "QA01-4-2-P6": "3e59d4d3",
  "QA01-4-2-P7": "94e3790c",
  "QA01-4-2-P8": "5a400ea2",
  "QA01-4-2-P9": "0db3423b",
  "QA01-4-2-P10": "afb02201",
  "QA01-4-3-P3": "256511d9",
  "QA01-4-3-P4": "f06c9bda",
  "QA01-4-3-P5": "8cbc688a",
  "QA01-4-3-P6": "7e3e00cb",
  "QA01-4-3-P7": "226cfa39",
  "QA01-4-3-P8": "9dd0b5b1",
  "QA01-4-3-P9": "7e2db233",
  "QA01-4-3-P10": "787bf5ff",
  "QA01-4-4-P3": "665295d1",
  "QA01-4-4-P4": "e429f96a",
  "QA01-4-4-P5": "27c4c137",
  "QA01-4-4-P6": "aff42b4d",
  "QA01-4-4-P7": "0a34e26f",
  "QA01-4-4-P8": "162e859f",
  "QA01-4-4-P9": "89538ede",
  "QA01-4-4-P10": "c8e48863"
};
const files=['practice','ratio-practice','averages-practice','profit-loss-practice','interest-practice','mixtures-practice','ages-practice','work-practice','pipes-practice','distance-practice','trains-practice','boats-practice'];
test('Arithmetic inventory: 2040 MCQs, 204 concepts, ten variants per concept',()=>{
 const rows=files.flatMap(load);assert.equal(rows.length,2040);
 assert.equal(new Set(rows.map(q=>q.id)).size,2040);
 const counts=new Map();for(const q of rows)counts.set(q.concept,(counts.get(q.concept)||0)+1);
 assert.equal(counts.size,204);for(const [id,count] of counts)assert.equal(count,10,id);
});
test('Phase 3 batch 1: independently recompute all 150 Speed Maths and Percentages answers',()=>{
 const rows=load('practice');assert.equal(rows.length,150);assert.equal(Object.keys(reviewed).length,150);
 for(const q of rows){
   assert.equal(snapshot(q),reviewed[q.id],q.id+' content changed: review prompt, solution and calculation rule');
   const expected=calculate(q);
   assert.ok(close(expected,Number(q.answer)),q.id+' expected '+expected+' got '+q.answer);
   assert.equal(q.options.length,5,q.id+' option count');
   assert.equal(q.options.filter(o=>close(expected,Number(o))).length,1,q.id+' must have exactly one correct option');
 }
});
