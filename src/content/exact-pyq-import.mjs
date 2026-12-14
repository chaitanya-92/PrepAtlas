import {exactPYQ,authoredSteps} from './chapter-mastery.mjs';
const text=x=>typeof x==='string'&&!!x.trim();
const normal=x=>String(x).normalize('NFKC').trim().replace(/\s+/g,' ').toLowerCase();
export function mergeExactPYQ(existing,incoming,chapters){
 if(!Array.isArray(existing)||!Array.isArray(incoming)||!incoming.length)throw Error('Expected a nonempty array of full question records.');
 const result=[...existing],ids=new Set(existing.map(q=>q.id)),sourceIds=new Set(existing.map(q=>[q.pyq.year,normal(q.pyq.shift),q.pyq.questionNumber].join('|'))),stems=new Set(existing.map(q=>JSON.stringify([normal(q.passage||''),normal(q.prompt),q.options.map(normal).sort()])));
 for(const raw of incoming){
  const q={...raw,source:'exact-pyq',reviewStatus:'verified-exact'};
  if(!text(q.id)||!q.id.startsWith('exact-mahcet-')||!chapters.includes(q.chapter)||!text(q.type)||!['Easy','Medium','Hard'].includes(q.difficulty)||!Number.isFinite(q.expected)||q.expected<=0||
    !exactPYQ(q)||q.options.some(x=>!text(x)&&!(typeof x==='number'&&Number.isFinite(x)))||
    authoredSteps(q.solution).length<2||/^(?:open|locate|read) (?:the )?(?:original|source|provider)/i.test(q.prompt)||
    (q.passage!==undefined&&!text(q.passage))||q.setId)
   throw Error('Missing complete exact question, permitted paper evidence, key evidence or worked solution: '+String(q.id));
  const ref=[q.pyq.year,normal(q.pyq.shift),q.pyq.questionNumber].join('|'),stem=JSON.stringify([normal(q.passage||''),normal(q.prompt),q.options.map(normal).sort()]);
  if(ids.has(q.id)||sourceIds.has(ref)||stems.has(stem))throw Error('Duplicate exact question: '+q.id);
  ids.add(q.id);sourceIds.add(ref);stems.add(stem);result.push(q);
 }
 return result;
}
