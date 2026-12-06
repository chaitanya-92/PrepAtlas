// Only display operation labels for a verified constant gap or ratio, or an explicit difference-family lesson.
function number(s){const t=s.trim().replace(/−/g,'-');if(/^[+-]?\d+(\.\d+)?$/.test(t))return Number(t);const m=t.match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);return m&&+m[2]!==0?+m[1]/+m[2]:NaN;}
const fmt=n=>String(Number(n.toFixed(8))).replace(/^-/, '−');
const equal=(a,b)=>Math.abs(a-b)<=1e-9*Math.max(1,Math.abs(a),Math.abs(b));
export function seriesTrace(id,prompt,answer){
 const tokens=prompt.trim().replace(/[.。]$/,'').split(',').map(t=>t.trim());
 if(tokens.length<4||tokens.at(-1)!=='?'||tokens.slice(0,-1).some(t=>!Number.isFinite(number(t)))||!Number.isFinite(number(answer)))return null;
 const values=[...tokens.slice(0,-1),String(answer)],nums=values.map(number),gaps=nums.slice(1).map((v,i)=>v-nums[i]);
 const ratio=nums.slice(1).map((v,i)=>nums[i]===0?NaN:v/nums[i]);
 const constantGap=gaps.every(g=>equal(g,gaps[0]));
 const constantRatio=ratio.every(r=>Number.isFinite(r)&&equal(r,ratio[0]));
 if(constantGap&&['1A-1','1A-2','1A-8','1A-9'].includes(id))return {values,labels:gaps.map(g=>g>=0?'+'+fmt(g):fmt(g)),note:'Every signed difference is '+fmt(gaps[0])+'.'};
 if(constantRatio&&['1A-3','1A-4','1A-8','1A-9','1D-13'].includes(id))return {values,labels:ratio.map(r=>'×'+fmt(r)),note:'Every consecutive ratio is '+fmt(ratio[0])+'.'};
 if(/^1B-[1-9]$/.test(id)){const row=gaps.slice(1).map((g,i)=>g-gaps[i]);return {values,labels:gaps.map(g=>g>=0?'+'+fmt(g):fmt(g)),note:'First differences: '+gaps.map(fmt).join(', ')+'. '+(row.every(r=>equal(r,row[0]))?'Constant second difference: '+fmt(row[0])+'.':'Compare the gap pattern with the worked rule.')}};
 return null;
}
