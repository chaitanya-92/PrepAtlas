// Historical appearance bounds, not a predictive probability model.
// Only unambiguous chapter names and explicitly documented aliases count.
const aliases={
 'Logical Reasoning':{'Seating Arrangements (linear set)':'Seating Arrangements','Venn Diagrams (set)':'Venn Diagrams'},
 'Abstract Reasoning':{'Classification':'Figure Classification'},
 'Quantitative Aptitude':{'Data Interpretation (two sets)':'Data Interpretation'}
};
export function chapterAppearance(records,subject,chapter){
 const seen=new Map();
 for(const r of records){
  if(r.section!==subject||!Array.isArray(r.rows)||!r.rows.length||!Number.isInteger(r.total)||r.total<=0||r.rows.some(x=>!Number.isInteger(x.count)||x.count<0)||r.rows.reduce((n,x)=>n+x.count,0)>r.total||new Set(r.rows.map(x=>x.topic)).size!==r.rows.length)continue;
  const k=r.year+'|'+r.slot,exact=r.rows.filter(x=>x.topic===chapter),partial=r.rows.filter(x=>aliases[subject]?.[x.topic]===chapter);
  // A positive named count proves reported appearance. A partial zero cannot prove absence.
  const status=[...exact,...partial].some(x=>x.count>0)?'present':exact.length===1&&exact[0].count===0?'absent':'unknown';
  const old=seen.get(k);
  if(old){if(old.status!==status){if(old.status==='unknown')old.status=status;else if(status!=='unknown'){old.status='unknown';old.conflict=true;}}}
  else seen.set(k,{year:r.year,slot:r.slot,status,source:r.source,conflict:false});
 }
 const sessions=[...seen.values()].map(({conflict,...s})=>({...s,status:conflict?'unknown':s.status}));
 const present=sessions.filter(s=>s.status==='present').length,absent=sessions.filter(s=>s.status==='absent').length,total=sessions.length,unknown=total-present-absent;
 return {total,present,absent,unknown,lower:total?100*present/total:null,upper:total?100*(present+unknown)/total:null,sessions};
}
