import rawModules from './number-series.json';
import details from './number-series-lessons.json';
import alphabetModules from './alphabet-series.json';
import alphanumericModules from './alphanumeric-series.json';
import continuousModules from './continuous-pattern-series.json';
import alphabetTest from './alphabet-test.json';
import numberTest from './number-test.json';
import missingCharacter from './missing-character.json';
import curriculum from './curriculum.json';
import questions from './practice.json';
export type LessonDetail={explanation:string;shortcut:string;variant:{question:string;answer:string;solution:string};check:{question:string;answer:string;feedback:string}};
export type LessonDiagram={layout:string;cells:string[][]};
export type Concept=LessonDetail & {diagrams?:{example:LessonDiagram;variant:LessonDiagram;check:LessonDiagram};id:string;title:string;clue:string;example:string;answer:string;solution:string;method:string;trap:string;seconds:number;part:string;chapter:string;number:string;localNumber:string};
type RawConcept=Omit<Concept,'part'|'chapter'|'number'|'localNumber'>;
type RawModule={id:string;title:string;concepts:RawConcept[]};
export type Module={id:string;title:string;number:string;concepts:Concept[]};
const pad=(n:number)=>String(n).padStart(2,'0');
function makePart(chapter:string,title:string,partIndex:number,raw:RawModule[]){
 const chapterIndex=curriculum[0].chapters.indexOf(chapter)+1;
 return {title,number:pad(partIndex),modules:raw.map((m,mi):Module=>({...m,number:pad(mi+1),concepts:m.concepts.map((c,ci)=>({...c,chapter,part:title,number:[chapterIndex,partIndex,mi+1,ci+1].map(pad).join('.'),localNumber:[mi+1,ci+1].map(pad).join('.')}))}))};
}
const numberModules=rawModules.map(m=>({...m,concepts:m.concepts.map(c=>({...c,...(details as Record<string,LessonDetail>)[c.id]}))}));
export const parts=[makePart('Series','Number Series',1,numberModules),makePart('Series','Alphabet Series',2,alphabetModules),makePart('Series','Alphanumeric Series',3,alphanumericModules),makePart('Series','Continuous Pattern Series',4,continuousModules)];
export const learningChapters=[{title:'Series',parts},{title:'Alphabet Test',parts:[makePart('Alphabet Test','Alphabet Test',1,alphabetTest)]},{title:'Number Test',parts:[makePart('Number Test','Number Test',1,numberTest)]},{title:'Missing Character',parts:[makePart('Missing Character','Missing Character',1,missingCharacter)]}];
export const modules=learningChapters.flatMap(c=>c.parts.flatMap(p=>p.modules));
export const concepts=modules.flatMap(m=>m.concepts);
export {curriculum,questions};
export type Question=(typeof questions)[number];
