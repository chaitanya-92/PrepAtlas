// The CET Cell publishes broad domains. Detailed topics are the registered PrepAtlas curriculum,
// not official chapter-level quotas. Group by exact subject and chapter to avoid alias collisions.
export function buildSyllabusRows(curriculum,concepts,pattern){
 const groups=new Map();
 for(const c of concepts){const k=c.subject+'\u0000'+c.chapter;const a=groups.get(k)||[];a.push(c);groups.set(k,a);}
 return pattern.sections.map(s=>{
  const registered=curriculum.find(c=>c.title===s.subject);
  const chapters=(registered?.chapters||[]).map((chapter,i)=>{
   const items=groups.get(s.subject+'\u0000'+chapter)||[],parts=new Map();
   for(const c of items){const a=parts.get(c.part)||[];a.push({id:c.id,title:c.title,number:c.number});parts.set(c.part,a);}
   return {subject:s.subject,chapter,number:i+1,parts:[...parts].map(([title,topics])=>({title,topics})),total:items.length,firstId:items[0]?.id};
  });
  return {subject:s.subject,questions:s.questions,chapters};
 });
}
export function filterSyllabusRows(sections,subject,query){
 const terms=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 return sections.filter(s=>subject==='All sections'||s.subject===subject).map(s=>({...s,chapters:s.chapters.filter(c=>{
  const hay=[s.subject,c.chapter,...c.parts.flatMap(p=>[p.title,...p.topics.map(t=>t.title)])].join(' ').toLowerCase();
  return terms.every(t=>hay.includes(t));
 })})).filter(s=>s.chapters.length);
}
export function syllabusProgress(chapter,completed){let done=0;for(const p of chapter.parts)for(const t of p.topics)if(completed.has(t.id))done++;return {done,total:chapter.total};}
