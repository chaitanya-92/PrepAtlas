import {useId,useState} from 'react';
import type {DiagramSpec,Question} from '../content';
import {AnswerResult,SolutionSteps} from '../shared/StudyContent';
import {ReasoningVisual} from './ReasoningVisual';

export function PracticeSolution({question,math,diagram}:{question:Question;math:boolean;diagram?:DiagramSpec}){
  const [open,setOpen]=useState(false);
  const id=useId();
  return <div className="practice-solution">
    <button type="button" className="secondary" aria-expanded={open} aria-controls={id} onClick={()=>setOpen(value=>!value)}>
      {open?'Hide solution':'View solution'}
    </button>
    <div id={id} hidden={!open}>{open&&<>
      <AnswerResult answer={question.answer} math={math}/>
      <SolutionSteps text={question.solution} math={math}/>
      {diagram&&<ReasoningVisual spec={diagram} solution/>}
    </>}</div>
  </div>;
}
