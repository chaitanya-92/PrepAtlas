import {useId,useState} from 'react';
import {concepts,type DiagramSpec,type Question} from '../content';
import {authoredSteps,exactPYQ,masteryLabel} from '../content/chapter-mastery.mjs';
import {AnswerResult,SolutionSteps} from '../shared/StudyContent';
import {ReasoningVisual} from './ReasoningVisual';

const conceptById=new Map(concepts.map(c=>[c.id,c]));
export function WorkedPracticeSolution({question,math,diagram}:{question:Question;math:boolean;diagram?:DiagramSpec}){
  const steps=authoredSteps(question.solution),concept=conceptById.get(question.concept||'');
  const brief=steps.length<2;
  return <section className="mastery-worked" aria-label="Step-by-step explanation">
    <h3>Worked solution</h3>
    {brief&&concept?.method&&<div className="mastery-method"><strong>General method</strong><SolutionSteps text={concept.method} math={math}/></div>}
    {brief&&<p className="mastery-note">Brief authored explanation; a fuller question-specific derivation is not yet available.</p>}
    <ol className="mastery-steps" aria-label="Worked solution">{steps.map((step,i)=><li key={i}><SolutionSteps text={step} math={math}/></li>)}</ol>
    {diagram&&<ReasoningVisual spec={diagram} solution/>}
    {concept?.trap&&<div className="mastery-method"><strong>Common mistake</strong><p>{concept.trap}</p></div>}
    <AnswerResult answer={question.answer} math={math}/>
    {exactPYQ(question)&&question.pyq&&<p className="mastery-note">{masteryLabel(question)} · Source: {question.pyq.url}</p>}
  </section>;
}

export function PracticeSolution({question,math,diagram}:{question:Question;math:boolean;diagram?:DiagramSpec}){
  const [open,setOpen]=useState(false);
  const id=useId();
  return <div className="practice-solution">
    <button type="button" className="secondary" aria-expanded={open} aria-controls={id} onClick={()=>setOpen(value=>!value)}>
      {open?'Hide solution':'View solution'}
    </button>
    <div id={id} hidden={!open}>{open&&<>
      <WorkedPracticeSolution question={question} math={math} diagram={diagram}/>
    </>}</div>
  </div>;
}
