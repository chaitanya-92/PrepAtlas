import {readFileSync} from 'node:fs';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {resolve} from 'node:path';

export function auditQuant(root=fileURLToPath(new URL('..',import.meta.url))){
 const read=p=>readFileSync(resolve(root,p),'utf8');
 const index=read('src/content/index.ts'),policy=JSON.parse(read('src/content/quant/air1-policy.json'));
 const imports=new Map([...index.matchAll(/import (\w+) from ['"]\.\/(quant\/[^'"]+\.json)['"]/g)].map(m=>[m[1],'src/content/'+m[2]]));
 const load=v=>{const p=imports.get(v);if(!p)throw Error('Missing registered import: '+v);return JSON.parse(read(p));};
 const parts=[...index.matchAll(/makePart\('([^']+)','([^']+)',(\d+),(\w+),'Quantitative Aptitude'\)/g)];
 const banks=[...index.matchAll(/\{id:'[^']+',title:'([^']+)',subject:'Quantitative Aptitude',questions:\[(.*?)\](?: as Question\[\])?\}/g)];
 const issues=[],warnings=[],chapters=[],globalIds=new Set(),globalConcepts=new Set(),globalModules=new Set(),setIds=new Set(),setCounts=new Map();
 const add=(type,id,detail)=>issues.push({type,id,detail});
 const nonempty=x=>typeof x==='string'&&x.trim().length>0;
 const positive=x=>typeof x==='number'&&Number.isFinite(x)&&x>0;
 for(const [v,p] of imports)if(p.startsWith('src/content/quant/di-')&&p.endsWith('-sets.json'))for(const set of load(v)){
   if(!nonempty(set.id)||!nonempty(set.context))add('invalid-set',set.id,p);
   if(setIds.has(set.id))add('duplicate-set-id',set.id,p);setIds.add(set.id);
 }
 const inspect=(q,chapter,concepts,holdout=false)=>{
  if(!nonempty(q.id)||globalIds.has(q.id))add('duplicate-or-empty-question-id',q.id,chapter);globalIds.add(q.id);
  if(!holdout&&!concepts.has(q.concept))add('orphan-question-concept',q.id,q.concept);
  if(holdout&&!q.setId)add('missing-holdout-set',q.id,chapter);
  if(!positive(q.expected))add('invalid-question-timing',q.id,q.expected);
  if(!nonempty(q.prompt)||!nonempty(q.solution))add('missing-question-text',q.id,chapter);
  if(!Array.isArray(q.options)||q.options.length!==5||new Set(q.options.map(String)).size!==5||q.options.some(o=>!['number','string'].includes(typeof o)||String(o).trim()===''||(typeof o==='number'&&!Number.isFinite(o))))add('invalid-options',q.id,chapter);
  else if(!q.options.some(o=>String(o)===String(q.answer)))add('answer-not-in-options',q.id,chapter);
  if(q.setId){if(!setIds.has(q.setId))add('orphan-set-question',q.id,q.setId);setCounts.set(q.setId,(setCounts.get(q.setId)||0)+1);}
 };
 if(parts.length!==59)add('curriculum-part-count','Quant',parts.length);
 if(banks.length!==Object.keys(policy.chapterTargets).length)add('chapter-bank-count','Quant',banks.length);
 for(const [_,chapter,body] of banks){
  const chapterParts=parts.filter(p=>p[1]===chapter),concepts=new Map(),counts=new Map(),stems=new Set(),files=[];
  const partNumbers=new Set();
  for(const [,name,title,part,variable] of chapterParts){
    if(partNumbers.has(part))add('duplicate-part-number',name,part);partNumbers.add(part);
    for(const module of load(variable)){
     if(!nonempty(module.id)||globalModules.has(module.id))add('duplicate-or-empty-module-id',module.id,chapter);globalModules.add(module.id);
     for(const c of module.concepts||[]){
      if(!nonempty(c.id)||globalConcepts.has(c.id))add('duplicate-or-empty-concept-id',c.id,chapter);globalConcepts.add(c.id);concepts.set(c.id,c);counts.set(c.id,0);
      if(!positive(c.seconds))add('invalid-lesson-timing',c.id,c.seconds);
      for(const k of ['title','explanation','method','shortcut','trap','example','solution'])if(!nonempty(c[k]))add('missing-lesson-field',c.id,k);
      if(c.answer===undefined||String(c.answer).trim()==='')add('missing-example-answer',c.id,chapter);
      for(const k of ['variant','advanced','check'])if(!nonempty(c[k]?.question)||c[k]?.answer===undefined||!nonempty(c[k]?.[k==='check'?'feedback':'solution']))add('incomplete-lesson-exercise',c.id,k);
     }
    }
  }
  let questions=0,duplicateStems=0,untaggedSource=0;
  for(const variable of body.match(/quant\w+/g)||[]){
   const items=load(variable);files.push({file:imports.get(variable),questions:items.length});
   for(const q of items){
    questions++;inspect(q,chapter,concepts);
    counts.set(q.concept,(counts.get(q.concept)||0)+1);
    const stem=(q.setId||'')+'\n'+String(q.prompt||'').trim().replace(/\s+/g,' ');
    if(stems.has(stem)){duplicateStems++;warnings.push({type:'duplicate-stem',id:q.id,chapter});}stems.add(stem);
    if(!nonempty(q.source))untaggedSource++;
   }
  }
  const minimum=policy.mastery.minimumFreshPerConcept,coverageGaps=[...concepts].filter(([id])=>(counts.get(id)||0)<minimum).map(([id,c])=>({id,title:c.title,actual:counts.get(id)||0,missing:minimum-(counts.get(id)||0)}));
  chapters.push({chapter,parts:chapterParts.length,concepts:concepts.size,questions,target:policy.chapterTargets[chapter],targetGap:Math.max(0,policy.chapterTargets[chapter]-questions),coverageGap:coverageGaps.reduce((s,c)=>s+c.missing,0),coverageGaps,duplicateStems,untaggedSource,files});
 }
 const holdout=load('diHoldoutQuestionsRaw');for(const q of holdout)inspect(q,'DI holdout',new Map(),true);
 for(const id of setIds){const n=setCounts.get(id)||0;if(n!==4)add('invalid-set-question-count',id,n);}
 const totals={registeredSets:setIds.size,parts:parts.length,concepts:chapters.reduce((a,c)=>a+c.concepts,0),ordinaryQuestions:chapters.reduce((a,c)=>a+c.questions,0),target:chapters.reduce((a,c)=>a+c.target,0),targetGap:chapters.reduce((a,c)=>a+c.targetGap,0),coverageGap:chapters.reduce((a,c)=>a+c.coverageGap,0),holdoutQuestions:holdout.length,structuralIssues:issues.length};
 return {totals,chapters,issues,warnings};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const report=auditQuant();console.log(JSON.stringify(report,null,2));
 if(report.issues.length||(process.argv.includes('--strict-coverage')&&(report.totals.coverageGap||report.totals.targetGap)))process.exitCode=1;
}
