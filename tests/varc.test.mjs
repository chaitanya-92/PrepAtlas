
function vocabularyRegistered(index,name){const match=index.match(/id:'vocabulary',title:'Vocabulary',subject:'VARC',questions:\[([^\]]+)\]/);return !!match&&match[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes(name);}
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../src/content/'+p,import.meta.url),'utf8'));
test('Reading Comprehension is registered as VARC and 13 concepts are complete',()=>{
 const curr=read('curriculum.json');assert.equal(curr[1].chapters[0],'Reading Comprehension');
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Reading Comprehension","Reading Comprehension",1,readingComprehension,"VARC")'));
 const entries=read('varc/reading-comprehension.json').flatMap(m=>m.concepts);
 assert.equal(entries.length,13);assert.equal(new Set(entries.map(c=>c.id)).size,13);
 for(const c of entries){assert.ok(c.explanation.length>100);for(const k of ['title','clue','method','shortcut','trap','example','answer','solution'])assert.ok(c[k]);for(const e of [c.variant,c.advanced])assert.ok(e.question&&e.answer&&e.solution&&e.question.includes(e.answer));assert.ok(c.example.includes(c.answer));assert.equal(c.check.options.length,5);assert.equal(new Set(c.check.options).size,5);assert.ok(c.check.options.includes(c.check.answer));assert.ok(c.check.feedback);assert.equal(new Set([c.example,c.variant.question,c.advanced.question,c.check.question]).size,4)}
});
test('Three original RC passages have 12 five-option questions with valid concept links and answers',()=>{
 const entries=read('varc/reading-comprehension.json').flatMap(m=>m.concepts),bank=read('varc/reading-practice.json');
 assert.equal(bank.length,12);assert.equal(new Set(bank.map(q=>q.id)).size,12);assert.equal(new Set(bank.map(q=>q.passage)).size,3);
 for(const p of new Set(bank.map(q=>q.passage)))assert.equal(bank.filter(q=>q.passage===p).length,4);
 for(const q of bank){assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(entries.some(c=>c.id===q.concept));assert.ok(q.solution.length>60&&q.expected>0);}
});

test('Vocabulary: all 17 concepts, six independent exercises each, and 34 timed questions',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Vocabulary","Vocabulary",1,vocabulary,"VARC")'));
 assert.equal(read('curriculum.json')[1].chapters[1],'Vocabulary');
 const modules=read('varc/vocabulary.json'), entries=modules.flatMap(m=>m.concepts),bank=read('varc/vocabulary-practice.json');
 assert.deepEqual(modules.map(m=>m.concepts.length),[4,3,4,3,3]);
 assert.equal(entries.length,17);assert.equal(new Set(entries.map(c=>c.id)).size,17);
 assert.equal(bank.length,34);assert.equal(new Set(bank.map(q=>q.id)).size,34);
 const rc=read('varc/reading-comprehension.json').flatMap(m=>m.concepts);
 assert.equal(new Set([...entries,...rc].map(c=>c.id)).size,30);
 for(const c of entries){
  for(const k of ['title','clue','explanation','method','shortcut','trap','example','answer','solution'])assert.ok(c[k],c.id+' '+k);
  assert.ok(c.explanation.length>100);assert.ok(c.seconds>0);
  for(const x of [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced]){
   assert.ok(x.solution.length>50);const options=x.question.split('\n').slice(1).map(s=>s.slice(3));assert.equal(options.length,5);assert.equal(new Set(options).size,5);assert.ok(options.includes(x.answer));
  }
  assert.equal(c.check.options.length,5);assert.equal(new Set(c.check.options).size,5);assert.ok(c.check.options.includes(c.check.answer));assert.ok(c.check.feedback.length>50);
  const qs=bank.filter(q=>q.concept===c.id);assert.equal(qs.length,2);
  assert.deepEqual(qs.map(q=>q.difficulty),['Medium','Hard']);
  const stems=[c.example.split('\n')[0],c.variant.question.split('\n')[0],c.advanced.question.split('\n')[0],c.check.question,...qs.map(q=>q.prompt)];
  assert.equal(new Set(stems).size,6);
  for(const q of qs){assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution.length>50&&q.expected>0)}
 }
});

test('Grammar: 25 core lessons and 50 distinct timed questions',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Grammar","Grammar",1,grammar,"VARC")'));
 assert.equal(read('curriculum.json')[1].chapters[2],'Grammar');
 const modules=read('varc/grammar.json'), entries=modules.flatMap(m=>m.concepts),bank=read('varc/grammar-practice.json');
 assert.deepEqual(modules.map(m=>m.concepts.length),[4,6,5,5,5]);
 assert.equal(entries.length,25);assert.equal(bank.length,50);assert.equal(new Set(bank.map(q=>q.id)).size,50);
 const existing=['reading-comprehension','vocabulary'].flatMap(f=>read('varc/'+f+'.json').flatMap(m=>m.concepts));
 assert.equal(new Set([...existing,...entries].map(c=>c.id)).size,55);
 for(const c of entries){
  for(const k of ['title','clue','explanation','method','shortcut','trap','example','answer','solution'])assert.ok(c[k],c.id+' '+k);
  assert.ok(c.explanation.length>100&&c.seconds>0);
  for(const x of [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced]){
   const opts=x.question.split('\n').slice(1).map(s=>s.slice(3));assert.equal(opts.length,5);assert.equal(new Set(opts).size,5);assert.ok(opts.includes(x.answer));assert.ok(x.solution.length>30);
  }
  assert.equal(c.check.options.length,5);assert.equal(new Set(c.check.options).size,5);assert.ok(c.check.options.includes(c.check.answer)&&c.check.feedback.length>30);
  const qs=bank.filter(q=>q.concept===c.id);assert.equal(qs.length,2);
  assert.deepEqual(qs.map(q=>q.difficulty),['Medium','Hard']);
  assert.equal(new Set([c.example.split('\n')[0],c.variant.question.split('\n')[0],c.advanced.question.split('\n')[0],c.check.question,...qs.map(q=>q.prompt)]).size,6);
  for(const q of qs){assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer)&&q.solution.length>30&&q.expected>0)}
 }
});

test('Sentence Correction: 15 concepts with 90 separate five-option exercises',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Sentence Correction","Sentence Correction",1,sentenceCorrection,"VARC")'));
 assert.equal(read('curriculum.json')[1].chapters[3],'Sentence Correction');
 const modules=read('varc/sentence-correction.json'),entries=modules.flatMap(m=>m.concepts),bank=read('varc/sentence-correction-practice.json');
 assert.deepEqual(modules.map(m=>m.concepts.length),[3,3,3,3,3]);assert.equal(entries.length,15);assert.equal(bank.length,30);
 assert.equal(new Set(bank.map(q=>q.id)).size,30);
 const previous=['reading-comprehension','vocabulary','grammar'].flatMap(f=>read('varc/'+f+'.json').flatMap(m=>m.concepts));
 assert.equal(new Set([...previous,...entries].map(c=>c.id)).size,70);
 for(const c of entries){
  for(const k of ['title','clue','explanation','method','shortcut','trap','example','answer','solution'])assert.ok(c[k],c.id+' '+k);
  assert.ok(c.explanation.length>100&&c.seconds>0);
  for(const x of [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced]){
   const opts=x.question.split('\n').slice(1).map(s=>s.slice(3));assert.equal(opts.length,5);assert.equal(new Set(opts).size,5);assert.ok(opts.includes(x.answer)&&x.solution.length>30);
  }
  assert.equal(c.check.options.length,5);assert.equal(new Set(c.check.options).size,5);assert.ok(c.check.options.includes(c.check.answer)&&c.check.feedback.length>30);
  const qs=bank.filter(q=>q.concept===c.id);assert.equal(qs.length,2);assert.deepEqual(qs.map(q=>q.difficulty),['Medium','Hard']);
  assert.equal(new Set([c.example.split('\n')[0],c.variant.question.split('\n')[0],c.advanced.question.split('\n')[0],c.check.question,...qs.map(q=>q.prompt)]).size,6);
  for(const q of qs){assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer)&&q.solution.length>30&&q.expected>0)}
 }
});

test('Para Jumbles: 15 lessons, 90 original arrangements and permutation reconstruction',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Para Jumbles","Para Jumbles",1,paraJumbles,"VARC")'));
 assert.equal(read('curriculum.json')[1].chapters[4],'Para Jumbles');
 const modules=read('varc/para-jumbles.json'),entries=modules.flatMap(m=>m.concepts),bank=read('varc/para-jumbles-practice.json');
 assert.deepEqual(modules.map(m=>m.concepts.length),[3,3,3,3,3]);assert.equal(entries.length,15);assert.equal(bank.length,30);
 assert.equal(new Set(bank.map(q=>q.id)).size,30);
 const previous=['reading-comprehension','vocabulary','grammar','sentence-correction'].flatMap(f=>read('varc/'+f+'.json').flatMap(m=>m.concepts));
 assert.equal(new Set([...previous,...entries].map(c=>c.id)).size,85);
 const unique=new Set();
 function verify(v,prompt,answer,options,solution){
  const n=v.ordered.length,letters='ABCDE'.slice(0,n);
  assert.ok(n===4||n===5);assert.deepEqual(v.display.slice().sort((a,b)=>a-b),Array.from({length:n},(_,i)=>i));
  assert.equal(Array.from({length:n},(_,i)=>letters[v.display.indexOf(i)]).join(''),answer);
  assert.ok(v.display.some((x,i)=>x!==i));assert.equal(new Set(v.ordered).size,n);
  for(let i=0;i<n;i++)assert.ok(prompt.includes(letters[i]+'. '+v.ordered[v.display[i]]));
  assert.ok(solution.includes(v.ordered.join(' '))&&solution.includes(v.why));
  assert.ok(!unique.has(v.ordered.join(' ')));unique.add(v.ordered.join(' '));
  if(options){assert.equal(options.length,5);assert.equal(new Set(options).size,5);assert.ok(options.includes(answer));for(const o of options)assert.equal(o.split('').sort().join(''),letters)}
 }
 for(const c of entries){
  assert.ok(c.explanation.length>100&&c.method&&c.trap&&c.shortcut&&c.seconds>0);
  const items=[{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced,{question:c.check.question,answer:c.check.answer,solution:c.check.feedback}];
  assert.equal(c.verification.length,4);
  items.forEach((x,i)=>verify(c.verification[i],x.question,x.answer,c.verification[i].options,x.solution));
  if(c.check.options)assert.deepEqual(c.check.options,c.verification[3].options);else assert.equal(c.title,'Independent ordering without options');
  const qs=bank.filter(q=>q.concept===c.id);assert.equal(qs.length,2);
  qs.forEach(q=>verify(q.verification,q.prompt,q.answer,q.options,q.solution));
 }
 assert.equal(unique.size,90);
});

test('Para Completion: 13 lessons, 78 distinct original passages, valid gap reconstruction',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Para Completion","Para Completion",1,paraCompletion,"VARC")'));
 assert.equal(read('curriculum.json')[1].chapters[5],'Para Completion');
 const modules=read('varc/para-completion.json'),entries=modules.flatMap(m=>m.concepts),bank=read('varc/para-completion-practice.json');
 assert.deepEqual(modules.map(m=>m.concepts.length),[3,3,3,4]);assert.equal(entries.length,13);assert.equal(bank.length,26);assert.equal(new Set(bank.map(q=>q.id)).size,26);
 const previous=['reading-comprehension','vocabulary','grammar','sentence-correction','para-jumbles'].flatMap(f=>read('varc/'+f+'.json').flatMap(m=>m.concepts));
 assert.equal(new Set([...previous,...entries].map(c=>c.id)).size,98);
 const unique=new Set();
 function verify(stem,answer,options,solution){
  const paragraph=stem.split('\n')[1];assert.ok(paragraph);assert.equal(paragraph.split('___').length,2);
  assert.equal(options.length,5);assert.equal(new Set(options).size,5);assert.ok(options.includes(answer));
  assert.ok(solution.includes('Completed paragraph: '+paragraph.replace('___',answer)));
  assert.ok(!unique.has(paragraph));unique.add(paragraph);
 }
 for(const c of entries){
  assert.ok(c.explanation.length>100&&c.method&&c.trap&&c.shortcut&&c.seconds>0);
  for(const x of [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced])verify(x.question,x.answer,x.question.split('\n\n')[1].split('\n').map(s=>s.slice(3)),x.solution);
  verify(c.check.question,c.check.answer,c.check.options,c.check.feedback);
  const qs=bank.filter(q=>q.concept===c.id);assert.equal(qs.length,2);assert.deepEqual(qs.map(q=>q.difficulty),['Medium','Hard']);for(const q of qs)verify(q.prompt,q.answer,q.options,q.solution);
 }
 assert.equal(unique.size,78);
});
test('Shared LR and VARC typography uses bundled font tokens and common learning components',()=>{
 const css=readFileSync(new URL('../src/shared/styles.css',import.meta.url),'utf8');
 const main=readFileSync(new URL('../src/main.tsx',import.meta.url),'utf8');
 const learning=readFileSync(new URL('../src/features/Learning.tsx',import.meta.url),'utf8');
 const practice=readFileSync(new URL('../src/features/Practice.tsx',import.meta.url),'utf8');
 assert.ok(css.includes('--font-body:Inter,system-ui,sans-serif'));assert.ok(css.includes('--font-heading:var(--font-body)'));assert.ok(css.includes('--font-example:var(--font-body)'));assert.doesNotMatch(css,/IBM Plex Mono|Manrope|font-family:\s*monospace/);
 assert.ok(css.includes('.lesson-course .example,.concept-number,.lesson-nav-position{font-family:var(--font-example)}'));
 for(const weight of [400,500,600,700])assert.ok(main.includes('@fontsource/inter/'+weight+'.css'));assert.doesNotMatch(main,/@fontsource\/(manrope|ibm-plex-mono)/);
 assert.ok(learning.includes('<ConceptLesson key={c.id} concept={c}'));assert.ok(practice.includes('<AssessmentLayout passage={q.passage}'));assert.ok(practice.includes('<PassageReader text={x.passage}'));const shared=readFileSync(new URL('../src/shared/study-content.css',import.meta.url),'utf8');assert.ok(shared.includes('font-family:var(--font-body,Inter,system-ui,sans-serif)'));
});

test('Para Summary: 14 lessons, 84 distinct passages and valid five-option answer keys',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Para Summary","Para Summary",1,paraSummary,"VARC")'));
 assert.equal(read('curriculum.json')[1].chapters[6],'Para Summary');
 const modules=read('varc/para-summary.json'),entries=modules.flatMap(m=>m.concepts),bank=read('varc/para-summary-practice.json');
 assert.deepEqual(modules.map(m=>m.concepts.length),[3,3,3,3,2]);assert.equal(entries.length,14);assert.equal(bank.length,28);assert.equal(new Set(bank.map(q=>q.id)).size,28);
 const previous=['reading-comprehension','vocabulary','grammar','sentence-correction','para-jumbles','para-completion'].flatMap(f=>read('varc/'+f+'.json').flatMap(m=>m.concepts));
 assert.equal(new Set([...previous,...entries].map(c=>c.id)).size,112);
 const unique=new Set();
 function verify(stem,answer,options,solution){
  const paragraph=stem.split('\n')[1];assert.ok(paragraph&&paragraph.length>100);assert.ok(!unique.has(paragraph));unique.add(paragraph);
  assert.equal(options.length,5);assert.equal(new Set(options).size,5);assert.ok(options.includes(answer));assert.ok(solution.length>35);
 }
 for(const c of entries){
  assert.ok(c.explanation.length>100&&c.method&&c.trap&&c.shortcut&&c.seconds>0);
  for(const x of [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced])verify(x.question,x.answer,x.question.split('\n\n')[1].split('\n').map(s=>s.slice(3)),x.solution);
  verify(c.check.question,c.check.answer,c.check.options,c.check.feedback);
  const qs=bank.filter(q=>q.concept===c.id);assert.equal(qs.length,2);assert.deepEqual(qs.map(q=>q.difficulty),['Medium','Hard']);
  for(const q of qs)verify(q.prompt,q.answer,q.options,q.solution);
 }
 assert.equal(unique.size,84);
});

test('Odd Sentence Out: 12 lessons, 72 distinct paragraphs and correct exclusion reconstruction',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Odd Sentence Out","Odd Sentence Out",1,oddSentence,"VARC")'));
 assert.equal(read('curriculum.json')[1].chapters[7],'Odd Sentence Out');
 const modules=read('varc/odd-sentence-out.json'),entries=modules.flatMap(m=>m.concepts),bank=read('varc/odd-sentence-out-practice.json');
 assert.deepEqual(modules.map(m=>m.concepts.length),[3,3,3,3]);assert.equal(entries.length,12);assert.equal(bank.length,24);assert.equal(new Set(bank.map(q=>q.id)).size,24);
 const previous=['reading-comprehension','vocabulary','grammar','sentence-correction','para-jumbles','para-completion','para-summary'].flatMap(f=>read('varc/'+f+'.json').flatMap(m=>m.concepts));
 assert.equal(new Set([...previous,...entries].map(c=>c.id)).size,124);
 const unique=new Set(),answerCounts=new Map();
 function verify(v,prompt,answer,options,solution){
  assert.equal(v.main.length,4);const original=[...v.main,v.odd];assert.equal(new Set(original).size,5);
  assert.equal(v.display.slice().sort().join(''),'01234');assert.notEqual(v.display.filter(x=>x!==4).join(''),'0123');
  assert.equal(answer,String(v.display.indexOf(4)+1));assert.ok(v.display.every((k,i)=>prompt.includes((i+1)+'. '+original[k])));
  assert.ok(solution.includes(v.main.join(' '))&&solution.includes(v.why));assert.ok(!unique.has(v.main.join(' ')));unique.add(v.main.join(' '));
  if(options)assert.deepEqual(options,['1','2','3','4','5']);
  answerCounts.set(answer,(answerCounts.get(answer)||0)+1);
 }
 for(const c of entries){
  assert.ok(c.explanation.length>100&&c.method&&c.shortcut&&c.trap&&c.seconds>0);
  const a=[{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced,{question:c.check.question,answer:c.check.answer,solution:c.check.feedback}];
  a.forEach((x,i)=>verify(c.verification[i],x.question,x.answer,i===3?c.check.options:undefined,x.solution));
  const qs=bank.filter(q=>q.concept===c.id);assert.equal(qs.length,2);for(const q of qs)verify(q.verification,q.prompt,q.answer,q.options,q.solution);
 }
 assert.equal(unique.size,72);assert.equal(answerCounts.size,5);assert.ok(Math.max(...answerCounts.values())-Math.min(...answerCounts.values())<=1);
});

test('Fill in the Blanks: 15 lessons, 90 distinct exercises and verified blank reconstruction',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Fill in the Blanks","Fill in the Blanks",1,fillBlanks,"VARC")'));
 assert.equal(read('curriculum.json')[1].chapters[8],'Fill in the Blanks');
 const modules=read('varc/fill-in-the-blanks.json'),entries=modules.flatMap(m=>m.concepts),bank=read('varc/fill-in-the-blanks-practice.json');
 assert.deepEqual(modules.map(m=>m.concepts.length),[3,3,3,3,3]);assert.equal(entries.length,15);assert.equal(bank.length,30);assert.equal(new Set(bank.map(q=>q.id)).size,30);
 const previous=['reading-comprehension','vocabulary','grammar','sentence-correction','para-jumbles','para-completion','para-summary','odd-sentence-out'].flatMap(f=>read('varc/'+f+'.json').flatMap(m=>m.concepts));
 assert.equal(new Set([...previous,...entries].map(c=>c.id)).size,139);
 const unique=new Set();let single=0,double=0;
 function verify(stem,answer,options,solution){
  const p=stem.split('\n')[1],parts=answer.split(' / '),n=p.split('___').length-1;
  assert.ok(n===1||n===2);assert.equal(parts.length,n);if(n===1)single++;else double++;
  assert.equal(options.length,5);assert.equal(new Set(options).size,5);assert.ok(options.includes(answer));assert.ok(options.every(o=>o.split(' / ').length===n));
  let k=0;assert.ok(solution.includes('Completed text: '+p.replace(/___/g,()=>parts[k++])));assert.ok(!unique.has(p));unique.add(p);
 }
 for(const c of entries){
  assert.ok(c.explanation.length>100&&c.method&&c.trap&&c.shortcut&&c.seconds>0);
  for(const x of [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced])verify(x.question,x.answer,x.question.split('\n\n')[1].split('\n').map(s=>s.slice(3)),x.solution);
  verify(c.check.question,c.check.answer,c.check.options,c.check.feedback);
  const qs=bank.filter(q=>q.concept===c.id);assert.equal(qs.length,2);assert.deepEqual(qs.map(q=>q.difficulty),['Medium','Hard']);
  for(const q of qs)verify(q.prompt,q.answer,q.options,q.solution);
 }
 assert.equal(unique.size,90);assert.ok(single>0&&double>0);
});

test('Critical Reading: 15 lessons, 90 original exercises and five-option answer integrity',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes('makePart("Critical Reading","Critical Reading",1,criticalReading,"VARC")'));
 assert.equal(read('curriculum.json')[1].chapters[9],'Critical Reading');
 const modules=read('varc/critical-reading.json'),entries=modules.flatMap(m=>m.concepts),bank=read('varc/critical-reading-practice.json');
 assert.deepEqual(modules.map(m=>m.concepts.length),[3,3,3,3,3]);assert.equal(entries.length,15);assert.equal(bank.length,30);assert.equal(new Set(bank.map(q=>q.id)).size,30);
 const unique=new Set();
 function verify(stem,answer,options,solution){assert.ok(stem&&stem.length>70);assert.ok(!unique.has(stem));unique.add(stem);assert.equal(options.length,5);assert.equal(new Set(options).size,5);assert.ok(options.includes(answer));assert.ok(solution.length>35)}
 for(const c of entries){
  assert.ok(c.explanation.length>100&&c.method&&c.trap&&c.shortcut&&c.clue&&c.seconds>0);
  for(const x of [{question:c.example,answer:c.answer,solution:c.solution},c.variant,c.advanced]){const [stem,opt]=x.question.split('\n\n');verify(stem,x.answer,opt.split('\n').map(s=>s.slice(3)),x.solution)}
  verify(c.check.question,c.check.answer,c.check.options,c.check.feedback);
  const qs=bank.filter(q=>q.concept===c.id);assert.equal(qs.length,2);assert.deepEqual(qs.map(q=>q.difficulty),['Medium','Hard']);
  for(const q of qs)verify(q.prompt,q.answer,q.options,q.solution);
 }
 assert.equal(unique.size,90);
});
test('All ten planned VARC chapters have unique lessons and registered timed practice',()=>{
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 const planned=read('curriculum.json')[1].chapters;
 const files=['reading-comprehension','vocabulary','grammar','sentence-correction','para-jumbles','para-completion','para-summary','odd-sentence-out','fill-in-the-blanks','critical-reading'];
 const practice=['reading-practice','vocabulary-practice','grammar-practice','sentence-correction-practice','para-jumbles-practice','para-completion-practice','para-summary-practice','odd-sentence-out-practice','fill-in-the-blanks-practice','critical-reading-practice'];
 assert.equal(planned.length,10);const ids=new Set(),qids=new Set();let worked=0,recall=0;
 planned.forEach((name,i)=>{
  assert.ok(index.includes('makePart("'+name+'","'+name+'",1,'));
  assert.ok(index.includes("title:'"+name+"',subject:'VARC',questions:"));
  const cs=read('varc/'+files[i]+'.json').flatMap(m=>m.concepts);
  assert.ok(cs.length>0);const chapterIds=new Set(cs.map(c=>c.id));
  for(const c of cs){assert.ok(!ids.has(c.id));ids.add(c.id);worked+=1+Number(!!c.variant)+Number(!!c.advanced);recall+=Number(!!c.check);}
  const qs=read('varc/'+practice[i]+'.json');assert.ok(qs.length>0);
  for(const q of qs){assert.ok(!qids.has(q.id));qids.add(q.id);assert.ok(chapterIds.has(q.concept));}
 });
 assert.equal(ids.size,154);assert.equal(worked,462);assert.equal(recall,154);assert.equal(qids.size,294);
});

test('VARC AIR 1 policy covers every chapter and uses the configured training sectional',()=>{
 const p=read('varc/air1-policy.json'),pattern=read('cet-pattern.json'),section=pattern.sections.find(s=>s.subject==='VARC');
 assert.equal(p.rankGoal,1);assert.equal(p.subject,'VARC');assert.equal(p.section.target,section.questions);assert.equal(p.section.questions,section.questions);assert.equal(p.section.trainingMinutes,section.trainingMinutes);
 assert.deepEqual(Object.keys(p.chapterTargets),read('curriculum.json')[1].chapters);assert.equal(Object.values(p.chapterTargets).reduce((a,b)=>a+b,0),2090);
 assert.ok(p.mastery.freshAccuracyPercent>=95);assert.equal(p.mastery.sectionalMilestones.at(-1),section.questions);
 const practice=readFileSync(new URL('../src/features/Practice.tsx',import.meta.url),'utf8'),learning=readFileSync(new URL('../src/features/Learning.tsx',import.meta.url),'utf8');
 assert.ok(practice.includes("c.subject===(varc?'VARC':'Logical Reasoning')"));assert.ok(practice.includes('varcPolicy.chapterTargets'));assert.ok(learning.includes("c.chapter==='Reading Comprehension'&&c.subject==='VARC'?undefined:c.id"));
});

test('RC AIR 1 batch contains five intact longer original passages with checked keys and provenance',()=>{
 const base=read('varc/reading-practice.json'),bank=read('varc/reading-air1-practice.json'),registry=read('varc/pyq-sources.json'),audit=read('varc/rc-source-key-audit.json');
 const cs=new Set(read('varc/reading-comprehension.json').flatMap(m=>m.concepts).map(c=>c.id));
 assert.equal(bank.length,25);assert.equal(new Set([...base,...bank].map(q=>q.id)).size,37);
 const passages=new Set(bank.map(q=>q.passage));assert.equal(passages.size,5);
 for(const p of passages){assert.ok(p.split(/\s+/).length>=350&&p.split(/\s+/).length<=550);assert.equal(bank.filter(q=>q.passage===p).length,5)}
 const slots=[0,0,0,0,0];
 for(const q of bank){assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.ok(cs.has(q.concept)&&q.solution.length>80&&q.expected>0);assert.equal(q.source,'pyq-pattern-original');assert.equal(q.passageWordCount,q.passage.split(/\s+/).length);for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id))}
 assert.deepEqual(slots,[5,5,5,5,5]);assert.equal(audit.items.length,9);assert.ok(audit.items.every(q=>q.officialKeyStatus==='unverified'&&!q.imported));assert.ok(audit.items.some(q=>q.localJudgment===null));
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8'),ui=readFileSync(new URL('../src/features/Practice.tsx',import.meta.url),'utf8');
 assert.ok(index.includes('[...readingPractice,...readingAir1Practice,...readingAir1Batch2,...readingAir1Batch3,...readingAir1Batch4,...readingAir1Batch5,...readingAir1Batch6,...readingAir1Batch7,...readingAir1Batch8,...readingAir1Batch9]'));assert.ok(ui.includes("rcCount==='all'?freshRC.length:Number(rcCount)"));assert.ok(ui.includes('RC PYQ and external benchmark resources'));
});

test('RC batch 2: short and standalone passages with balanced five-option keys',()=>{
 const bank=read('varc/reading-air1-batch2.json'),base=[...read('varc/reading-practice.json'),...read('varc/reading-air1-practice.json')],a=read('varc/rc-source-key-audit-batch2.json');
 const concepts=new Set(read('varc/reading-comprehension.json').flatMap(m=>m.concepts).map(c=>c.id)),groups=new Map(),slots=[0,0,0,0,0];
 assert.equal(bank.length,25);assert.equal(new Set([...base,...bank].map(q=>q.id)).size,62);
 for(const q of bank){assert.ok(concepts.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.equal(q.source,'pyq-pattern-original');assert.equal(q.passageWordCount,q.passage.trim().split(/\s+/).length);assert.ok(q.solution.length>65);groups.set(q.passage,(groups.get(q.passage)||0)+1);}
 assert.deepEqual([...groups.values()].sort((a,b)=>a-b),[...Array(9).fill(1),...Array(4).fill(4)]);assert.deepEqual(slots,[5,5,5,5,5]);
 assert.equal(a.items.length,5);assert.ok(a.items.every(q=>q.providerKey===q.localJudgment&&q.officialKeyStatus==='unverified'&&!q.imported));
 const ui=readFileSync(new URL('../src/features/Practice.tsx',import.meta.url),'utf8');assert.ok(ui.includes('label="RC format"'));assert.ok(ui.includes("rcFormat==='Standalone'&&group.length===1"));
});

test('RC batch 3: four 400–550-word passages, argument evaluation and source-key checks',()=>{
 const bank=read('varc/reading-air1-batch3.json'),prior=[...read('varc/reading-practice.json'),...read('varc/reading-air1-practice.json'),...read('varc/reading-air1-batch2.json')],a=read('varc/rc-source-key-audit-batch3.json'),registry=read('varc/pyq-sources.json');
 const ids=new Set(read('varc/reading-comprehension.json').flatMap(m=>m.concepts).map(c=>c.id)),groups=new Map(),slots=[0,0,0,0,0];
 assert.equal(bank.length,20);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,82);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.equal(q.source,'pyq-pattern-original');assert.equal(q.passageWordCount,q.passage.trim().split(/\s+/).length);assert.ok(q.passageWordCount>=400&&q.passageWordCount<=550&&q.solution.length>100);assert.ok(q.expected>0);for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));groups.set(q.passage,[...(groups.get(q.passage)||[]),q]);}
 assert.equal(groups.size,4);for(const qs of groups.values()){assert.equal(qs.length,5);assert.equal(qs.filter(q=>q.type==='Strengthen argument').length,1);assert.equal(qs.filter(q=>q.type==='Weaken argument').length,1);}
 assert.deepEqual(slots,[4,4,4,4,4]);assert.equal(a.items.length,7);assert.equal(a.items.filter(q=>q.providerKey===q.localJudgment).length,6);assert.ok(a.items.every(q=>q.officialKeyStatus==='unverified'&&!q.imported));
});

test('RC batch 4: five academic genres, contextual vocabulary and advanced interpretation',()=>{
 const bank=read('varc/reading-air1-batch4.json'),prior=['reading-practice','reading-air1-practice','reading-air1-batch2','reading-air1-batch3'].flatMap(f=>read('varc/'+f+'.json')),audit=read('varc/rc-source-key-audit-batch4.json'),registry=read('varc/pyq-sources.json');
 const ids=new Set(read('varc/reading-comprehension.json').flatMap(m=>m.concepts).map(c=>c.id)),groups=new Map(),slots=[0,0,0,0,0],stems=new Set();
 assert.equal(bank.length,25);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,107);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.equal(q.source,'pyq-pattern-original');assert.equal(q.passageWordCount,q.passage.trim().split(/\s+/).length);assert.ok(q.passageWordCount>=400&&q.passageWordCount<=550&&q.solution.length>100&&q.expected>0);assert.ok(!stems.has(q.passageTitle+' '+q.prompt));stems.add(q.passageTitle+' '+q.prompt);for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));groups.set(q.passage,[...(groups.get(q.passage)||[]),q]);}
 assert.equal(groups.size,5);assert.equal(new Set(bank.map(q=>q.genre)).size,5);for(const qs of groups.values()){assert.equal(qs.length,5);assert.equal(qs.filter(q=>q.concept==='VARC-RC-2-3').length,1);}
 assert.deepEqual(slots,[5,5,5,5,5]);assert.equal(audit.items.length,8);assert.ok(audit.items.every(q=>q.providerKey===q.localJudgment&&q.officialKeyStatus==='unverified'&&!q.imported));
});

test('RC batch 5: six speed sets, statement truth keys and contextual antonyms',()=>{
 const bank=read('varc/reading-air1-batch5.json'),prior=['reading-practice','reading-air1-practice','reading-air1-batch2','reading-air1-batch3','reading-air1-batch4'].flatMap(f=>read('varc/'+f+'.json')),audit=read('varc/rc-source-key-audit-batch5.json'),registry=read('varc/pyq-sources.json');
 const ids=new Set(read('varc/reading-comprehension.json').flatMap(m=>m.concepts).map(c=>c.id)),groups=new Map(),slots=[0,0,0,0,0],formats=new Map();
 assert.equal(bank.length,30);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,137);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.equal(q.source,'pyq-pattern-original');assert.equal(q.passageWordCount,q.passage.trim().split(/\s+/).length);assert.ok(q.passageWordCount>=175&&q.passageWordCount<=300&&q.solution.length>80&&q.expected>0);for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));groups.set(q.passage,[...(groups.get(q.passage)||[]),q]);formats.set(q.format,(formats.get(q.format)||0)+1);
 if(q.format==='statement-combination'){assert.equal(q.statementTruth.length,3);assert.ok(q.statementTruth.every(x=>typeof x==='boolean'));const labels=['I','II','III'];const yes=labels.filter((_,i)=>q.statementTruth[i]);const key=yes.length===3?'All I, II and III':yes.length===2?'Only '+yes.join(' and '):yes.length===1?'Only '+yes[0]:'None of I, II and III';assert.equal(q.answer,key);assert.ok(q.statements.every((s,i)=>q.prompt.includes(labels[i]+'. '+s)));}
 }
 assert.equal(groups.size,6);for(const qs of groups.values()){assert.equal(qs.length,5);assert.equal(qs.reduce((s,q)=>s+q.expected,0),230);}
 assert.deepEqual(slots,[6,6,6,6,6]);assert.deepEqual(Object.fromEntries(formats),{factual:6,'statement-combination':6,'contextual-synonym':3,'negative-stem':6,inference:6,'contextual-antonym':3});assert.equal(audit.items.length,7);assert.ok(audit.items.every(q=>q.providerKey===q.localJudgment&&q.officialKeyStatus==='unverified'&&!q.imported));
});

test('RC batch 6: narratives, passage fillers and sequence comprehension',()=>{
 const bank=read('varc/reading-air1-batch6.json'),prior=['reading-practice','reading-air1-practice','reading-air1-batch2','reading-air1-batch3','reading-air1-batch4','reading-air1-batch5'].flatMap(f=>read('varc/'+f+'.json')),audit=read('varc/rc-source-key-audit-batch6.json');
 const ids=new Set(read('varc/reading-comprehension.json').flatMap(m=>m.concepts).map(c=>c.id)),groups=new Map(),slots=[0,0,0,0,0];
 assert.equal(bank.length,25);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,162);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.equal(q.source,'pyq-pattern-original');assert.equal(q.passageWordCount,q.passage.trim().split(/\s+/).length);assert.ok(q.passageWordCount>=220&&q.passageWordCount<=350&&q.solution.length>80&&q.expected>0);assert.equal((q.passage.match(/\[BLANK\]/g)||[]).length,1);groups.set(q.passage,[...(groups.get(q.passage)||[]),q]);if(q.format==='passage-filler'){assert.ok(q.prompt.includes('[BLANK]'));assert.ok(q.solution.includes('Completed sentence:'));}if(q.format==='sequence'){for(const o of q.options)assert.deepEqual(o.split('–').sort(),['I','II','III','IV']);}}
 assert.equal(groups.size,5);for(const qs of groups.values()){assert.equal(qs.length,5);assert.equal(qs.filter(q=>q.format==='passage-filler').length,1);assert.equal(qs.filter(q=>q.format==='sequence').length,1);assert.equal(qs.reduce((s,q)=>s+q.expected,0),265);}
 assert.deepEqual(slots,[5,5,5,5,5]);assert.equal(audit.items.length,3);assert.ok(audit.items.every(q=>q.providerKey===q.localJudgment&&q.officialKeyStatus==='unverified'&&!q.imported));
});

test('RC batch 7: five mixed-domain passages, statement keys and argument evaluation',()=>{
 const bank=read('varc/reading-air1-batch7.json'),prior=['reading-practice','reading-air1-practice','reading-air1-batch2','reading-air1-batch3','reading-air1-batch4','reading-air1-batch5','reading-air1-batch6'].flatMap(f=>read('varc/'+f+'.json'));
 const registry=read('varc/pyq-sources.json'),ids=new Set(read('varc/reading-comprehension.json').flatMap(m=>m.concepts).map(c=>c.id)),groups=new Map(),slots=[0,0,0,0,0];
 assert.equal(bank.length,25);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,187);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.equal(q.source,'pyq-pattern-original');assert.equal(q.passageWordCount,q.passage.trim().split(/\s+/).length);assert.ok(q.passageWordCount>=240&&q.passageWordCount<=360&&q.solution.length>=90&&q.expected>0);for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));groups.set(q.passage,[...(groups.get(q.passage)||[]),q]);if(q.format==='statement-combination'){const labels=['I','II','III'],yes=labels.filter((_,i)=>q.statementTruth[i]);assert.equal(q.statementTruth.length,3);assert.equal(q.answer,yes.length===3?'All I, II and III':yes.length===2?'Only '+yes.join(' and '):'Only '+yes[0]);assert.ok(q.statements.every((s,i)=>q.prompt.includes(labels[i]+'. '+s)));}}
 assert.equal(groups.size,5);assert.equal(new Set(bank.map(q=>q.genre)).size,5);for(const qs of groups.values()){assert.equal(qs.length,5);assert.equal(qs.filter(q=>q.format==='statement-combination').length,1);assert.equal(qs.reduce((s,q)=>s+q.expected,0),290);}
 assert.deepEqual(slots,[5,5,5,5,5]);assert.equal(bank.filter(q=>q.format==='strengthen').length,2);assert.equal(bank.filter(q=>q.format==='weaken').length,1);
 const observation=read('varc/rc-source-format-batch7.json');assert.equal(observation.status,'format-observation-only');
});

test('RC batch 8: six speed sets with references, assumptions and close-option elimination',()=>{
 const bank=read('varc/reading-air1-batch8.json'),prior=['reading-practice','reading-air1-practice','reading-air1-batch2','reading-air1-batch3','reading-air1-batch4','reading-air1-batch5','reading-air1-batch6','reading-air1-batch7'].flatMap(f=>read('varc/'+f+'.json'));
 const ids=new Set(read('varc/reading-comprehension.json').flatMap(m=>m.concepts).map(c=>c.id)),registry=read('varc/pyq-sources.json'),groups=new Map(),slots=[0,0,0,0,0];
 assert.equal(bank.length,30);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,217);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.equal(q.source,'pyq-pattern-original');assert.equal(q.passageWordCount,q.passage.trim().split(/\s+/).length);assert.ok(q.passageWordCount>=185&&q.passageWordCount<=290&&q.solution.length>=85&&q.expected>0);for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));groups.set(q.passage,[...(groups.get(q.passage)||[]),q]);}
 assert.equal(groups.size,6);assert.equal(new Set(bank.map(q=>q.genre)).size,6);for(const qs of groups.values()){assert.equal(qs.length,5);assert.deepEqual(qs.map(q=>q.format),['factual','contextual-vocabulary','reference-and-cohesion','assumption','close-option']);assert.equal(qs.reduce((s,q)=>s+q.expected,0),235);}
 assert.deepEqual(slots,[6,6,6,6,6]);assert.equal(new Set(bank.map(q=>q.passageTitle+' '+q.prompt)).size,30);
});

test('RC final batch: 240-question target, every concept covered and complete structural audit',()=>{
 const filenames=['reading-practice','reading-air1-practice',...Array.from({length:8},(_,i)=>'reading-air1-batch'+(i+2))],bank=filenames.flatMap(f=>read('varc/'+f+'.json')),last=read('varc/reading-air1-batch9.json'),audit=read('varc/rc-coverage-audit.json');
 const lessons=read('varc/reading-comprehension.json').flatMap(m=>m.concepts),registry=read('varc/pyq-sources.json'),ids=new Set(lessons.map(c=>c.id)),counts={},diff={},groups=new Map(),keys=new Set(),pairs=new Set(),slots=[0,0,0,0,0];
 assert.equal(last.length,23);assert.equal(bank.length,240);assert.equal(read('varc/air1-policy.json').chapterTargets['Reading Comprehension'],bank.length);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.ok(!keys.has(q.id));keys.add(q.id);assert.ok(q.passage&&q.prompt&&q.solution&&q.expected>0);const pair=q.passage+'\n'+q.prompt;assert.ok(!pairs.has(pair));pairs.add(pair);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;counts[q.concept]=(counts[q.concept]||0)+1;diff[q.difficulty]=(diff[q.difficulty]||0)+1;groups.set(q.passage,(groups.get(q.passage)||0)+1);for(const id of q.benchmarkSourceIds||[])assert.ok(registry.sources.some(s=>s.id===id));}
 assert.equal(keys.size,240);assert.equal(pairs.size,240);assert.equal(Object.keys(counts).length,13);assert.ok(Object.values(counts).every(n=>n>=10));assert.deepEqual(audit.concepts.map(c=>c.timedQuestions),lessons.map(c=>counts[c.id]));assert.deepEqual(audit.difficulty,diff);assert.deepEqual(audit.answerPositions,slots);assert.equal(audit.distinctPassages,groups.size);assert.equal(audit.timedQuestions,240);
 const lastGroups=new Map(),lastSlots=[0,0,0,0,0];for(const q of last){assert.equal(q.source,'pyq-pattern-original');assert.ok(q.solution.length>=95&&q.passageWordCount>=220&&q.passageWordCount<=370);assert.equal(q.passageWordCount,q.passage.trim().split(/\s+/).length);lastSlots[q.options.indexOf(q.answer)]++;lastGroups.set(q.passage,(lastGroups.get(q.passage)||0)+1);}
 assert.deepEqual([...lastGroups.values()].sort((a,b)=>a-b),[4,4,5,5,5]);assert.ok(lastSlots.every(n=>n===4||n===5));assert.equal(audit.status,'structural-coverage-complete');
});

test('Vocabulary AIR 1 batch 1: 40 distinct contextual and paired lexical questions',()=>{
 const bank=read('varc/vocabulary-air1-batch1.json'),base=read('varc/vocabulary-practice.json'),ids=new Set(read('varc/vocabulary.json').flatMap(m=>m.concepts).map(c=>c.id)),registry=read('varc/pyq-sources.json'),slots=[0,0,0,0,0],formats={};
 assert.equal(bank.length,40);assert.equal(new Set([...base,...bank].map(q=>q.id)).size,74);assert.equal(new Set([...base,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,74);assert.equal(new Set(bank.map(q=>q.headword)).size,40);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=85&&q.expected>0);assert.equal(q.source,'pyq-pattern-original');for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));formats[q.format]=(formats[q.format]||0)+1;}
 assert.deepEqual(slots,[8,8,8,8,8]);assert.deepEqual(formats,{synonym:10,antonym:10,'context-clue':10,'synonym-pair':5,'antonym-pair':5});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(vocabularyRegistered(index,'vocabularyAir1Batch1')&&vocabularyRegistered(index,'vocabularyAir1Batch2')&&vocabularyRegistered(index,'vocabularyAir1Batch3'));
 const audit=read('varc/vocabulary-source-key-audit-batch1.json');assert.equal(audit.items.length,2);assert.ok(audit.items.every(q=>q.officialKeyStatus==='unverified'&&!q.imported));assert.ok(audit.items.some(q=>q.localJudgment===null));
});

test('Vocabulary AIR 1 batch 2: 50 idioms and phrasal verbs with usage and grammar',()=>{
 const bank=read('varc/vocabulary-air1-batch2.json'),prior=[...read('varc/vocabulary-practice.json'),...read('varc/vocabulary-air1-batch1.json')],registry=read('varc/pyq-sources.json'),ids=new Set(read('varc/vocabulary.json').flatMap(m=>m.concepts).map(c=>c.id)),slots=[0,0,0,0,0],formats={};
 assert.equal(bank.length,50);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,124);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,124);assert.equal(new Set(bank.map(q=>q.headword)).size,50);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.equal(q.concept,q.format.startsWith('idiom')?'VARC-VOC-4-1':'VARC-VOC-4-2');assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=70&&q.expected>0);assert.equal(q.source,'pyq-pattern-original');for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));formats[q.format]=(formats[q.format]||0)+1;}
 assert.deepEqual(slots,[10,10,10,10,10]);assert.deepEqual(formats,{'idiom-meaning':20,'idiom-usage':5,'phrasal-meaning':20,'phrasal-usage':5});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(vocabularyRegistered(index,'vocabularyAir1Batch1')&&vocabularyRegistered(index,'vocabularyAir1Batch2'));
});

test('Vocabulary AIR 1 batch 3: 50 collocations, confusables, polysemy and contextual distinctions',()=>{
 const bank=read('varc/vocabulary-air1-batch3.json'),prior=['vocabulary-practice','vocabulary-air1-batch1','vocabulary-air1-batch2'].flatMap(f=>read('varc/'+f+'.json')),ids=new Set(read('varc/vocabulary.json').flatMap(m=>m.concepts).map(c=>c.id)),registry=read('varc/pyq-sources.json'),slots=[0,0,0,0,0],counts={};
 assert.equal(bank.length,50);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,174);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,174);assert.equal(new Set(bank.map(q=>q.headword)).size,50);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65&&q.expected>0);assert.equal(q.source,'pyq-pattern-original');for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));counts[q.concept]=(counts[q.concept]||0)+1;}
 assert.deepEqual(slots,[10,10,10,10,10]);assert.deepEqual(counts,{'VARC-VOC-3-3':10,'VARC-VOC-3-4':10,'VARC-VOC-1-4':10,'VARC-VOC-3-1':5,'VARC-VOC-3-2':5,'VARC-VOC-5-3':10});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(vocabularyRegistered(index,'vocabularyAir1Batch1')&&vocabularyRegistered(index,'vocabularyAir1Batch2')&&vocabularyRegistered(index,'vocabularyAir1Batch3'));
});

test('Vocabulary AIR 1 batch 4: roots, prefixes, word families, substitutions and spelling',()=>{
 const bank=read('varc/vocabulary-air1-batch4.json'),prior=['vocabulary-practice',...Array.from({length:3},(_,i)=>'vocabulary-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json')),ids=new Set(read('varc/vocabulary.json').flatMap(m=>m.concepts).map(c=>c.id)),registry=read('varc/pyq-sources.json'),slots=[0,0,0,0,0],counts={};
 assert.equal(bank.length,50);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,224);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,224);assert.equal(new Set(bank.map(q=>q.headword)).size,50);
 for(const q of [...prior,...bank]){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));}
 for(const q of bank){slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65&&q.expected>0);assert.equal(q.source,'pyq-pattern-original');for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));counts[q.format]=(counts[q.format]||0)+1;}
 assert.deepEqual(slots,[10,10,10,10,10]);assert.deepEqual(counts,{root:10,prefix:10,'word-family':10,'one-word-substitution':10,spelling:10});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(vocabularyRegistered(index,'vocabularyAir1Batch4'));
 const repaired=read('varc/vocabulary-air1-batch3.json');assert.ok(repaired.every(q=>q.options.every(o=>o.length<100)));
});

test('Vocabulary AIR 1 batch 5: contextual fillers and minimum ten per concept',()=>{
 const bank=read('varc/vocabulary-air1-batch5.json'),prior=['vocabulary-practice',...Array.from({length:4},(_,i)=>'vocabulary-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json')),ids=new Set(read('varc/vocabulary.json').flatMap(m=>m.concepts).map(c=>c.id)),registry=read('varc/pyq-sources.json'),slots=[0,0,0,0,0],counts={},formats={};
 assert.equal(bank.length,50);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,274);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,274);
 for(const q of [...prior,...bank]){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));counts[q.concept]=(counts[q.concept]||0)+1;}
 for(const q of bank){slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65&&q.expected>0);assert.equal(q.source,'pyq-pattern-original');for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));formats[q.format]=(formats[q.format]||0)+1;if(q.format==='double-filler'){assert.equal((q.prompt.match(/___/g)||[]).length,2);assert.ok(q.options.every(o=>o.split(' — ').length===2));}else if(q.format==='single-filler'){assert.equal((q.prompt.match(/___/g)||[]).length,1);}}
 assert.deepEqual(slots,[10,10,10,10,10]);assert.deepEqual(formats,{'single-filler':15,'double-filler':10,connotation:3,register:2,intensity:5,confusable:5,synonym:5,antonym:5});assert.equal(Object.keys(counts).length,17);assert.ok(Object.values(counts).every(n=>n>=10));
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(vocabularyRegistered(index,'vocabularyAir1Batch5'));
});

test('Vocabulary AIR 1 batch 6: mixed CET lexical meanings and usage',()=>{
 const bank=read('varc/vocabulary-air1-batch6.json'),prior=['vocabulary-practice',...Array.from({length:5},(_,i)=>'vocabulary-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json')),ids=new Set(read('varc/vocabulary.json').flatMap(m=>m.concepts).map(c=>c.id)),registry=read('varc/pyq-sources.json'),slots=[0,0,0,0,0],formats={};
 assert.equal(bank.length,50);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,324);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,324);
 const previousWords=new Set(prior.map(q=>q.headword?.toLowerCase()).filter(Boolean));assert.equal(new Set(bank.map(q=>q.headword)).size,50);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65&&q.expected>0);assert.equal(q.source,'pyq-pattern-original');assert.ok(!previousWords.has(q.headword.toLowerCase()));for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));formats[q.format]=(formats[q.format]||0)+1;}
 assert.deepEqual(slots,[10,10,10,10,10]);assert.deepEqual(formats,{idiom:10,'phrasal-verb':10,synonym:5,antonym:5,'context-clue':5,polysemy:5,collocation:5,usage:5});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(vocabularyRegistered(index,'vocabularyAir1Batch6'));
});

test('Vocabulary AIR 1 batch 7: spelling, substitutions and targeted concept expansion',()=>{
 const bank=read('varc/vocabulary-air1-batch7.json'),prior=['vocabulary-practice',...Array.from({length:6},(_,i)=>'vocabulary-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json')),ids=new Set(read('varc/vocabulary.json').flatMap(m=>m.concepts).map(c=>c.id)),registry=read('varc/pyq-sources.json'),slots=[0,0,0,0,0],counts={},formats={};
 assert.equal(bank.length,50);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,374);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,374);
 const previousWords=new Set(prior.map(q=>q.headword?.toLowerCase()).filter(Boolean));assert.equal(new Set(bank.map(q=>q.headword)).size,50);
 for(const q of [...prior,...bank]){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));counts[q.concept]=(counts[q.concept]||0)+1;}
 for(const q of bank){slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65&&q.expected>0);assert.equal(q.source,'pyq-pattern-original');assert.ok(!previousWords.has(q.headword.toLowerCase()));for(const id of q.benchmarkSourceIds)assert.ok(registry.sources.some(s=>s.id===id));formats[q.format]=(formats[q.format]||0)+1;}
 assert.deepEqual(slots,[10,10,10,10,10]);assert.deepEqual(formats,{'one-word-substitution':10,spelling:10,root:5,prefix:5,'word-family':5,connotation:3,register:2,intensity:5,discrimination:5});assert.equal(Object.keys(counts).length,17);assert.ok(Object.values(counts).every(n=>n>=17));
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(vocabularyRegistered(index,'vocabularyAir1Batch7'));
});

test('Vocabulary final batch: 400 questions, all 17 concepts and cumulative structural audit',()=>{
 const bank=['vocabulary-practice',...Array.from({length:8},(_,i)=>'vocabulary-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json')),last=read('varc/vocabulary-air1-batch8.json'),audit=read('varc/vocabulary-coverage-audit.json'),lessons=read('varc/vocabulary.json').flatMap(m=>m.concepts),ids=new Set(lessons.map(c=>c.id)),registry=read('varc/pyq-sources.json'),counts={},diff={},slots=[0,0,0,0,0],keys=new Set(),identities=new Set();
 assert.equal(last.length,26);assert.equal(bank.length,400);assert.equal(read('varc/air1-policy.json').chapterTargets.Vocabulary,bank.length);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.ok(!keys.has(q.id));keys.add(q.id);const key=q.prompt+'\n'+q.options.slice().sort().join('|');assert.ok(!identities.has(key));identities.add(key);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.prompt&&q.solution&&Number.isFinite(q.expected)&&q.expected>0);slots[q.options.indexOf(q.answer)]++;counts[q.concept]=(counts[q.concept]||0)+1;diff[q.difficulty]=(diff[q.difficulty]||0)+1;for(const id of q.benchmarkSourceIds||[])assert.ok(registry.sources.some(s=>s.id===id));}
 assert.equal(keys.size,400);assert.equal(identities.size,400);assert.equal(Object.keys(counts).length,17);assert.ok(Object.values(counts).every(n=>n>=19));assert.deepEqual(audit.concepts.map(c=>c.timedQuestions),lessons.map(c=>counts[c.id]));assert.deepEqual(audit.difficulty,diff);assert.deepEqual(audit.answerPositions,slots);assert.equal(audit.timedQuestions,400);assert.equal(audit.status,'structural-coverage-complete');
 const lastSlots=[0,0,0,0,0];for(const q of last){assert.equal(q.source,'pyq-pattern-original');assert.ok(q.solution.length>=65);lastSlots[q.options.indexOf(q.answer)]++;if(q.format==='single-filler')assert.equal((q.prompt.match(/___/g)||[]).length,1);}assert.ok(lastSlots.every(n=>n===5||n===6));
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');for(let i=1;i<=8;i++)assert.ok(vocabularyRegistered(index,'vocabularyAir1Batch'+i));
});

test('Grammar AIR 1 batch 1: foundational grammar and subject verb agreement',()=>{
 const bank=read('varc/grammar-air1-batch1.json'),prior=read('varc/grammar-practice.json'),ids=new Set(read('varc/grammar.json').flatMap(m=>m.concepts).map(c=>c.id)),slots=[0,0,0,0,0],counts={};
 assert.equal(bank.length,40);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,90);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,90);
 for(const q of [...prior,...bank]){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution&&q.expected>0);}
 for(const q of bank){slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65);assert.equal(q.source,'original-practice');counts[q.concept]=(counts[q.concept]||0)+1;}
 assert.deepEqual(slots,[8,8,8,8,8]);assert.deepEqual(counts,{'VARC-GR-1-1':5,'VARC-GR-1-2':5,'VARC-GR-1-3':5,'VARC-GR-1-4':5,'VARC-GR-3-1':5,'VARC-GR-3-2':5,'VARC-GR-2-4':10});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');const match=index.match(/id:'grammar',title:'Grammar',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(match);assert.ok(match[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('grammarAir1Batch1'));
});

test('Grammar AIR 1 batch 2: tenses, modals and verb patterns',()=>{
 const bank=read('varc/grammar-air1-batch2.json'),prior=['grammar-practice','grammar-air1-batch1'].flatMap(f=>read('varc/'+f+'.json')),ids=new Set(read('varc/grammar.json').flatMap(m=>m.concepts).map(c=>c.id)),slots=[0,0,0,0,0],counts={};
 assert.equal(bank.length,40);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,130);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,130);
 for(const q of [...prior,...bank]){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution&&Number.isFinite(q.expected)&&q.expected>0);}
 for(const q of bank){slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65);assert.equal(q.source,'original-practice');counts[q.concept]=(counts[q.concept]||0)+1;}
 assert.deepEqual(slots,[8,8,8,8,8]);assert.deepEqual(counts,{'VARC-GR-2-1':8,'VARC-GR-2-2':8,'VARC-GR-2-3':8,'VARC-GR-2-5':8,'VARC-GR-2-6':8});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');const match=index.match(/id:'grammar',title:'Grammar',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(match);for(const name of ['grammarAir1Batch1','grammarAir1Batch2'])assert.ok(match[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes(name));
});

test('Grammar AIR 1 batch 3: prepositions, conjunctions, clauses and conditionals',()=>{
 const bank=read('varc/grammar-air1-batch3.json'),prior=['grammar-practice','grammar-air1-batch1','grammar-air1-batch2'].flatMap(f=>read('varc/'+f+'.json')),ids=new Set(read('varc/grammar.json').flatMap(m=>m.concepts).map(c=>c.id)),slots=[0,0,0,0,0],counts={};
 assert.equal(bank.length,48);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,178);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,178);
 for(const q of [...prior,...bank]){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution&&Number.isFinite(q.expected)&&q.expected>0);}
 for(const q of bank){slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65);assert.equal(q.source,'original-practice');counts[q.concept]=(counts[q.concept]||0)+1;}
 assert.ok(slots.every(n=>n===9||n===10));assert.deepEqual(counts,{'VARC-GR-3-3':8,'VARC-GR-3-4':8,'VARC-GR-3-5':8,'VARC-GR-4-1':8,'VARC-GR-4-2':8,'VARC-GR-4-3':8});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');const match=index.match(/id:'grammar',title:'Grammar',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(match);for(const name of ['grammarAir1Batch1','grammarAir1Batch2','grammarAir1Batch3'])assert.ok(match[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes(name));
});

test('Grammar AIR 1 batch 4: modifiers, parallelism, voice, reported speech, comparison, inversion, punctuation',()=>{
 const bank=read('varc/grammar-air1-batch4.json'),prior=['grammar-practice',...Array.from({length:3},(_,i)=>'grammar-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json')),ids=new Set(read('varc/grammar.json').flatMap(m=>m.concepts).map(c=>c.id)),slots=[0,0,0,0,0],counts={};
 assert.equal(bank.length,56);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,234);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,234);
 for(const q of [...prior,...bank]){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution&&Number.isFinite(q.expected)&&q.expected>0);}
 for(const q of bank){slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65);assert.equal(q.source,'original-practice');counts[q.concept]=(counts[q.concept]||0)+1;}
 assert.ok(slots.every(n=>n===11||n===12));assert.deepEqual(counts,{'VARC-GR-4-4':8,'VARC-GR-4-5':8,'VARC-GR-5-1':8,'VARC-GR-5-2':8,'VARC-GR-5-3':8,'VARC-GR-5-4':8,'VARC-GR-5-5':8});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');const match=index.match(/id:'grammar',title:'Grammar',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(match);for(let i=1;i<=4;i++)assert.ok(match[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('grammarAir1Batch'+i));
});

test('Grammar final batch: 252 timed questions, all 25 concepts and cumulative audit',()=>{
 const bank=['grammar-practice',...Array.from({length:5},(_,i)=>'grammar-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json')),last=read('varc/grammar-air1-batch5.json'),audit=read('varc/grammar-coverage-audit.json'),lessons=read('varc/grammar.json').flatMap(m=>m.concepts),policy=read('varc/air1-policy.json'),ids=new Set(lessons.map(c=>c.id)),counts={},diff={},slots=[0,0,0,0,0],keys=new Set(),identities=new Set();
 assert.equal(last.length,18);assert.equal(bank.length,252);assert.equal(lessons.length,25);assert.equal(audit.target,policy.chapterTargets.Grammar);assert.equal(audit.excessOverTarget,bank.length-policy.chapterTargets.Grammar);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.ok(!keys.has(q.id));keys.add(q.id);const key=q.prompt+'\n'+q.options.slice().sort().join('|');assert.ok(!identities.has(key));identities.add(key);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.prompt&&q.solution&&Number.isFinite(q.expected)&&q.expected>0);slots[q.options.indexOf(q.answer)]++;counts[q.concept]=(counts[q.concept]||0)+1;diff[q.difficulty]=(diff[q.difficulty]||0)+1;}
 assert.equal(keys.size,252);assert.equal(identities.size,252);assert.equal(Object.keys(counts).length,25);assert.ok(Object.values(counts).every(n=>n>=policy.mastery.minimumFreshPerConcept));assert.deepEqual(audit.concepts.map(c=>c.timedQuestions),lessons.map(c=>counts[c.id]));assert.deepEqual(audit.difficulty,diff);assert.deepEqual(audit.answerPositions,slots);assert.equal(audit.timedQuestions,252);assert.equal(audit.status,'structural-coverage-complete');
 const lastSlots=[0,0,0,0,0],added={};for(const q of last){assert.equal(q.source,'original-practice');assert.ok(q.solution.length>=65);lastSlots[q.options.indexOf(q.answer)]++;added[q.concept]=(added[q.concept]||0)+1;}assert.ok(lastSlots.every(n=>n===3||n===4));assert.deepEqual(added,{'VARC-GR-1-1':3,'VARC-GR-1-2':3,'VARC-GR-1-3':3,'VARC-GR-1-4':3,'VARC-GR-3-1':3,'VARC-GR-3-2':3});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');const match=index.match(/id:'grammar',title:'Grammar',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(match);for(let i=1;i<=5;i++)assert.ok(match[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('grammarAir1Batch'+i));
});

test('Sentence Correction AIR 1 batch 1: error spotting, no-error, multiple-error and phrase replacement',()=>{
 const bank=read('varc/sentence-correction-air1-batch1.json'),prior=read('varc/sentence-correction-practice.json'),ids=new Set(read('varc/sentence-correction.json').flatMap(m=>m.concepts).map(c=>c.id)),slots=[0,0,0,0,0],counts={};
 assert.equal(bank.length,48);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,78);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,78);
 for(const q of [...prior,...bank]){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.prompt&&q.solution&&Number.isFinite(q.expected)&&q.expected>0);}
 for(const q of bank){slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65);assert.equal(q.source,'original-practice');counts[q.concept]=(counts[q.concept]||0)+1;if(q.format==='segmented-error'){assert.deepEqual(q.options.slice().sort(),['A','B','C','D','No error']);for(const label of ['A','B','C','D'])assert.ok(q.prompt.includes('['+label+']'));}}
 assert.ok(slots.every(n=>n===9||n===10));assert.deepEqual(counts,{'VARC-SC-1-1':10,'VARC-SC-1-2':6,'VARC-SC-1-3':8,'VARC-SC-2-1':8,'VARC-SC-2-2':8,'VARC-SC-2-3':8});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');const match=index.match(/id:'sentence-correction',title:'Sentence Correction',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(match);assert.ok(match[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('sentenceCorrectionAir1Batch1'));
});

test('Sentence Correction AIR 1 batch 2: modifiers, parallelism, comparisons, concision and meaning preservation',()=>{
 const bank=read('varc/sentence-correction-air1-batch2.json'),prior=['sentence-correction-practice','sentence-correction-air1-batch1'].flatMap(f=>read('varc/'+f+'.json')),ids=new Set(read('varc/sentence-correction.json').flatMap(m=>m.concepts).map(c=>c.id)),slots=[0,0,0,0,0],counts={};
 assert.equal(bank.length,50);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,128);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,128);
 for(const q of [...prior,...bank]){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.prompt&&q.solution&&Number.isFinite(q.expected)&&q.expected>0);}
 for(const q of bank){slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65);assert.equal(q.source,'original-practice');assert.ok(q.options.every(o=>typeof o==='string'&&o.length>0));counts[q.concept]=(counts[q.concept]||0)+1;}
 assert.deepEqual(slots,[10,10,10,10,10]);assert.deepEqual(counts,{'VARC-SC-3-1':10,'VARC-SC-3-2':10,'VARC-SC-3-3':10,'VARC-SC-4-1':10,'VARC-SC-4-2':10});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');const match=index.match(/id:'sentence-correction',title:'Sentence Correction',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(match);for(let i=1;i<=2;i++)assert.ok(match[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('sentenceCorrectionAir1Batch'+i));
});

test('Sentence Correction AIR 1 batch 3: clause boundaries, anchors, mixed rules and diagnosis',()=>{
 const bank=read('varc/sentence-correction-air1-batch3.json'),prior=['sentence-correction-practice','sentence-correction-air1-batch1','sentence-correction-air1-batch2'].flatMap(f=>read('varc/'+f+'.json')),ids=new Set(read('varc/sentence-correction.json').flatMap(m=>m.concepts).map(c=>c.id)),slots=[0,0,0,0,0],counts={};
 assert.equal(bank.length,48);assert.equal(new Set([...prior,...bank].map(q=>q.id)).size,176);assert.equal(new Set([...prior,...bank].map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))).size,176);
 for(const q of [...prior,...bank]){assert.ok(ids.has(q.concept));assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.prompt&&q.solution&&Number.isFinite(q.expected)&&q.expected>0);}
 for(const q of bank){slots[q.options.indexOf(q.answer)]++;assert.ok(q.solution.length>=65);assert.equal(q.source,'original-practice');counts[q.concept]=(counts[q.concept]||0)+1;}
 assert.ok(slots.every(n=>n===9||n===10));assert.deepEqual(counts,{'VARC-SC-4-3':12,'VARC-SC-5-1':12,'VARC-SC-5-2':12,'VARC-SC-5-3':12});
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');const match=index.match(/id:'sentence-correction',title:'Sentence Correction',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(match);for(let i=1;i<=3;i++)assert.ok(match[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('sentenceCorrectionAir1Batch'+i));
});

test('Sentence Correction final batch: 200 questions, all 15 concepts and cumulative structural audit',()=>{
 const bank=['sentence-correction-practice',...Array.from({length:4},(_,i)=>'sentence-correction-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json')),last=read('varc/sentence-correction-air1-batch4.json'),audit=read('varc/sentence-correction-coverage-audit.json'),lessons=read('varc/sentence-correction.json').flatMap(m=>m.concepts),policy=read('varc/air1-policy.json'),ids=new Set(lessons.map(c=>c.id)),counts={},diff={},slots=[0,0,0,0,0],keys=new Set(),identities=new Set();
 assert.equal(last.length,24);assert.equal(bank.length,200);assert.equal(lessons.length,15);assert.equal(bank.length,policy.chapterTargets['Sentence Correction']);
 for(const q of bank){assert.ok(ids.has(q.concept));assert.ok(!keys.has(q.id));keys.add(q.id);const key=q.prompt+'\n'+q.options.slice().sort().join('|');assert.ok(!identities.has(key));identities.add(key);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.prompt&&q.solution&&Number.isFinite(q.expected)&&q.expected>0);slots[q.options.indexOf(q.answer)]++;counts[q.concept]=(counts[q.concept]||0)+1;diff[q.difficulty]=(diff[q.difficulty]||0)+1;}
 assert.equal(keys.size,200);assert.equal(identities.size,200);assert.equal(Object.keys(counts).length,15);assert.ok(Object.values(counts).every(n=>n>=policy.mastery.minimumFreshPerConcept));assert.deepEqual(audit.concepts.map(c=>c.timedQuestions),lessons.map(c=>counts[c.id]));assert.deepEqual(audit.difficulty,diff);assert.deepEqual(audit.answerPositions,slots);assert.equal(audit.timedQuestions,200);assert.equal(audit.status,'structural-coverage-complete');
 const lastSlots=[0,0,0,0,0],added={};for(const q of last){assert.equal(q.source,'original-practice');assert.ok(q.solution.length>=65);lastSlots[q.options.indexOf(q.answer)]++;added[q.concept]=(added[q.concept]||0)+1;}assert.ok(lastSlots.every(n=>n===4||n===5));assert.deepEqual(added,{'VARC-SC-1-2':4,'VARC-SC-1-3':4,'VARC-SC-2-1':4,'VARC-SC-2-2':4,'VARC-SC-2-3':4,'VARC-SC-5-2':4});assert.equal(last.filter(q=>q.answer==='No change').length,3);
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');const match=index.match(/id:'sentence-correction',title:'Sentence Correction',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(match);for(let i=1;i<=4;i++)assert.ok(match[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('sentenceCorrectionAir1Batch'+i));
});


test('Para Jumbles AIR 1 batch 1: 30 original arrangements and verified reconstruction',()=>{
 const bank=read('varc/para-jumbles-air1-batch1.json'),prior=read('varc/para-jumbles-practice.json'),lessons=read('varc/para-jumbles.json').flatMap(m=>m.concepts),ids=new Set(prior.map(q=>q.id)),prompts=new Set(prior.map(q=>q.prompt)),paragraphs=new Set([...prior.map(q=>q.verification.ordered.join(' ')),...lessons.flatMap(c=>c.verification.map(v=>v.ordered.join(' ')))]),slots=[0,0,0,0,0],counts={};
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes("import paraJumblesAir1Batch1 from './varc/para-jumbles-air1-batch1.json'"));
 assert.ok(index.includes('questions:[...paraJumblesPractice,...paraJumblesAir1Batch1'));
 assert.equal(bank.length,30);
 for(const q of bank){
  const v=q.verification,n=v.ordered.length,letters='ABCDE'.slice(0,n),range=Array.from({length:n},(_,i)=>i),paragraph=v.ordered.join(' ');
  assert.ok(n===4||n===5);assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));
  assert.ok(!ids.has(q.id)&&!prompts.has(q.prompt)&&!paragraphs.has(paragraph));ids.add(q.id);prompts.add(q.prompt);paragraphs.add(paragraph);
  assert.deepEqual(v.display.slice().sort((a,b)=>a-b),range);assert.ok(v.display.some((x,i)=>x!==i));assert.equal(new Set(v.ordered).size,n);
  assert.equal(range.map(i=>letters[v.display.indexOf(i)]).join(''),q.answer);
  assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));
  for(const o of q.options){assert.equal(o.split('').sort().join(''),letters);if(o!==q.answer)assert.ok(q.solution.includes(o+' reverses '));}
  for(let i=0;i<n;i++)assert.ok(q.prompt.includes(letters[i]+'. '+v.ordered[v.display[i]]));
  assert.ok(q.solution.includes(paragraph)&&q.solution.includes(v.why));assert.ok(Number.isFinite(q.expected)&&q.expected>0);
  assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(['Medium','Hard'].includes(q.difficulty));
  slots[q.options.indexOf(q.answer)]++;counts[q.concept]=(counts[q.concept]||0)+1;
 }
 assert.equal(ids.size,60);assert.equal(paragraphs.size,120);assert.deepEqual(slots,[6,6,6,6,6]);assert.equal(Object.keys(counts).length,15);assert.ok(Object.values(counts).every(n=>n===2));
});


test('Para Jumbles AIR 1 batch 2: 40 context-rich arrangements with explicit dependency traps',()=>{
 const bank=read('varc/para-jumbles-air1-batch2.json'),prior=['para-jumbles-practice','para-jumbles-air1-batch1'].flatMap(f=>read('varc/'+f+'.json')),lessons=read('varc/para-jumbles.json').flatMap(m=>m.concepts);
 const ids=new Set(prior.map(q=>q.id)),prompts=new Set(prior.map(q=>q.prompt)),paragraphs=new Set([...prior.map(q=>q.verification.ordered.join(' ')),...lessons.flatMap(c=>c.verification.map(v=>v.ordered.join(' ')))]),slots=[0,0,0,0,0],counts={};
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes("import paraJumblesAir1Batch2 from './varc/para-jumbles-air1-batch2.json'"));
 assert.ok(index.includes('questions:[...paraJumblesPractice,...paraJumblesAir1Batch1,...paraJumblesAir1Batch2'));
 assert.equal(bank.length,40);
 for(const q of bank){
  const v=q.verification,n=v.ordered.length,letters='ABCDE'.slice(0,n),range=Array.from({length:n},(_,i)=>i),paragraph=v.ordered.join(' ');
  assert.ok(n===4||n===5);assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));
  assert.ok(!ids.has(q.id)&&!prompts.has(q.prompt)&&!paragraphs.has(paragraph));ids.add(q.id);prompts.add(q.prompt);paragraphs.add(paragraph);
  assert.deepEqual(v.display.slice().sort((a,b)=>a-b),range);assert.ok(v.display.some((x,i)=>x!==i));assert.equal(new Set(v.ordered).size,n);
  assert.equal(range.map(i=>letters[v.display.indexOf(i)]).join(''),q.answer);
  assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));
  const links=range.slice(0,-1).map(i=>q.answer[i]+' → '+q.answer[i+1]);
  assert.ok(links.every(l=>v.why.includes(l+': ')));
  for(const o of q.options){assert.equal(o.split('').sort().join(''),letters);if(o!==q.answer){const reversed=range.slice(0,-1).filter(i=>o.indexOf(q.answer[i])>o.indexOf(q.answer[i+1])).map(i=>links[i]);assert.ok(reversed.length>0);assert.ok(q.solution.includes(o+' reverses '+reversed.join(' and ')+'.'));}}
  for(let i=0;i<n;i++)assert.ok(q.prompt.includes(letters[i]+'. '+v.ordered[v.display[i]]));
  assert.ok(q.solution.includes(paragraph)&&q.solution.includes(v.why));assert.ok(Number.isFinite(q.expected)&&q.expected>=45&&q.expected<=65);
  assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(['Medium','Hard'].includes(q.difficulty));
  slots[q.options.indexOf(q.answer)]++;counts[q.concept]=(counts[q.concept]||0)+1;
 }
 assert.equal(ids.size,100);assert.equal(paragraphs.size,160);assert.deepEqual(slots,[8,8,8,8,8]);assert.deepEqual(lessons.map(c=>counts[c.id]),[3,3,3,3,3,3,3,3,3,3,2,2,2,2,2]);
 assert.ok(lessons.every(c=>[...prior,...bank].filter(q=>q.concept===c.id).length>=6));
});


test('Para Jumbles final expansion: 180 questions, 12 per concept and cumulative structural audit',()=>{
 const files=['para-jumbles-practice',...Array.from({length:4},(_,i)=>'para-jumbles-air1-batch'+(i+1))],bank=files.flatMap(f=>read('varc/'+f+'.json')),lessons=read('varc/para-jumbles.json').flatMap(m=>m.concepts),audit=read('varc/para-jumbles-coverage-audit.json'),policy=read('varc/air1-policy.json');
 const ids=new Set(),identities=new Set(),paragraphs=new Set(lessons.flatMap(c=>c.verification.map(v=>v.ordered.join(' ')))),counts={},difficulty={},sources={},lengths={},slots=[0,0,0,0,0];
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 const reg=index.match(/id:'para-jumbles',title:'Para Jumbles',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(reg);
 for(let i=1;i<=4;i++)assert.ok(reg[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('paraJumblesAir1Batch'+i));
 assert.equal(bank.length,180);assert.equal(bank.length,policy.chapterTargets['Para Jumbles']);assert.equal(lessons.length,15);
 for(const q of bank){
  const v=q.verification,n=v.ordered.length,letters='ABCDE'.slice(0,n),range=Array.from({length:n},(_,i)=>i),paragraph=v.ordered.join(' '),key=q.prompt+'\n'+q.options.slice().sort().join('|');
  assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));assert.ok(!ids.has(q.id)&&!identities.has(key)&&!paragraphs.has(paragraph));ids.add(q.id);identities.add(key);paragraphs.add(paragraph);
  assert.ok(n===4||n===5);assert.deepEqual(v.display.slice().sort((a,b)=>a-b),range);assert.ok(v.display.some((x,i)=>x!==i));assert.equal(new Set(v.ordered).size,n);
  assert.equal(range.map(i=>letters[v.display.indexOf(i)]).join(''),q.answer);
  assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));for(const o of q.options)assert.equal(o.split('').sort().join(''),letters);
  for(let i=0;i<n;i++)assert.ok(q.prompt.includes(letters[i]+'. '+v.ordered[v.display[i]]));
  assert.ok(q.solution.includes(paragraph)&&q.solution.includes(v.why));assert.ok(Number.isFinite(q.expected)&&q.expected>0);
  counts[q.concept]=(counts[q.concept]||0)+1;difficulty[q.difficulty]=(difficulty[q.difficulty]||0)+1;slots[q.options.indexOf(q.answer)]++;sources[q.source||'unspecified']=(sources[q.source||'unspecified']||0)+1;lengths[n]=(lengths[n]||0)+1;
 }
 assert.equal(ids.size,180);assert.equal(identities.size,180);assert.equal(paragraphs.size,240);assert.ok(lessons.every(c=>counts[c.id]===12&&counts[c.id]>=policy.mastery.minimumFreshPerConcept));
 assert.deepEqual(audit.concepts.map(c=>c.timedQuestions),lessons.map(c=>counts[c.id]));assert.deepEqual(audit.difficulty,difficulty);assert.deepEqual(audit.answerPositions,slots);assert.deepEqual(audit.sources,sources);assert.deepEqual(audit.sentenceCounts,lengths);assert.equal(audit.timedQuestions,180);assert.equal(audit.target,180);assert.equal(audit.status,'structural-coverage-complete');assert.equal(audit.checks.minimumQuestionsPerConcept,12);
 for(const batch of [3,4]){
  const added=read('varc/para-jumbles-air1-batch'+batch+'.json'),positions=[0,0,0,0,0],perConcept={};assert.equal(added.length,40);
  for(const q of added){const a=q.answer,links=Array.from({length:a.length-1},(_,i)=>a[i]+' → '+a[i+1]);assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(q.expected>=45&&q.expected<=65);assert.ok(links.every(l=>q.verification.why.includes(l+': ')));
   for(const o of q.options.filter(x=>x!==a)){const reversed=links.filter((l,i)=>o.indexOf(a[i])>o.indexOf(a[i+1]));assert.ok(reversed.length>0);assert.ok(q.solution.includes(o+' reverses '+reversed.join(' and ')+'.'));}
   positions[q.options.indexOf(a)]++;perConcept[q.concept]=(perConcept[q.concept]||0)+1;
  }
  assert.deepEqual(positions,[8,8,8,8,8]);assert.deepEqual(lessons.map(c=>perConcept[c.id]),lessons.map((c,i)=>batch===3?(i<10?2:4):(i<10?3:2)));
 }
});


test('Para Completion AIR 1 batch 1: 39 contextual gaps across all 13 concepts',()=>{
 const bank=read('varc/para-completion-air1-batch1.json'),prior=read('varc/para-completion-practice.json'),lessons=read('varc/para-completion.json').flatMap(m=>m.concepts);
 const ids=new Set(prior.map(q=>q.id)),keys=new Set(prior.map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))),stems=new Set([...prior.map(q=>q.prompt.split('\n')[1]),...lessons.flatMap(c=>[c.example,c.variant.question,c.advanced.question,c.check.question].map(s=>s.split('\n')[1]))]),slots=[0,0,0,0,0],counts={},formats={};
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes("import paraCompletionAir1Batch1 from './varc/para-completion-air1-batch1.json'"));assert.ok(index.includes('questions:[...paraCompletionPractice,...paraCompletionAir1Batch1'));
 assert.equal(bank.length,39);
 for(const q of bank){const p=q.prompt.split('\n')[1],key=q.prompt+'\n'+q.options.slice().sort().join('|');assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));
  assert.ok(!ids.has(q.id)&&!keys.has(key)&&!stems.has(p));ids.add(q.id);keys.add(key);stems.add(p);
  assert.equal(p.split('___').length,2);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution.includes('Completed paragraph: '+p.replace('___',q.answer)));assert.ok(q.solution.split('\n\n')[0].length>=100);
  assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(['Medium','Hard'].includes(q.difficulty));assert.ok(q.expected>=45&&q.expected<=60);
  assert.equal(q.format,(p.startsWith('___')?'opening':p.endsWith('___')?'closing':'middle')+'-sentence-completion');
  slots[q.options.indexOf(q.answer)]++;counts[q.concept]=(counts[q.concept]||0)+1;formats[q.format]=(formats[q.format]||0)+1;
 }
 assert.equal(ids.size,65);assert.equal(keys.size,65);assert.equal(stems.size,117);assert.ok(slots.every(n=>n===7||n===8));assert.ok(lessons.every(c=>counts[c.id]===3));
 assert.deepEqual(formats,{"opening-sentence-completion":3,"middle-sentence-completion":30,"closing-sentence-completion":6});assert.ok(lessons.every(c=>[...prior,...bank].filter(q=>q.concept===c.id).length===5));
});


test('Para Completion AIR 1 batch 2: 39 contextual gaps and qualified endings',()=>{
 const bank=read('varc/para-completion-air1-batch2.json'),prior=['para-completion-practice','para-completion-air1-batch1'].flatMap(f=>read('varc/'+f+'.json')),lessons=read('varc/para-completion.json').flatMap(m=>m.concepts);
 const ids=new Set(prior.map(q=>q.id)),keys=new Set(prior.map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))),stems=new Set([...prior.map(q=>q.prompt.split('\n')[1]),...lessons.flatMap(c=>[c.example,c.variant.question,c.advanced.question,c.check.question].map(s=>s.split('\n')[1]))]),slots=[0,0,0,0,0],counts={},formats={};
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 assert.ok(index.includes("import paraCompletionAir1Batch2 from './varc/para-completion-air1-batch2.json'"));assert.ok(index.includes('questions:[...paraCompletionPractice,...paraCompletionAir1Batch1,...paraCompletionAir1Batch2'));
 assert.equal(bank.length,39);
 for(const q of bank){const p=q.prompt.split('\n')[1],key=q.prompt+'\n'+q.options.slice().sort().join('|');assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));
  assert.ok(!ids.has(q.id)&&!keys.has(key)&&!stems.has(p));ids.add(q.id);keys.add(key);stems.add(p);
  assert.equal(p.split('___').length,2);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution.includes('Completed paragraph: '+p.replace('___',q.answer)));assert.ok(q.solution.split('\n\n')[0].length>=100);
  assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(['Medium','Hard'].includes(q.difficulty));assert.ok(q.expected>=45&&q.expected<=60);
  assert.equal(q.format,(p.startsWith('___')?'opening':p.endsWith('___')?'closing':'middle')+'-sentence-completion');
  slots[q.options.indexOf(q.answer)]++;counts[q.concept]=(counts[q.concept]||0)+1;formats[q.format]=(formats[q.format]||0)+1;
 }
 assert.equal(ids.size,104);assert.equal(keys.size,104);assert.equal(stems.size,156);assert.deepEqual(slots,[7,8,8,8,8]);assert.ok(lessons.every(c=>counts[c.id]===3));
 assert.deepEqual(formats,{"opening-sentence-completion":3,"middle-sentence-completion":25,"closing-sentence-completion":11});assert.ok(lessons.every(c=>[...prior,...bank].filter(q=>q.concept===c.id).length===8));
});


test('Para Completion final expansion: 180 timed gaps, every concept above minimum and cumulative audit',()=>{
 const files=['para-completion-practice',...Array.from({length:4},(_,i)=>'para-completion-air1-batch'+(i+1))],bank=files.flatMap(f=>read('varc/'+f+'.json')),lessons=read('varc/para-completion.json').flatMap(m=>m.concepts),audit=read('varc/para-completion-coverage-audit.json'),policy=read('varc/air1-policy.json');
 const ids=new Set(),keys=new Set(),stems=new Set(lessons.flatMap(c=>[c.example,c.variant.question,c.advanced.question,c.check.question].map(s=>s.split('\n')[1]))),completed=new Set(),counts={},difficulty={},sources={},formats={},slots=[0,0,0,0,0];
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8'),reg=index.match(/id:'para-completion',title:'Para Completion',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(reg);
 for(let i=1;i<=4;i++)assert.ok(reg[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('paraCompletionAir1Batch'+i));
 assert.equal(bank.length,180);assert.equal(bank.length,policy.chapterTargets['Para Completion']);assert.equal(lessons.length,13);
 for(const q of bank){
  const p=q.prompt.split('\n')[1],key=q.prompt+'\n'+q.options.slice().sort().join('|'),full=p.replace('___',q.answer),format=(p.startsWith('___')?'opening':p.endsWith('___')?'closing':'middle')+'-sentence-completion';
  assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));assert.ok(!ids.has(q.id)&&!keys.has(key)&&!stems.has(p)&&!completed.has(full));ids.add(q.id);keys.add(key);stems.add(p);completed.add(full);
  assert.equal(p.split('___').length,2);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution.includes('Completed paragraph: '+full));assert.ok(Number.isFinite(q.expected)&&q.expected>0);if(q.format)assert.equal(q.format,format);
  counts[q.concept]=(counts[q.concept]||0)+1;difficulty[q.difficulty]=(difficulty[q.difficulty]||0)+1;slots[q.options.indexOf(q.answer)]++;sources[q.source||'unspecified']=(sources[q.source||'unspecified']||0)+1;formats[format]=(formats[format]||0)+1;
 }
 assert.equal(ids.size,180);assert.equal(keys.size,180);assert.equal(stems.size,232);assert.equal(completed.size,180);assert.ok(lessons.every((c,i)=>counts[c.id]===(i<11?14:13)&&counts[c.id]>=policy.mastery.minimumFreshPerConcept));
 assert.deepEqual(audit.concepts.map(c=>c.timedQuestions),lessons.map(c=>counts[c.id]));assert.deepEqual(audit.difficulty,difficulty);assert.deepEqual(audit.answerPositions,slots);assert.deepEqual(audit.sources,sources);assert.deepEqual(audit.formats,formats);assert.equal(audit.timedQuestions,180);assert.equal(audit.target,180);assert.equal(audit.status,'structural-coverage-complete');assert.equal(audit.checks.minimumQuestionsPerConcept,13);
 for(const batch of [3,4]){
  const added=read('varc/para-completion-air1-batch'+batch+'.json'),positions=[0,0,0,0,0],perConcept={};assert.equal(added.length,batch===3?39:37);
  for(const q of added){assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(q.expected>=45&&q.expected<=60);assert.ok(q.solution.split('\n\n')[0].length>=100);assert.ok(['Medium','Hard'].includes(q.difficulty));positions[q.options.indexOf(q.answer)]++;perConcept[q.concept]=(perConcept[q.concept]||0)+1;}
  assert.ok(positions.every(n=>n===7||n===8));assert.deepEqual(lessons.map(c=>perConcept[c.id]),lessons.map((c,i)=>batch===3||i<11?3:2));
 }
});


test('Para Summary AIR 1 batch 1: 42 original passages and summary reasoning across 14 concepts',()=>{
 const bank=read('varc/para-summary-air1-batch1.json'),prior=read('varc/para-summary-practice.json'),lessons=read('varc/para-summary.json').flatMap(m=>m.concepts);
 const ids=new Set(prior.map(q=>q.id)),keys=new Set(prior.map(q=>q.prompt+'\n'+q.options.slice().sort().join('|'))),stems=new Set([...prior.map(q=>q.prompt.split('\n')[1]),...lessons.flatMap(c=>[c.example,c.variant.question,c.advanced.question,c.check.question].map(s=>s.split('\n')[1]))]),slots=[0,0,0,0,0],counts={};
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("import paraSummaryAir1Batch1 from './varc/para-summary-air1-batch1.json'"));assert.ok(index.includes('questions:[...paraSummaryPractice,...paraSummaryAir1Batch1'));
 assert.equal(bank.length,42);
 for(const q of bank){const p=q.prompt.split('\n')[1],key=q.prompt+'\n'+q.options.slice().sort().join('|');assert.ok(p.length>=180);assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));
  assert.ok(!ids.has(q.id)&&!keys.has(key)&&!stems.has(p));ids.add(q.id);keys.add(key);stems.add(p);
  assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution.startsWith('Best summary: '+q.answer));assert.ok(q.solution.split('\n\n')[1].length>=100);
  assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.equal(q.format,'five-option-paragraph-summary');assert.ok(['Medium','Hard'].includes(q.difficulty));assert.ok(q.expected>=45&&q.expected<=65);
  slots[q.options.indexOf(q.answer)]++;counts[q.concept]=(counts[q.concept]||0)+1;
 }
 assert.equal(ids.size,70);assert.equal(keys.size,70);assert.equal(stems.size,126);assert.deepEqual(slots,[8,8,9,9,8]);assert.ok(lessons.every(c=>counts[c.id]===3&&[...prior,...bank].filter(q=>q.concept===c.id).length===5));
});


test('Para Summary final expansion: 140 timed summaries, ten per concept and cumulative audit',()=>{
 const files=['para-summary-practice',...Array.from({length:3},(_,i)=>'para-summary-air1-batch'+(i+1))],bank=files.flatMap(f=>read('varc/'+f+'.json')),lessons=read('varc/para-summary.json').flatMap(m=>m.concepts),audit=read('varc/para-summary-coverage-audit.json'),policy=read('varc/air1-policy.json');
 const ids=new Set(),keys=new Set(),stems=new Set(lessons.flatMap(c=>[c.example,c.variant.question,c.advanced.question,c.check.question].map(s=>s.split('\n')[1]))),counts={},difficulty={},sources={},slots=[0,0,0,0,0];
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8'),reg=index.match(/id:'para-summary',title:'Para Summary',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(reg);
 for(let i=1;i<=3;i++)assert.ok(reg[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('paraSummaryAir1Batch'+i));
 assert.equal(bank.length,140);assert.equal(bank.length,policy.chapterTargets['Para Summary']);assert.equal(lessons.length,14);
 for(const q of bank){
  const p=q.prompt.split('\n')[1],key=q.prompt+'\n'+q.options.slice().sort().join('|');
  assert.ok(p.length>100);assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));assert.ok(!ids.has(q.id)&&!keys.has(key)&&!stems.has(p));ids.add(q.id);keys.add(key);stems.add(p);
  assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution.length>35);assert.ok(Number.isFinite(q.expected)&&q.expected>0);
  if(q.source==='original-practice'){assert.ok(q.solution.startsWith('Best summary: '+q.answer));assert.ok(q.solution.split('\n\n')[1].length>=100);assert.equal(q.reviewStatus,'author-reviewed');assert.equal(q.format,'five-option-paragraph-summary');}
  counts[q.concept]=(counts[q.concept]||0)+1;difficulty[q.difficulty]=(difficulty[q.difficulty]||0)+1;slots[q.options.indexOf(q.answer)]++;sources[q.source||'unspecified']=(sources[q.source||'unspecified']||0)+1;
 }
 assert.equal(ids.size,140);assert.equal(keys.size,140);assert.equal(stems.size,196);assert.ok(lessons.every(c=>counts[c.id]===10&&counts[c.id]>=policy.mastery.minimumFreshPerConcept));
 assert.deepEqual(audit.concepts.map(c=>c.timedQuestions),lessons.map(c=>counts[c.id]));assert.deepEqual(audit.difficulty,difficulty);assert.deepEqual(audit.answerPositions,slots);assert.deepEqual(audit.sources,sources);assert.equal(audit.timedQuestions,140);assert.equal(audit.target,140);assert.equal(audit.status,'structural-coverage-complete');assert.equal(audit.checks.minimumQuestionsPerConcept,10);assert.equal(audit.checks.uniquePassagesIncludingLessonExamples,196);
 for(const batch of [2,3]){
  const added=read('varc/para-summary-air1-batch'+batch+'.json'),positions=[0,0,0,0,0],perConcept={};assert.equal(added.length,batch===2?42:28);
  for(const q of added){assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(q.expected>=50&&q.expected<=70);assert.ok(q.prompt.split('\n')[1].split(/\s+/).length>=45);assert.ok(q.solution.split('\n\n')[1].length>=100);assert.ok(['Medium','Hard'].includes(q.difficulty));positions[q.options.indexOf(q.answer)]++;perConcept[q.concept]=(perConcept[q.concept]||0)+1;}
  assert.ok(positions.every(n=>batch===2?(n===8||n===9):(n===5||n===6)));assert.ok(lessons.every(c=>perConcept[c.id]===(batch===2?3:2)));
 }
});


test('Odd Sentence Out AIR 1 batch 1: 36 original exclusions across 12 concepts',()=>{
 const bank=read('varc/odd-sentence-out-air1-batch1.json'),prior=read('varc/odd-sentence-out-practice.json'),lessons=read('varc/odd-sentence-out.json').flatMap(m=>m.concepts);
 const ids=new Set(prior.map(q=>q.id)),prompts=new Set(prior.map(q=>q.prompt)),paragraphs=new Set([...prior.map(q=>q.verification.main.join(' ')),...lessons.flatMap(c=>c.verification.map(v=>v.main.join(' ')))]),slots=[0,0,0,0,0],counts={};
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("import oddSentenceAir1Batch1 from './varc/odd-sentence-out-air1-batch1.json'"));assert.ok(index.includes('questions:[...oddSentencePractice,...oddSentenceAir1Batch1'));
 assert.equal(bank.length,36);
 for(const q of bank){const v=q.verification,original=[...v.main,v.odd],paragraph=v.main.join(' ');assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));assert.ok(!ids.has(q.id)&&!prompts.has(q.prompt)&&!paragraphs.has(paragraph));ids.add(q.id);prompts.add(q.prompt);paragraphs.add(paragraph);
  assert.equal(v.main.length,4);assert.equal(new Set(original).size,5);assert.equal(v.display.slice().sort().join(''),'01234');assert.notEqual(v.display.filter(x=>x!==4).join(''),'0123');assert.equal(q.answer,String(v.display.indexOf(4)+1));assert.deepEqual(q.options,['1','2','3','4','5']);
  assert.ok(v.display.every((k,i)=>q.prompt.includes((i+1)+'. '+original[k])));assert.ok(q.solution.includes('Coherent order: '+v.main.map((_,i)=>v.display.indexOf(i)+1).join(' → ')+'.'));assert.ok(q.solution.includes(paragraph)&&q.solution.includes(v.why));assert.ok(v.why.length>=100);
  assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.equal(q.format,'five-sentence-exclusion');assert.ok(['Medium','Hard'].includes(q.difficulty));assert.ok(q.expected>=45&&q.expected<=65);
  slots[Number(q.answer)-1]++;counts[q.concept]=(counts[q.concept]||0)+1;
 }
 assert.equal(ids.size,60);assert.equal(paragraphs.size,108);assert.deepEqual(slots,[8,7,7,7,7]);assert.ok(lessons.every(c=>counts[c.id]===3&&[...prior,...bank].filter(q=>q.concept===c.id).length===5));
});


test('Odd Sentence Out final expansion: 140 timed exclusions and cumulative reconstruction audit',()=>{
 const files=['odd-sentence-out-practice',...Array.from({length:3},(_,i)=>'odd-sentence-out-air1-batch'+(i+1))],bank=files.flatMap(f=>read('varc/'+f+'.json')),lessons=read('varc/odd-sentence-out.json').flatMap(m=>m.concepts),audit=read('varc/odd-sentence-out-coverage-audit.json'),policy=read('varc/air1-policy.json');
 const ids=new Set(),prompts=new Set(),paragraphs=new Set(lessons.flatMap(c=>c.verification.map(v=>v.main.join(' ')))),counts={},difficulty={},sources={},slots=[0,0,0,0,0];
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8'),reg=index.match(/id:'odd-sentence-out',title:'Odd Sentence Out',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(reg);
 for(let i=1;i<=3;i++)assert.ok(reg[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('oddSentenceAir1Batch'+i));
 assert.equal(bank.length,140);assert.equal(bank.length,policy.chapterTargets['Odd Sentence Out']);assert.equal(lessons.length,12);
 for(const q of bank){const v=q.verification,original=[...v.main,v.odd],paragraph=v.main.join(' '),order=v.main.map((_,i)=>v.display.indexOf(i)+1).join(' → ');
  assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));assert.ok(!ids.has(q.id)&&!prompts.has(q.prompt)&&!paragraphs.has(paragraph));ids.add(q.id);prompts.add(q.prompt);paragraphs.add(paragraph);
  assert.equal(v.main.length,4);assert.equal(new Set(original).size,5);assert.equal(v.display.slice().sort().join(''),'01234');assert.notEqual(v.display.filter(x=>x!==4).join(''),'0123');assert.equal(q.answer,String(v.display.indexOf(4)+1));assert.deepEqual(q.options,['1','2','3','4','5']);assert.ok(v.display.every((k,i)=>q.prompt.includes((i+1)+'. '+original[k])));
  assert.ok(q.solution.includes(paragraph)&&q.solution.includes(v.why)&&q.solution.includes('Coherent order: '+order+'.'));assert.ok(Number.isFinite(q.expected)&&q.expected>0);
  if(q.source==='original-practice'){assert.ok(v.why.length>=100);assert.equal(q.reviewStatus,'author-reviewed');assert.equal(q.format,'five-sentence-exclusion');}
  counts[q.concept]=(counts[q.concept]||0)+1;difficulty[q.difficulty]=(difficulty[q.difficulty]||0)+1;slots[Number(q.answer)-1]++;sources[q.source||'unspecified']=(sources[q.source||'unspecified']||0)+1;
 }
 assert.equal(ids.size,140);assert.equal(prompts.size,140);assert.equal(paragraphs.size,188);assert.ok(lessons.every((c,i)=>counts[c.id]===(i<8?12:11)&&counts[c.id]>=policy.mastery.minimumFreshPerConcept));
 assert.deepEqual(audit.concepts.map(c=>c.timedQuestions),lessons.map(c=>counts[c.id]));assert.deepEqual(audit.difficulty,difficulty);assert.deepEqual(audit.answerPositions,slots);assert.deepEqual(audit.sources,sources);assert.equal(audit.timedQuestions,140);assert.equal(audit.target,140);assert.equal(audit.status,'structural-coverage-complete');assert.equal(audit.checks.minimumQuestionsPerConcept,11);assert.equal(audit.checks.correctReconstructedOrders,140);
 for(const batch of [2,3]){const added=read('varc/odd-sentence-out-air1-batch'+batch+'.json'),positions=[0,0,0,0,0],perConcept={};assert.equal(added.length,40);
  for(const q of added){assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(q.expected>=45&&q.expected<=65);assert.ok(['Medium','Hard'].includes(q.difficulty));positions[Number(q.answer)-1]++;perConcept[q.concept]=(perConcept[q.concept]||0)+1;}
  assert.deepEqual(positions,[8,8,8,8,8]);assert.deepEqual(lessons.map(c=>perConcept[c.id]),lessons.map((c,i)=>batch===2?(i<8?3:4):(i<8?4:2)));
 }
});


test('Fill in the Blanks AIR 1 batch 1: 45 original questions across 15 concepts',()=>{
 const bank=read('varc/fill-in-the-blanks-air1-batch1.json'),prior=read('varc/fill-in-the-blanks-practice.json'),lessons=read('varc/fill-in-the-blanks.json').flatMap(m=>m.concepts);
 const ids=new Set(prior.map(q=>q.id)),stems=new Set([...prior.map(q=>q.prompt.split('\n')[1]),...lessons.flatMap(c=>[c.example,c.variant.question,c.advanced.question,c.check.question].map(s=>s.split('\n')[1]))]),slots=[0,0,0,0,0],counts={},formats={};
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("import fillBlanksAir1Batch1 from './varc/fill-in-the-blanks-air1-batch1.json'"));assert.ok(index.includes('questions:[...fillBlanksPractice,...fillBlanksAir1Batch1'));
 assert.equal(bank.length,45);assert.equal(lessons.length,15);
 for(const q of bank){const p=q.prompt.split('\n')[1],n=p.split('___').length-1,parts=q.answer.split(' / ');assert.ok(!ids.has(q.id)&&!stems.has(p));ids.add(q.id);stems.add(p);
  assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));assert.ok(n===1||n===2);assert.equal(parts.length,n);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.options.every(o=>o.split(' / ').length===n));
  let k=0;assert.ok(q.solution.includes('Completed text: '+p.replace(/___/g,()=>parts[k++])));assert.ok(q.solution.split('\n\n')[0].length>=90);assert.equal(q.format,n===1?'single-blank':'double-blank');assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(['Medium','Hard'].includes(q.difficulty));assert.ok(q.expected>=30&&q.expected<=55);
  counts[q.concept]=(counts[q.concept]||0)+1;slots[q.options.indexOf(q.answer)]++;formats[q.format]=(formats[q.format]||0)+1;
 }
 assert.equal(ids.size,75);assert.equal(stems.size,135);assert.deepEqual(slots,[9,9,9,9,9]);assert.deepEqual(formats,{'single-blank':29,'double-blank':16});assert.ok(lessons.every(c=>counts[c.id]===3&&[...prior,...bank].filter(q=>q.concept===c.id).length===5));
});


test('Fill in the Blanks AIR 1 batches 2 and 3: 90 new items and 165 cumulative timed exercises',()=>{
 const lessons=read('varc/fill-in-the-blanks.json').flatMap(m=>m.concepts),prior=['fill-in-the-blanks-practice','fill-in-the-blanks-air1-batch1'].flatMap(f=>read('varc/'+f+'.json')),batches=[2,3].map(i=>read('varc/fill-in-the-blanks-air1-batch'+i+'.json')),bank=[...prior,...batches.flat()],ids=new Set(),stems=new Set(lessons.flatMap(c=>[c.example,c.variant.question,c.advanced.question,c.check.question].map(s=>s.split('\n')[1]))),counts={},difficulty={},formats={},positions=[0,0,0,0,0];
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes('questions:[...fillBlanksPractice,...fillBlanksAir1Batch1,...fillBlanksAir1Batch2,...fillBlanksAir1Batch3'));
 assert.equal(bank.length,165);assert.equal(lessons.length,15);
 for(const q of bank){const s=q.prompt.split('\n')[1],n=s.split('___').length-1,parts=q.answer.split(' / ');assert.ok(!ids.has(q.id)&&!stems.has(s));ids.add(q.id);stems.add(s);
  assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));assert.ok(n===1||n===2);assert.equal(parts.length,n);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.options.every(o=>o.split(' / ').length===n));
  let k=0;assert.ok(q.solution.includes('Completed text: '+s.replace(/___/g,()=>parts[k++])));assert.ok(Number.isFinite(q.expected)&&q.expected>0);
  if(q.source==='original-practice'){assert.ok(q.solution.split('\n\n')[0].length>=90);assert.equal(q.reviewStatus,'author-reviewed');assert.equal(q.format,n===1?'single-blank':'double-blank');}
  counts[q.concept]=(counts[q.concept]||0)+1;difficulty[q.difficulty]=(difficulty[q.difficulty]||0)+1;formats[n===1?'single-blank':'double-blank']=(formats[n===1?'single-blank':'double-blank']||0)+1;positions[q.options.indexOf(q.answer)]++;
 }
 assert.equal(ids.size,165);assert.equal(stems.size,225);assert.ok(lessons.every(c=>counts[c.id]===11));assert.deepEqual(difficulty,{"Medium":60,"Hard":105});assert.deepEqual(formats,{"single-blank":105,"double-blank":60});assert.deepEqual(positions,[33,33,33,33,33]);
 for(const added of batches){const slots=[0,0,0,0,0],perConcept={},kind={},level={};assert.equal(added.length,45);for(const q of added){assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(q.expected>=30&&q.expected<=55);slots[q.options.indexOf(q.answer)]++;perConcept[q.concept]=(perConcept[q.concept]||0)+1;kind[q.format]=(kind[q.format]||0)+1;level[q.difficulty]=(level[q.difficulty]||0)+1;}assert.deepEqual(slots,[9,9,9,9,9]);assert.deepEqual(kind,{'single-blank':29,'double-blank':16});assert.deepEqual(level,{Medium:15,Hard:30});assert.ok(lessons.every(c=>perConcept[c.id]===3));}
});


test('Fill in the Blanks final expansion: 200 timed exercises and cumulative coverage audit',()=>{
 const files=['fill-in-the-blanks-practice',...Array.from({length:4},(_,i)=>'fill-in-the-blanks-air1-batch'+(i+1))],bank=files.flatMap(f=>read('varc/'+f+'.json')),lessons=read('varc/fill-in-the-blanks.json').flatMap(m=>m.concepts),audit=read('varc/fill-in-the-blanks-coverage-audit.json'),policy=read('varc/air1-policy.json'),extra=[3,4,5,12,13];
 const ids=new Set(),keys=new Set(),completed=new Set(),stems=new Set(lessons.flatMap(c=>[c.example,c.variant.question,c.advanced.question,c.check.question].map(s=>s.split('\n')[1]))),counts={},difficulty={},formats={},sources={},positions=[0,0,0,0,0];
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8'),reg=index.match(/id:'fill-in-the-blanks',title:'Fill in the Blanks',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(reg);
 for(let i=1;i<=4;i++)assert.ok(reg[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('fillBlanksAir1Batch'+i));
 assert.equal(bank.length,200);assert.equal(bank.length,policy.chapterTargets['Fill in the Blanks']);assert.equal(lessons.length,15);
 for(const q of bank){const s=q.prompt.split('\n')[1],n=s.split('___').length-1,parts=q.answer.split(' / '),key=q.prompt+'\n'+q.options.slice().sort().join('|');let k=0;const reconstructed=s.replace(/___/g,()=>parts[k++]);
  assert.ok(lessons.some(c=>c.id===q.concept&&c.title===q.type));assert.ok(!ids.has(q.id)&&!keys.has(key)&&!stems.has(s)&&!completed.has(reconstructed));ids.add(q.id);keys.add(key);stems.add(s);completed.add(reconstructed);
  assert.ok(n===1||n===2);assert.equal(parts.length,n);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.options.every(o=>o.split(' / ').length===n));assert.ok(q.solution.includes('Completed text: '+reconstructed));assert.ok(Number.isFinite(q.expected)&&q.expected>0);
  const format=n===1?'single-blank':'double-blank';if(q.source==='original-practice'){assert.ok(q.solution.split('\n\n')[0].length>=90);assert.equal(q.reviewStatus,'author-reviewed');assert.equal(q.format,format);}
  counts[q.concept]=(counts[q.concept]||0)+1;difficulty[q.difficulty]=(difficulty[q.difficulty]||0)+1;formats[format]=(formats[format]||0)+1;positions[q.options.indexOf(q.answer)]++;sources[q.source||'unspecified']=(sources[q.source||'unspecified']||0)+1;
 }
 assert.equal(ids.size,200);assert.equal(keys.size,200);assert.equal(stems.size,260);assert.equal(completed.size,200);assert.ok(lessons.every((c,i)=>counts[c.id]===(extra.includes(i)?14:13)&&counts[c.id]>=policy.mastery.minimumFreshPerConcept));
 assert.deepEqual(audit.concepts.map(c=>c.timedQuestions),lessons.map(c=>counts[c.id]));assert.deepEqual(audit.difficulty,difficulty);assert.deepEqual(audit.formats,formats);assert.deepEqual(audit.answerPositions,positions);assert.deepEqual(audit.sources,sources);assert.deepEqual(positions,[40,40,40,40,40]);assert.equal(audit.timedQuestions,200);assert.equal(audit.target,200);assert.equal(audit.status,'structural-coverage-complete');assert.equal(audit.checks.minimumQuestionsPerConcept,13);assert.equal(audit.checks.validBlankReconstructions,200);
 const final=read('varc/fill-in-the-blanks-air1-batch4.json'),slots=[0,0,0,0,0],perConcept={},level={},kind={};assert.equal(final.length,35);
 for(const q of final){assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(q.expected>=30&&q.expected<=55);slots[q.options.indexOf(q.answer)]++;perConcept[q.concept]=(perConcept[q.concept]||0)+1;level[q.difficulty]=(level[q.difficulty]||0)+1;kind[q.format]=(kind[q.format]||0)+1;}
 assert.deepEqual(slots,[7,7,7,7,7]);assert.deepEqual(level,{Medium:11,Hard:24});assert.deepEqual(kind,{'single-blank':19,'double-blank':16});assert.deepEqual(lessons.map((c,i)=>perConcept[c.id]),lessons.map((c,i)=>extra.includes(i)?3:2));
});


test('Critical Reading AIR 1 batch 1: 45 original argument and inference questions',()=>{
 const bank=read('varc/critical-reading-air1-batch1.json'),prior=read('varc/critical-reading-practice.json'),lessons=read('varc/critical-reading.json').flatMap(m=>m.concepts),kinds=["main-conclusion","argument-structure","claim-classification","necessary-assumption","deduction","supported-inference","strengthen","weaken","counterexample-alternative","causal-flaw","evidence-bias","logical-fallacy","author-stance","evaluate-evidence","mixed-critical-reading"];
 const ids=new Set(),keys=new Set(),stems=new Set(lessons.flatMap(c=>[c.example,c.variant.question,c.advanced.question].map(s=>s.split('\n\n')[0]).concat(c.check.question))),counts={},slots=[0,0,0,0,0],difficulty={},formats={};
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');assert.ok(index.includes("import criticalReadingAir1Batch1 from './varc/critical-reading-air1-batch1.json'"));assert.ok(index.includes('questions:[...criticalReadingPractice,...criticalReadingAir1Batch1'));
 assert.equal(bank.length,45);assert.equal(lessons.length,15);
 for(const q of [...prior,...bank]){const key=q.prompt+'\n'+q.options.slice().sort().join('|'),ci=lessons.findIndex(c=>c.id===q.concept&&c.title===q.type);
  assert.ok(ci>=0);assert.ok(!ids.has(q.id)&&!keys.has(key)&&!stems.has(q.prompt));ids.add(q.id);keys.add(key);stems.add(q.prompt);
  assert.ok(q.prompt.length>70);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution.length>35);assert.ok(Number.isFinite(q.expected)&&q.expected>0);counts[q.concept]=(counts[q.concept]||0)+1;
  if(bank.includes(q)){assert.ok(q.prompt.length>=150&&q.solution.length>=110);assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.equal(q.format,kinds[ci]);assert.ok(['Medium','Hard'].includes(q.difficulty));assert.ok(q.expected>=45&&q.expected<=65);slots[q.options.indexOf(q.answer)]++;difficulty[q.difficulty]=(difficulty[q.difficulty]||0)+1;formats[q.format]=(formats[q.format]||0)+1;}
 }
 assert.equal(ids.size,75);assert.equal(keys.size,75);assert.equal(stems.size,135);assert.ok(lessons.every(c=>counts[c.id]===5));assert.deepEqual(slots,[9,9,9,9,9]);assert.deepEqual(difficulty,{Medium:15,Hard:30});assert.ok(kinds.every(k=>formats[k]===3));
});


test('Critical Reading final expansion: 160 timed questions and concept coverage audit',()=>{
 const files=['critical-reading-practice',...Array.from({length:3},(_,i)=>'critical-reading-air1-batch'+(i+1))],bank=files.flatMap(f=>read('varc/'+f+'.json')),lessons=read('varc/critical-reading.json').flatMap(m=>m.concepts),audit=read('varc/critical-reading-coverage-audit.json'),policy=read('varc/air1-policy.json');
 const kinds=['main-conclusion','argument-structure','claim-classification','necessary-assumption','deduction','supported-inference','strengthen','weaken','counterexample-alternative','causal-flaw','evidence-bias','logical-fallacy','author-stance','evaluate-evidence','mixed-critical-reading'];
 const ids=new Set(),keys=new Set(),stems=new Set(lessons.flatMap(c=>[c.example,c.variant.question,c.advanced.question].map(s=>s.split('\n\n')[0]).concat(c.check.question))),counts={},difficulty={},sources={},formats={},positions=[0,0,0,0,0];
 const index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8'),reg=index.match(/id:'critical-reading',title:'Critical Reading',subject:'VARC',questions:\[([^\]]+)\]/);assert.ok(reg);
 for(let i=1;i<=3;i++)assert.ok(reg[1].split(',').map(x=>x.trim().replace(/^\.\.\./,'')).includes('criticalReadingAir1Batch'+i));
 assert.equal(bank.length,160);assert.equal(bank.length,policy.chapterTargets['Critical Reading']);assert.equal(lessons.length,15);
 for(const q of bank){const key=q.prompt+'\n'+q.options.slice().sort().join('|'),ci=lessons.findIndex(c=>c.id===q.concept&&c.title===q.type);assert.ok(ci>=0);assert.ok(!ids.has(q.id)&&!keys.has(key)&&!stems.has(q.prompt));ids.add(q.id);keys.add(key);stems.add(q.prompt);
  assert.ok(q.prompt.length>70);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution.length>35);assert.ok(Number.isFinite(q.expected)&&q.expected>0);
  if(q.source==='original-practice'){assert.ok(q.prompt.length>=100&&q.solution.length>=100);assert.equal(q.reviewStatus,'author-reviewed');assert.equal(q.format,kinds[ci]);assert.ok(q.expected>=45&&q.expected<=65);}
  counts[q.concept]=(counts[q.concept]||0)+1;difficulty[q.difficulty]=(difficulty[q.difficulty]||0)+1;positions[q.options.indexOf(q.answer)]++;sources[q.source||'unspecified']=(sources[q.source||'unspecified']||0)+1;formats[kinds[ci]]=(formats[kinds[ci]]||0)+1;
 }
 assert.equal(ids.size,160);assert.equal(keys.size,160);assert.equal(stems.size,220);assert.ok(lessons.every((c,i)=>counts[c.id]===(i<10?11:10)&&counts[c.id]>=policy.mastery.minimumFreshPerConcept));
 assert.deepEqual(audit.concepts.map(c=>c.timedQuestions),lessons.map(c=>counts[c.id]));assert.deepEqual(audit.difficulty,difficulty);assert.deepEqual(audit.answerPositions,positions);assert.deepEqual(audit.sources,sources);assert.deepEqual(audit.formats,formats);assert.deepEqual(positions,[32,32,32,32,32]);assert.equal(audit.target,160);assert.equal(audit.timedQuestions,160);assert.equal(audit.status,'structural-coverage-complete');assert.equal(audit.checks.minimumQuestionsPerConcept,10);
 for(const batch of [2,3]){const added=read('varc/critical-reading-air1-batch'+batch+'.json'),slots=[0,0,0,0,0],perConcept={},level={};assert.equal(added.length,batch===2?45:40);
  for(const q of added){assert.equal(q.source,'original-practice');assert.equal(q.reviewStatus,'author-reviewed');assert.ok(['Medium','Hard'].includes(q.difficulty));slots[q.options.indexOf(q.answer)]++;perConcept[q.concept]=(perConcept[q.concept]||0)+1;level[q.difficulty]=(level[q.difficulty]||0)+1;}
  assert.deepEqual(slots,Array(5).fill(batch===2?9:8));assert.deepEqual(level,batch===2?{Medium:15,Hard:30}:{Medium:6,Hard:34});assert.ok(lessons.every((c,i)=>perConcept[c.id]===(batch===2||i<10?3:2)));
 }
});

test('VARC final structural audit: all registered banks, 2092 timed items and 154 covered concepts',()=>{
 const audit=read('varc/varc-coverage-audit.json'),policy=read('varc/air1-policy.json'),index=readFileSync(new URL('../src/content/index.ts',import.meta.url),'utf8');
 const imports=new Map(Array.from(index.matchAll(/import (\w+) from '\.\/varc\/([^']+\.json)'/g),m=>[m[1],m[2]]));
 const registrations=Array.from(index.matchAll(/id:'([^']+)',title:'([^']+)',subject:'VARC',questions:\[([^\]]+)\]/g));
 assert.equal(registrations.length,10);assert.equal(audit.chapters.length,10);assert.equal(audit.status,'planned-question-bank-structural-coverage-complete');
 const globalIds=new Set(),conceptIds=new Set(),prefixes=new Set(),difficulty={Easy:0,Medium:0,Hard:0},sources={unspecified:0,'original-practice':0,'pyq-pattern-original':0};
 let total=0,target=0,capped=0,min=Infinity,files=0;
 for(const c of audit.chapters){
  const reg=registrations.find(m=>m[1]===c.id&&m[2]===c.chapter);assert.ok(reg,c.chapter);const actualFiles=reg[3].split(',').map(s=>imports.get(s.trim().replace(/^\.\.\./,'')));assert.deepEqual(actualFiles,c.practiceFiles);files+=actualFiles.length;
  const lessons=read('varc/'+c.id+'.json').flatMap(m=>m.concepts),ids=new Set(lessons.map(x=>x.id)),bank=actualFiles.flatMap(f=>read('varc/'+f)),counts={},keys=new Set(),chapterDifficulty={Easy:0,Medium:0,Hard:0},chapterSources={unspecified:0,'original-practice':0,'pyq-pattern-original':0};
  assert.equal(c.target,policy.chapterTargets[c.chapter]);assert.equal(lessons.length,c.concepts);assert.equal(ids.size,c.concepts);for(const id of ids){assert.ok(!conceptIds.has(id));conceptIds.add(id);}
  for(const q of bank){const key=(q.passage||'')+'\n'+q.prompt+'\n'+q.options.slice().sort().join('|');assert.ok(!globalIds.has(q.id),q.id);globalIds.add(q.id);assert.ok(!keys.has(key),q.id);keys.add(key);assert.ok(ids.has(q.concept),q.id);assert.equal(q.id.split('-')[0],c.idPrefix);assert.equal(q.options.length,5);assert.equal(new Set(q.options).size,5);assert.ok(q.options.includes(q.answer));assert.ok(q.solution);assert.ok(Number.isFinite(q.expected)&&q.expected>0);
   counts[q.concept]=(counts[q.concept]||0)+1;assert.ok(Object.hasOwn(chapterDifficulty,q.difficulty));chapterDifficulty[q.difficulty]++;difficulty[q.difficulty]++;const source=q.source||'unspecified';assert.ok(Object.hasOwn(chapterSources,source));chapterSources[source]++;sources[source]++;
  }
  const chapterMin=Math.min(...lessons.map(x=>counts[x.id]||0));assert.equal(chapterMin,c.minimumQuestionsPerConcept);assert.ok(chapterMin>=policy.mastery.minimumFreshPerConcept);assert.equal(bank.length,c.timedQuestions);assert.equal(keys.size,c.uniquePromptOptionIdentitiesWithinChapter);assert.equal(bank.length,c.uniqueQuestionIds);assert.equal(bank.length,c.validFiveOptionQuestions);assert.ok(bank.length>=c.target);assert.deepEqual(chapterDifficulty,c.difficulty);assert.deepEqual(chapterSources,c.sources);assert.ok(!prefixes.has(c.idPrefix));prefixes.add(c.idPrefix);
  total+=bank.length;target+=c.target;capped+=Math.min(c.target,bank.length);min=Math.min(min,chapterMin);
 }
 assert.equal(total,2092);assert.equal(target,2090);assert.equal(capped,2090);assert.equal(conceptIds.size,154);assert.equal(globalIds.size,total);assert.equal(files,57);assert.equal(prefixes.size,10);assert.equal(audit.timedQuestions,total);assert.equal(audit.plannedTarget,target);assert.equal(audit.chapterCappedCoverage,capped);assert.equal(audit.totalConcepts,conceptIds.size);assert.equal(audit.completedChapters,10);assert.equal(audit.minimumQuestionsPerConcept,min);assert.deepEqual(audit.difficulty,difficulty);assert.deepEqual(audit.sources,sources);assert.equal(audit.checks.uniqueTimedQuestionIds,total);assert.ok(audit.checks.allPlannedChaptersMeetTarget&&audit.checks.allConceptsMeetMinimum);
});


test('Fill in the Blanks editorial review: corrected stems and keyed answers remain aligned',()=>{
 const review=read('varc/fill-in-the-blanks-editorial-review.json');
 const bank=['fill-in-the-blanks-practice',...Array.from({length:4},(_,i)=>'fill-in-the-blanks-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json'));
 assert.equal(review.scope.timedItemsScreened,200);assert.equal(review.changes.length,12);assert.equal(new Set(review.changes.map(c=>c.id)).size,12);
 for(const c of review.changes){const q=bank.find(q=>q.id===c.id);assert.ok(q,c.id);assert.equal(q.prompt,c.after.prompt);assert.equal(q.answer,c.after.answer);assert.deepEqual(q.options,c.after.options);assert.equal(q.solution,c.after.solution);assert.equal(q.options.indexOf(q.answer),c.before.options.indexOf(c.before.answer));}
 const contrast=bank.find(q=>q.id==='fb-air1-b1-029'),stable=bank.find(q=>q.id==='fb-air1-b1-030');
 assert.equal(contrast.answer,'tenuous');assert.match(contrast.prompt,/empirical evidence/);assert.match(contrast.solution,/weak or insubstantial/);assert.ok(!contrast.prompt.includes('40%'));
 assert.equal(stable.answer,'unchanged');assert.match(stable.prompt,/40% in both periods/);
});


test('Grammar and Sentence Correction editorial review: formal usage and meaning preservation regressions',()=>{
 for(const [chapter,n,total] of [['grammar',5,252],['sentence-correction',4,200]]){
  const review=read('varc/'+chapter+'-editorial-review.json'),bank=[chapter+'-practice',...Array.from({length:n},(_,i)=>chapter+'-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json'));
  assert.equal(review.scope.timedItemsScreened,total);assert.equal(review.scope.correctedItems,9);assert.equal(review.changes.length,9);assert.equal(new Set(review.changes.map(c=>c.id)).size,9);assert.equal(bank.length,total);
  for(const c of review.changes){const q=bank.find(q=>q.id===c.id);assert.ok(q,c.id);assert.equal(q.prompt,c.after.prompt);assert.deepEqual(q.options,c.after.options);assert.equal(q.answer,c.after.answer);assert.equal(q.solution,c.after.solution);assert.equal(q.options.indexOf(q.answer),c.before.options.indexOf(c.before.answer));}
  const byId=id=>bank.find(q=>q.id===id);
  if(chapter==='grammar'){
   assert.match(byId('gr-3-3-1').prompt,/endpoint/);assert.equal(byId('gr-3-3-1').answer,'Until');assert.ok(!byId('gr-3-3-1').options.includes('Into'));
   assert.match(byId('gr-air1-b5-010').prompt,/adverb of degree/);assert.match(byId('gr-air1-b4-004').solution,/not necessarily a dangling modifier/);assert.match(byId('gr-air1-b1-040').prompt,/group of employees/);
  }else{
   assert.match(byId('sc-1-3-1').prompt,/formal singular-agreement/);assert.match(byId('sc-1-3-1').solution,/Plural agreement/);
   assert.equal(byId('sc-air1-b2-008').answer,'The manager promised to release the payment on Tuesday.');assert.match(byId('sc-air1-b2-005').solution,/not automatically a dangling modifier/);
  }
 }
});


test('Vocabulary editorial review: precise meanings, contextual disambiguation and replacement targets',()=>{
 const review=read('varc/vocabulary-editorial-review.json'),bank=['vocabulary-practice',...Array.from({length:8},(_,i)=>'vocabulary-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json'));
 assert.equal(bank.length,400);assert.equal(review.scope.timedItemsScreened,400);assert.equal(review.scope.correctedItems,13);assert.equal(review.changes.length,13);assert.equal(new Set(review.changes.map(c=>c.id)).size,13);
 const byId=id=>bank.find(q=>q.id===id);
 for(const c of review.changes){const q=byId(c.id);assert.ok(q,c.id);assert.equal(q.prompt,c.after.prompt);assert.deepEqual(q.options,c.after.options);assert.equal(q.answer,c.after.answer);assert.equal(q.solution,c.after.solution);assert.equal(q.headword,c.after.headword);assert.equal(q.options.indexOf(q.answer),c.before.options.indexOf(c.before.answer));}
 assert.equal(byId('voc-air1-b1-018').answer,'Confirmed');assert.match(byId('voc-air1-b3-041').prompt,/remained eligible/);
 assert.equal(byId('voc-air1-b4-031').answer,'Etymologist');assert.equal(byId('voc-air1-b4-042').answer,'Accommodate');
 assert.equal(byId('voc-air1-b6-038').answer,'Halt the progression of');assert.match(byId('voc-air1-b7-037').solution,/does not require lifelong or permanent residence/);
 assert.match(byId('voc-air1-b8-022').prompt,/less reliable/);
});


test('Para Jumbles and Odd Sentence Out editorial review: dependencies and exclusion regressions',()=>{
 for(const [chapter,n,total,corrected] of [['para-jumbles',4,180,8],['odd-sentence-out',3,140,7]]){
  const review=read('varc/'+chapter+'-editorial-review.json'),bank=[chapter+'-practice',...Array.from({length:n},(_,i)=>chapter+'-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json'));
  assert.equal(bank.length,total);assert.equal(review.scope.timedItemsScreened,total);assert.equal(review.scope.correctedItems,corrected);assert.equal(review.changes.length,corrected);assert.equal(new Set(review.changes.map(c=>c.id)).size,corrected);
  const byId=id=>bank.find(q=>q.id===id);
  for(const c of review.changes){const q=byId(c.id);assert.ok(q,c.id);assert.deepEqual(q,c.after);assert.equal(q.answer,c.before.answer);assert.deepEqual(q.options,c.before.options);assert.deepEqual(q.verification.display,c.before.verification.display);assert.equal(q.concept,c.before.concept);assert.equal(q.difficulty,c.before.difficulty);assert.equal(q.expected,c.before.expected);}
  if(chapter==='para-jumbles'){
   assert.match(byId('pj-air1-b1-003').verification.ordered[3],/After accounting for both the transport and charging emissions/);
   assert.match(byId('pj-air1-b1-012').verification.ordered[0],/proportion of its visitors/);
   assert.match(byId('pj-air1-b4-037').verification.ordered[4],/that independent assessment/);
  }else{
   assert.match(byId('os-air1-b1-008').verification.main[3],/noise reduction persisted/);
   assert.match(byId('os-air1-b2-001').verification.main[0],/observing people/);
   assert.match(byId('os-air1-b3-040').verification.main[3],/without claiming/);
  }
 }
});


test('Para Completion and Para Summary editorial review: continuity, scope and causal precision',()=>{
 for(const [chapter,n,total] of [['para-completion',4,180],['para-summary',3,140]]){
  const review=read('varc/'+chapter+'-editorial-review.json'),bank=[chapter+'-practice',...Array.from({length:n},(_,i)=>chapter+'-air1-batch'+(i+1))].flatMap(f=>read('varc/'+f+'.json'));
  assert.equal(bank.length,total);assert.equal(review.scope.timedItemsScreened,total);assert.equal(review.scope.correctedItems,7);assert.equal(review.changes.length,7);assert.equal(new Set(review.changes.map(c=>c.id)).size,7);
  const byId=id=>bank.find(q=>q.id===id);
  for(const c of review.changes){const q=byId(c.id);assert.ok(q,c.id);assert.deepEqual(q,c.after);assert.equal(q.options.indexOf(q.answer),c.before.options.indexOf(c.before.answer));assert.equal(q.concept,c.before.concept);assert.equal(q.difficulty,c.before.difficulty);assert.equal(q.expected,c.before.expected);assert.equal(q.source,c.before.source);}
  if(chapter==='para-completion'){
   assert.match(byId('pc-air1-b1-021').answer,/rising attendance/);
   assert.match(byId('pc-air1-b1-029').prompt,/waste placed in recycling bins/);
   assert.match(byId('pc-air1-b3-002').prompt,/If the original records are preserved/);
   assert.match(byId('pc-air1-b4-013').prompt,/Despite these gains/);
  }else{
   assert.match(byId('ps-5-2-2').answer,/Reported conflicts fell/);
   assert.match(byId('ps-air1-b1-030').answer,/total consumption/);
   assert.match(byId('ps-air1-b1-040').answer,/reported greater repair confidence/);
   assert.match(byId('ps-air1-b3-022').answer,/possible pre-existing differences/);
   assert.match(byId('ps-air1-b3-028').answer,/after the bonus was introduced/);
  }
 }
});


test('Final VARC editorial screen: all ten chapter review reports and reading regressions',()=>{
 const review=read('varc/varc-editorial-review.json'),audit=read('varc/varc-coverage-audit.json');
 assert.equal(review.chapterCount,10);assert.equal(review.chapters.length,10);assert.equal(review.timedItemsScreened,2092);assert.equal(review.correctedItems,103);
 let screened=0,corrected=0;const changedIds=new Set();
 for(const c of review.chapters){
  const chapter=audit.chapters.find(x=>x.id===c.id),report=read('varc/'+c.report),bank=chapter.practiceFiles.flatMap(f=>read('varc/'+f));
  assert.equal(report.scope.timedItemsScreened,bank.length);assert.equal(c.timedItemsScreened,bank.length);assert.equal(c.correctedItems,report.changes.length);assert.equal(c.remainingTimedItemsNotFlagged,bank.length-report.changes.length);
  screened+=bank.length;corrected+=report.changes.length;
  for(const change of report.changes){assert.ok(!changedIds.has(change.id));changedIds.add(change.id);const q=bank.find(x=>x.id===change.id);assert.ok(q,change.id);assert.equal(q.answer,change.after.answer);assert.equal(q.prompt,change.after.prompt);assert.deepEqual(q.options,change.after.options);assert.equal(q.solution,change.after.solution);assert.equal(q.options.indexOf(q.answer),change.before.options.indexOf(change.before.answer));}
  if(c.id==='critical-reading'){
   assert.match(bank.find(q=>q.id==='cr-air1-b3-013').prompt,/completed an independent review before renewal/);
   assert.match(bank.find(q=>q.id==='cr-air1-b3-032').answer,/half the first factory/);
   assert.match(bank.find(q=>q.id==='cr-air1-b1-018').answer,/faster completion/);
   assert.match(bank.find(q=>q.id==='cr-air1-b2-042').answer,/old and new systems/);
  }
  if(c.id==='reading-comprehension'){
   assert.match(bank.find(q=>q.id==='rc-air1-b7-p1-q5').answer,/randomly assigned/);
   assert.match(bank.find(q=>q.id==='rc-air1-b3-p1-q4').answer,/without relying on deliberately reserved capacity/);
  }
 }
 assert.equal(screened,2092);assert.equal(corrected,103);assert.equal(changedIds.size,103);assert.equal(review.remainingTimedItemsNotFlagged,1989);
});
