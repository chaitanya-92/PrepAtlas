import {ArrowDown,ArrowRight,AlertTriangle,CheckCircle2,RotateCcw} from 'lucide-react';
import strategies from '../content/cet-strategies.json';
import numberSeries from '../content/number-series-approaches.json';
import type {Concept} from '../content';
import {quantStrategy} from './QuantWorkedDiagram';
import './diagram-layout.css';
const lookup=strategies as Record<string,string[]>;
const numbers=numberSeries as Record<string,string[]>;
const seriesParts:Record<string,string[]>={
 'Alphabet Series':['Map letters to ranks','Find shifts, gaps or group rule','Extend the verified pattern','Check wrap-around and letter order.'],
 'Alphanumeric Series':['Separate letters, digits and symbols','Find the rule for each component or position','Combine the next components','Do not apply a letter rule to a number or symbol.'],
 'Continuous Pattern Series':['Mark known characters and blank positions','Find the shortest consistent repeating or growing block','Fill blanks from left to right','Do not restart a block at each blank.']
};
function strategy(c:Concept){
 if(c.subject==='Quantitative Aptitude'){const q=quantStrategy(c);if(q)return q;}
 const exact=numbers[c.id]||(c.chapter==='Series'?seriesParts[c.part]:undefined);
 const fallback=lookup[c.chapter]||['Inspect given information','Identify the rule','Apply it consistently','Check every constraint','Choose the matching option','Check scope and units.'];
 return exact?{steps:exact.slice(0,3),prevention:exact[3],specific:true}:{steps:fallback.slice(0,4),prevention:fallback[5],specific:false};
}
function Connector(){return <span className="pa-diagram-connector" aria-hidden="true"><ArrowRight className="pa-arrow-horizontal" size={18}/><ArrowDown className="pa-arrow-vertical" size={18}/></span>}
export function CETApproach({concept:c}:{concept:Concept}){
 const {steps,specific}=strategy(c);
 return <section className="pa-diagram pa-approach" aria-label={'Approach map for '+c.title}>
 <div className="pa-diagram-heading"><span>Approach map</span><small>{specific?c.title:c.chapter+' · applied to '+c.title}</small></div>
 <div className="pa-flow-track" data-steps={steps.length}>{steps.map((s,i)=><div className="pa-flow-unit" key={i}><div className="pa-flow-card"><span className="pa-step-number">{String(i+1).padStart(2,'0')}</span><span>{s}</span></div>{i<steps.length-1&&<Connector/>}</div>)}</div>
 <div className="pa-decision-flow"><div className="pa-down-link" aria-hidden="true"><ArrowDown size={18}/></div><div className="pa-decision-node">Does the result satisfy every relevant clue?</div><div className="pa-fork" aria-hidden="true"/><div className="pa-outcomes"><div className="pa-outcome pa-outcome-pass"><CheckCircle2 size={16}/><div><small>YES</small><strong>Choose the answer</strong></div></div><div className="pa-outcome pa-outcome-retry"><RotateCcw size={16}/><div><small>NO</small><strong>Recheck or mark for return</strong></div></div></div></div>
 </section>
}
export function CETTrap({concept:c}:{concept:Concept}){const {prevention}=strategy(c);return <section className="pa-diagram pa-trap" aria-label={'Trap map for '+c.title}><div className="pa-diagram-heading"><span><AlertTriangle size={14}/> Trap map</span><small>Recognize → correct</small></div><div className="pa-trap-track"><div className="pa-trap-card"><small>COMMON ERROR</small><strong>{c.trap}</strong></div><Connector/><div className="pa-trap-card pa-trap-prevent"><small>PREVENTION CHECK</small><strong>{prevention}</strong></div></div></section>}
