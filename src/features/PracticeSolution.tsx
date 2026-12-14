import {useId,useMemo,useState} from 'react';
import {concepts,questionSets,type DiagramSpec,type Question} from '../content';
import {authoredSteps,isPYQ,linkedPYQ,masteryLabel} from '../content/chapter-mastery.mjs';
import {AnswerResult,SolutionSteps} from '../shared/StudyContent';
import {ReasoningVisual} from './ReasoningVisual';
import {classificationQuickSteps,conciseAuthoredSteps} from '../content/lr-option-quality.mjs';
import {simpleSeatingSteps} from '../content/seating-simple-solution.mjs';

const setById=new Map(questionSets.map(s=>[s.id,s]));
const conceptById=new Map(concepts.map(c=>[c.id,c]));
export function WorkedPracticeSolution({question,math,diagram,displayAnswer}:{question:Question;math:boolean;diagram?:DiagramSpec;displayAnswer?:string}){
  const simplified=useMemo(()=>classificationQuickSteps(question)||simpleSeatingSteps(question.setId?setById.get(question.setId):undefined,question),[question]);
  const authored=useMemo(()=>conciseAuthoredSteps(authoredSteps(question.solution)),[question.solution]);
  const steps=simplified||authored,concept=conceptById.get(question.concept||'');
  const brief=steps.length<2;
  return <section className="mastery-worked" aria-label="Step-by-step explanation">
    <h3>Quick solution</h3>
    <AnswerResult answer={displayAnswer?String(question.answer)+' · '+displayAnswer:question.answer} math={math}/>
    {simplified&&<p className="mastery-note">Each step below is calculated from the question's actual data.</p>}
    {brief&&concept?.method&&<div className="mastery-method"><strong>General method</strong><SolutionSteps text={concept.method} math={math}/></div>}
    {brief&&<p className="mastery-note">Brief authored explanation; a fuller question-specific derivation is not yet available.</p>}
    <ol className="mastery-steps" aria-label="Worked solution">{steps.map((step,i)=><li key={i}><SolutionSteps text={step} math={math}/></li>)}</ol>
    {diagram&&<ReasoningVisual spec={diagram} solution/>}
    {concept?.trap&&<div className="mastery-method"><strong>Common mistake</strong><p>{concept.trap}</p></div>}
    {simplified&&<details className="mastery-note"><summary>Original worked notes</summary><SolutionSteps text={question.solution} math={math}/></details>}
    {(isPYQ(question)||linkedPYQ(question))&&question.pyq&&<p className="mastery-note">{masteryLabel(question)} · Source: {question.pyq.url}</p>}
  </section>;
}

export function PracticeSolution({question,math,diagram,displayAnswer}:{question:Question;math:boolean;diagram?:DiagramSpec;displayAnswer?:string}){
  const [open,setOpen]=useState(false);
  const id=useId();
  return <div className="practice-solution">
    <button type="button" className="secondary" aria-expanded={open} aria-controls={id} onClick={()=>setOpen(value=>!value)}>
      {open?'Hide solution':'View solution'}
    </button>
    <div id={id} hidden={!open}>{open&&<>
      <WorkedPracticeSolution question={question} displayAnswer={displayAnswer} math={math} diagram={diagram}/>
    </>}</div>
  </div>;
}
