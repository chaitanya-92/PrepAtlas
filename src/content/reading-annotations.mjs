import {passageParagraphs} from './reading-layout.mjs';
export const categories=['highlight','evidence','contrast','vocabulary'];
export const categoryLabels={highlight:'Key idea',evidence:'Evidence',contrast:'Contrast',vocabulary:'Vocabulary'};
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
export function passageKey(source){let h=2166136261;for(let i=0;i<source.length;i++){h^=source.charCodeAt(i);h=Math.imul(h,16777619)}return 'passage-'+source.length+'-'+(h>>>0).toString(16)}
// Offsets are UTF-16, matching DOM Range. Original passage text is stored and checked exactly.
export function passageLayout(source){let start=0;return passageParagraphs(source).map((text,index)=>{const p={text,index,start,end:start+text.length};start=p.end+2;return p})}
export function canonicalPassage(source){return passageLayout(source).map(p=>p.text).join('\n\n')}
export function validAnnotationBook(book,exam=false){
 if(!object(book))return false;
 return Object.entries(book).every(([key,entry])=>{
  if(!object(entry)||typeof entry.source!=='string'||passageKey(entry.source)!==key||typeof entry.title!=='string'||typeof entry.note!=='string'||!Array.isArray(entry.marks)||entry.marks.length>200||entry.note.length>4000||exam&&entry.note!=='')return false;
  const text=canonicalPassage(entry.source),ids=new Set();let end=0;
  return entry.marks.every(m=>{if(!object(m)||typeof m.id!=='string'||!m.id||ids.has(m.id)||!categories.includes(m.kind)||exam&&m.kind!=='highlight'||!Number.isInteger(m.start)||!Number.isInteger(m.end)||m.start<end||m.end<=m.start||m.end>text.length||typeof m.quote!=='string'||m.quote!==text.slice(m.start,m.end)||!m.quote.trim()||typeof m.note!=='string'||m.note.length>2000||exam&&m.note!=='')return false;ids.add(m.id);end=m.end;return true});
 });
}
export function entryFor(book,source,title=''){const saved=book[passageKey(source)];return saved?.source===source?saved:{source,title,note:'',marks:[]}}
export function updateEntry(book,source,title,updater){
 const key=passageKey(source);if(book[key]&&book[key].source!==source)throw Error('Passage key collision; existing notes were preserved.');
 const entry=updater(entryFor(book,source,title));
 const next={...book};if(!entry.note&&!entry.marks.length)delete next[key];else next[key]=entry;
 if(!validAnnotationBook({[key]:entry}))throw Error('Invalid passage annotation');return next;
}
export function addAnnotation(entry,start,end,kind,id){
 const text=canonicalPassage(entry.source);if(!Number.isInteger(start)||!Number.isInteger(end)||start<0||end>text.length||start>=end||!categories.includes(kind))throw Error('Select passage text first.');
 while(start<end&&/\s/.test(text[start]))start++;while(end>start&&/\s/.test(text[end-1]))end--;
 if(start===end)throw Error('Select non-empty text.');
 if(entry.marks.some(m=>m.start<end&&m.end>start))throw Error('Selection overlaps an existing highlight. Remove that mark first.');
 if(entry.marks.length>=200)throw Error('This passage already contains 200 highlights.');
 return {...entry,marks:[...entry.marks,{id,start,end,kind,quote:text.slice(start,end),note:''}].sort((a,b)=>a.start-b.start)};
}
export function paragraphSegments(paragraph,marks){
 let cursor=paragraph.start;const out=[];
 for(const m of marks){const a=Math.max(paragraph.start,m.start),b=Math.min(paragraph.end,m.end);if(a>=b)continue;if(a>cursor)out.push({text:paragraph.text.slice(cursor-paragraph.start,a-paragraph.start)});out.push({text:paragraph.text.slice(a-paragraph.start,b-paragraph.start),mark:m});cursor=b;}
 if(cursor<paragraph.end)out.push({text:paragraph.text.slice(cursor-paragraph.start)});return out;
}
