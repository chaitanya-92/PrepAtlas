// Phase 6.5: separately calculated holdout answers from narrative source data.
// Author-created sets are not independently calibrated or verified PYQs.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
function sum(xs){return xs.reduce((a,b)=>a+b,0)}
function dot(a,b){return sum(a.map((v,i)=>v*b[i]))}
function winner(xs){const m=Math.max(...xs),ix=xs.flatMap((x,i)=>x===m?[i]:[]);return ix.length===1?"ABCD"[ix[0]]:"Tie"}
function calculate(s){
 const n=[...s.context.matchAll(/\d+(?:\.\d+)?/g)].map(m=>+m[0]),[a,b,c,d,e,f,g,h,i,j,k,l,m,o,p,r]=n;
 switch(+s.id.split("-").at(-1)){
 case 1:{const raw=[],norm=[];for(let z=0;z<16;z+=4){raw.push(n[z]+n[z+2]);norm.push(50*(n[z]/n[z+1]+n[z+2]/n[z+3]))}return [winner(raw),winner(norm),norm[0],raw[2]-raw[1]]}
 case 2:{const pass=dot([b,d,f],[c,e,g]),cap=a*(c+e+g);return [pass,cap,100*pass/cap,(a-d)*e]}
 case 3:{let x=a;const v=[b,c,d].map((y,z)=>x+=y-[e,f,g][z]-[h,i,j][z]);return [...v,e+f+g+h+i+j]}
 case 4:{const cast=[a*d/100,b*e/100,c*f/100],bad=dot(cast,[g,h,i])/100;return [sum(cast),cast[1]*(1-h/100),bad,100*(sum(cast)-bad)/(a+b+c)]}
 case 5:{const rev=a*b*(1-c/100)+d*e*(1-f/100),profit=rev-a*h-d*i;return [rev,rev*g/100,profit,100*profit/rev]}
 case 6:{const bills=[a,b,c].map(x=>d+Math.min(x,f)*e+Math.min(Math.max(x-f,0),h)*g+Math.max(x-f-h,0)*i);return [...bills,sum(bills)]}
 case 7:{const reject=[a*d/100,b*e/100,c*f/100],recovered=dot(reject,[g,h,i])/100;return [sum(reject),recovered,a+b+c-sum(reject)+recovered,f*(1-i/100)]}
 case 8:{const cap=(a+b+c)*d;return [cap,100*g/(c*d),100*(e+f+g)/cap,b*d-f]}
 case 9:{const reserve=a*(1-(b+c+d+e)/100);return [reserve,a*d/100-g,reserve-f+g,100*(a*b/100+f)/a]}
 case 10:{const costs=[b*f/100,c*g/100,d*h/100];return [costs[0],costs[1],sum(costs),100*sum(costs)/a]}
 case 11:{const fin=[a*b/100,c*d/100,e*f/100],dist=dot(fin,[g/h,i/j,k/l]);return [sum(fin),dist,100*dist/sum(fin),e-fin[2]]}
 case 12:{const freight=dot([a,b,c],[d,e,f]),ins=freight*g/100;return [freight,ins,freight+ins+3*h,freight/(a+b+c)]}
 case 13:{const principals=[a*b,c*d,e*f],loss=principals.map((v,z)=>v*[g,h,i][z]/100);return [sum(principals),loss[1],sum(loss),100*sum(loss)/sum(principals)]}
 case 14:{const avail=[a-b,a-c,a-d],req=dot(avail,[e,f,g]);return [sum(avail),100*avail[1]/a,req,a*(e+f+g)-req]}
 case 15:{const std=b*sum([f,g,h,i])/100,prem=d*sum([j,k,l,m])/100;return [std,prem,std*c+prem*e,a*(b+d)-std-prem]}
 case 16:{const time=b+d+f+g,dist=a+c+e,fuel=h+i+j;return [time,dist/time,dist/fuel,100*i/fuel]}
 case 17:{const progress=dot([a,b,c,d],[e,f,g,h])/100,next=progress+(b+c)*i/100;return [progress,next,100-next,b*f/100]}
 case 18:{const x=a*b*e,y=c*d*f,fee=(x+y)*g/100;return [x,y,fee,x+y-fee]}
 case 19:{const rates=[...s.context.matchAll(/(\d+)%/g)].map(x=>+x[1]),pop=[...s.context.matchAll(/Town [AB] has (\d+)/g)].map(x=>+x[1]);const [x,y]=pop,[u,v,w,z]=rates;const child=(x*u+y*w)/100,work=(x*v+y*z)/100,old=x+y-child-work;return [child,old,100*work/(x+y),100*(child+old)/work]}
 case 20:{const leak=dot([a,b,c],[d,e,f])/100,extra=c*(f-g)/100;return [a+b+c-leak,leak,extra,100*(leak-extra)/(a+b+c)]}
 case 21:{const x=a*(1-h/100),y=d*(1-i/100),rev=x*c+y*f,profit=rev-(x+y)*g;return [x+y,rev,profit,100*profit/rev]}
 case 22:{const x=a*(c-d/60),y=b*(c-e/60),good=x+y-f-g;return [x,y,good,good/(2*c)]}
 case 23:{const interest=(a*b+c*d+e*f)/100,tax=interest*g/100;return [interest,tax,100*interest/(a+c+e),a+c+e+interest-tax]}
 case 24:{let best=0;for(let x=0;x<=f;x++)for(let y=0;y<=g;y++)if(b*x+d*y<=e)best=Math.max(best,a*x+c*y);return [a/b,Math.min(g,Math.floor((e-b*f)/d)),best,e-50*b-40*d]}
 case 25:return [100*c/b,100*c/a,100*(c+a-b)/a,100*(a-b)/a];
 case 26:return [100*d/b,100*(c+d)/(a+b),100*d/(c+d),100*(a-c)/(a+b-c-d)];
 case 27:{const cost=a+d+g,click=b+e+h,sales=c+f+i,rates=[a/c,d/f,g/i];const min=Math.min(...rates),ix=rates.flatMap((x,z)=>x===min?[z]:[]);return [cost/click,100*sales/click,sales*j-cost,ix.length===1?"ABC"[ix[0]]:"Tie"]}
 case 28:{const rev=a*b+c*d+e*f,cost=(a+c+e)*g;return [rev,cost,e*(f-g),(rev-cost)/(a+c+e)]}
 case 29:{const total=a+b+c,now=dot([a,b,c],[d,e,f])/100,next=(total-now)/2;return [now,next,now+next,100*(total-now-next)/total]}
 case 30:{const y=a/(2*b+c),x=2*y;return [y,x,x*d+y*e,Math.floor(a*(1+f/100)/(2*b+c))]}
 default:throw Error(s.id);
 }}
function expected(q,s){const v=calculate(s)[+q.id.match(/Q(\d+)$/)[1]-1];return typeof v==="number"&&/two decimals/i.test(q.prompt)?Math.round((v+Number.EPSILON)*100)/100:v}
function eq(a,b){return typeof a==="number"&&typeof b==="number"?Math.abs(a-b)<1e-7:String(a)===String(b)}
function fingerprint(x){let h=2166136261;for(const ch of JSON.stringify(x))h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return h.toString(16).padStart(8,"0")}
const baseline={
  "di-holdout-01-Q1": "41de093c",
  "di-holdout-01-Q2": "0219110d",
  "di-holdout-01-Q3": "13856e23",
  "di-holdout-01-Q4": "4e4921ad",
  "di-holdout-02-Q1": "18fbe2a7",
  "di-holdout-02-Q2": "f307b335",
  "di-holdout-02-Q3": "ddaee3dc",
  "di-holdout-02-Q4": "93ff9ae5",
  "di-holdout-03-Q1": "e1ce7edc",
  "di-holdout-03-Q2": "2de3cd6b",
  "di-holdout-03-Q3": "a55dd18c",
  "di-holdout-03-Q4": "582b43bd",
  "di-holdout-04-Q1": "d6c86750",
  "di-holdout-04-Q2": "bfb328b9",
  "di-holdout-04-Q3": "162b7503",
  "di-holdout-04-Q4": "074be7f1",
  "di-holdout-05-Q1": "c0eeb72d",
  "di-holdout-05-Q2": "f3dc4722",
  "di-holdout-05-Q3": "ba87e3eb",
  "di-holdout-05-Q4": "d08a5725",
  "di-holdout-06-Q1": "6db82a4c",
  "di-holdout-06-Q2": "14cc8cfb",
  "di-holdout-06-Q3": "b5069482",
  "di-holdout-06-Q4": "69f017f6",
  "di-holdout-07-Q1": "a2eb5d4b",
  "di-holdout-07-Q2": "b22d92d8",
  "di-holdout-07-Q3": "a5443ef8",
  "di-holdout-07-Q4": "2f7257be",
  "di-holdout-08-Q1": "00534781",
  "di-holdout-08-Q2": "29bdfc27",
  "di-holdout-08-Q3": "b89852b8",
  "di-holdout-08-Q4": "579a5caf",
  "di-holdout-09-Q1": "8f773831",
  "di-holdout-09-Q2": "afd15f46",
  "di-holdout-09-Q3": "20197628",
  "di-holdout-09-Q4": "466f572c",
  "di-holdout-10-Q1": "980e1a8d",
  "di-holdout-10-Q2": "f519a64f",
  "di-holdout-10-Q3": "8683b16f",
  "di-holdout-10-Q4": "ffed6df3",
  "di-holdout-11-Q1": "c99e063d",
  "di-holdout-11-Q2": "2f33f933",
  "di-holdout-11-Q3": "82f0b203",
  "di-holdout-11-Q4": "9c226337",
  "di-holdout-12-Q1": "317f399a",
  "di-holdout-12-Q2": "57b9852a",
  "di-holdout-12-Q3": "1c5dc9c3",
  "di-holdout-12-Q4": "e76ef02f",
  "di-holdout-13-Q1": "c05c75a6",
  "di-holdout-13-Q2": "0a1e2044",
  "di-holdout-13-Q3": "30ff6533",
  "di-holdout-13-Q4": "ac9f55ab",
  "di-holdout-14-Q1": "a075918c",
  "di-holdout-14-Q2": "1d55dbf8",
  "di-holdout-14-Q3": "f870c8b6",
  "di-holdout-14-Q4": "210fffe8",
  "di-holdout-15-Q1": "32fe3615",
  "di-holdout-15-Q2": "fde3e0ec",
  "di-holdout-15-Q3": "ebce9011",
  "di-holdout-15-Q4": "0cb57376",
  "di-holdout-16-Q1": "42c9d058",
  "di-holdout-16-Q2": "8dd6d727",
  "di-holdout-16-Q3": "049d7f2a",
  "di-holdout-16-Q4": "216a1dd3",
  "di-holdout-17-Q1": "8bbc028d",
  "di-holdout-17-Q2": "4979f3c5",
  "di-holdout-17-Q3": "f5f62065",
  "di-holdout-17-Q4": "d0b885c9",
  "di-holdout-18-Q1": "420a4c68",
  "di-holdout-18-Q2": "dccc9d36",
  "di-holdout-18-Q3": "852d5d11",
  "di-holdout-18-Q4": "dbabb5a1",
  "di-holdout-19-Q1": "4469bf39",
  "di-holdout-19-Q2": "43d0ee98",
  "di-holdout-19-Q3": "ccba4370",
  "di-holdout-19-Q4": "4bef558a",
  "di-holdout-20-Q1": "51656d6f",
  "di-holdout-20-Q2": "c04c4458",
  "di-holdout-20-Q3": "8647dec6",
  "di-holdout-20-Q4": "f2058f7f",
  "di-holdout-21-Q1": "539b16f7",
  "di-holdout-21-Q2": "3e5dda2d",
  "di-holdout-21-Q3": "a8778716",
  "di-holdout-21-Q4": "54cbc968",
  "di-holdout-22-Q1": "38f753d9",
  "di-holdout-22-Q2": "c6d4c935",
  "di-holdout-22-Q3": "425bc146",
  "di-holdout-22-Q4": "86601126",
  "di-holdout-23-Q1": "a6dd71c4",
  "di-holdout-23-Q2": "cd6609f7",
  "di-holdout-23-Q3": "3c4bc9b8",
  "di-holdout-23-Q4": "a9a7db81",
  "di-holdout-24-Q1": "41862d80",
  "di-holdout-24-Q2": "00767198",
  "di-holdout-24-Q3": "3997cab9",
  "di-holdout-24-Q4": "b8168341",
  "di-holdout-25-Q1": "52220344",
  "di-holdout-25-Q2": "78e048ab",
  "di-holdout-25-Q3": "cb3dbb60",
  "di-holdout-25-Q4": "7e0412e3",
  "di-holdout-26-Q1": "b8ec419c",
  "di-holdout-26-Q2": "1c798e8e",
  "di-holdout-26-Q3": "975a94d4",
  "di-holdout-26-Q4": "e132804d",
  "di-holdout-27-Q1": "b0d8b1bc",
  "di-holdout-27-Q2": "2966aeaa",
  "di-holdout-27-Q3": "5b08790c",
  "di-holdout-27-Q4": "ab4e90fc",
  "di-holdout-28-Q1": "52cdf8bb",
  "di-holdout-28-Q2": "989d524e",
  "di-holdout-28-Q3": "6170de0c",
  "di-holdout-28-Q4": "fcb1976f",
  "di-holdout-29-Q1": "bb626449",
  "di-holdout-29-Q2": "12c9d46d",
  "di-holdout-29-Q3": "f6449c63",
  "di-holdout-29-Q4": "88730708",
  "di-holdout-30-Q1": "09edb904",
  "di-holdout-30-Q2": "0501b3c1",
  "di-holdout-30-Q3": "26490f13",
  "di-holdout-30-Q4": "d3759485",
  "di-holdout-01": "c84b57ea",
  "di-holdout-02": "70651617",
  "di-holdout-03": "0fd9bea8",
  "di-holdout-04": "55c2d533",
  "di-holdout-05": "69080173",
  "di-holdout-06": "37288026",
  "di-holdout-07": "7c08301e",
  "di-holdout-08": "ca9ff2c3",
  "di-holdout-09": "b753f33c",
  "di-holdout-10": "a879a1e1",
  "di-holdout-11": "7f6c3c80",
  "di-holdout-12": "343103ec",
  "di-holdout-13": "42402d53",
  "di-holdout-14": "09aef0fc",
  "di-holdout-15": "0ded6f5d",
  "di-holdout-16": "ae80567a",
  "di-holdout-17": "48915cfc",
  "di-holdout-18": "0f8ba084",
  "di-holdout-19": "e4c270d7",
  "di-holdout-20": "989ce73f",
  "di-holdout-21": "6a22428f",
  "di-holdout-22": "5e0f80a4",
  "di-holdout-23": "55e1a5e4",
  "di-holdout-24": "c54658c9",
  "di-holdout-25": "3c7b01e9",
  "di-holdout-26": "b494433c",
  "di-holdout-27": "27c99aaf",
  "di-holdout-28": "8eb04b3b",
  "di-holdout-29": "130500f7",
  "di-holdout-30": "c92435b9"
};
const load=type=>JSON.parse(readFileSync(new URL('../src/content/quant/di-holdout-'+type+'.json',import.meta.url),'utf8'));
test('Phase 6.5: 30 original holdout sets and 120 independent answer checks',()=>{
 const sets=load('sets'),rows=load('practice');assert.equal(sets.length,30);assert.equal(rows.length,120);assert.equal(new Set(sets.map(s=>s.id)).size,30);assert.equal(new Set(rows.map(q=>q.id)).size,120);
 for(const s of sets){assert.equal(fingerprint(s),baseline[s.id],s.id+' dataset changed');assert.equal(rows.filter(q=>q.setId===s.id).length,4);assert.ok(s.targetSeconds>0);}
 for(const q of rows){assert.equal(fingerprint(q),baseline[q.id],q.id+' changed');const v=expected(q,sets.find(s=>s.id===q.setId));assert.ok(eq(v,q.answer),q.id+' expected '+v+' got '+q.answer);assert.equal(q.options.length,5);assert.equal(q.options.filter(o=>eq(v,o)).length,1,q.id+' unique option');}
});
