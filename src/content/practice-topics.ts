import {concepts,learningChapters,curriculum,type Question} from './index';
import {coreCurriculum,questionFamily} from './chapter-course';
export type PracticeTopic={value:string;label:string;chapter:string;part?:string;subject:string};
const byConcept=new Map(concepts.map(c=>[c.id,c]));
// Present instructional chapters and their named parts, never single worked-example concepts.
export function practiceTopics(subject:string,enrichment=false):PracticeTopic[]{
 const list=(enrichment?curriculum:coreCurriculum).find(s=>s.title===subject)?.chapters||[];
 return list.flatMap(chapter=>{
  const parts=(learningChapters.find(c=>c.title===chapter)?.parts||[]).map(p=>p.title).filter(p=>p!==chapter);
  const named=parts.filter(p=>!(/^(advanced (?:patterns|spatial patterns|geometry and solids|transformations|spatial construction)|unlabelled mixed challenge|multi-object (?:visual mastery|assembly|construction|transformations)|final advanced challenges)$/i.test(p)));
  const base={value:chapter,label:named.length?chapter+' — mixed':chapter,chapter,subject};
  return [base,...named.map(part=>({value:chapter+'::'+part,label:part,chapter,part,subject}))];
 });
}
export function topicForQuestion(q:Question){
 if(q.paperTopic)return q.paperTopic;
 if(q.chapter==='Series'||q.chapter==='Number Series')return questionFamily(q);
 return byConcept.get(q.concept||'')?.part;
}
export function topicMatches(q:Question,chapter:string,part?:string){
 return (q.chapter===chapter||(chapter==='Series'&&q.chapter==='Number Series'))&&(!part||topicForQuestion(q)===part);
}
