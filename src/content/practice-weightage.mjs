// The catalog is keyed by source question ID. Related practice tags ("also")
// link to the same record and must not increase its historical weight.
export function primaryCounts(items){
 const counts=Object.create(null);
 for(const {chapter,topic} of items){
  const parts=counts[chapter]??=Object.create(null);
  const key=topic||'';
  parts[key]=(parts[key]||0)+1;
 }
 return counts;
}

function percent(count,base){
 if(!base)return '—';
 if(count>0&&count/base<.001)return '<0.1%';
 return Number((100*count/base).toFixed(1))+'%';
}

export function practiceWeightage(curriculum,counts){
 const totals=new Map();
 for(const [category,parts] of Object.entries(counts)){
  totals.set(category,Object.values(parts).reduce((a,b)=>a+b,0));
 }
 const sizes=curriculum.map(s=>s.chapters.reduce((n,c)=>n+(totals.get(c)||0),0));
 const all=sizes.reduce((a,b)=>a+b,0);
 const sections={},categories={};
 curriculum.forEach(({title,chapters},i)=>{
  sections[title]=percent(sizes[i],all);
  for(const c of chapters)categories[c]=percent(totals.get(c)||0,sizes[i]);
 });
 function chapterShares(category,topics){
  const parts=counts[category]||{},total=totals.get(category)||0;
  const untagged=parts['']||0;
  const shares={};
  for(const {value,part} of topics){
   // Mixed practice includes every item, including category-only records.
   // An unassigned question is not evidence that a chapter had zero weight.
   shares[value]=part&&untagged&&!parts[part]?'—':percent(part?(parts[part]||0):total,total);
  }
  return {shares,unassigned:untagged?percent(untagged,total):null};
 }
 function inSection(section,category,part){
  const i=curriculum.findIndex(s=>s.title===section);
  return percent(counts[category]?.[part]||0,sizes[i]);
 }
 return {sections,categories,chapterShares,inSection};
}
