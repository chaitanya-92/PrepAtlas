import {ArrowDown,ArrowRight} from 'lucide-react';
import type {Concept} from '../content';
import {QuantWorkedDiagram} from './QuantWorkedDiagram';
import {ReasoningVisual} from './ReasoningVisual';
import './diagram-layout.css';
type Row={label:string;cells:string[]};
const rows:Record<string,Row[]>={
 'LR08-1-2':[{label:'Siblings',cells:['R (brother)','↔','S (gender unknown)']}],
 'LR08-1-4':[{label:'Generation 1',cells:['A (brother)','↔','B (mother)']},{label:'Generation 2',cells:['','↓','C']}],
 'LR08-1-5':[{label:'Parents',cells:['A','↔ siblings ↔','B']},{label:'Children',cells:['C','↔ cousins ↔','D']}],
 'LR08-2-1':[{label:'Family chain',cells:['Woman','↓ daughter','Only daughter','↓ son','Boy']}],
 'LR08-2-2':[{label:'Decode symbols',cells:['A','father of →','B','mother of →','C']}],
 'LR08-2-3':[{label:'Possible relationships',cells:['A (gender unknown)','↔ sibling ↔','B (mother)','→ child C']}],
 'LR08-2-4':[{label:'Three generations',cells:['Father','→ Son','→ Son’s son']}],
 'LR09-1-2':[{label:'Facing',cells:['North ↑','Right → East','Right → South ↓']}],
 'LR09-1-3':[{label:'Relative positions',cells:['B','↑ North to A','→ East to C','C is north-east of B']}],
 'LR09-2-2':[{label:'Bearing',cells:['North 0°','Clockwise +135°','South-east 135°']}],
 'LR09-2-3':[{label:'Shadow direction',cells:['West ← shadow','Pole','Sun → East']}],
 'LR10-1-1':[{label:'Left to right',cells:['Left end','11 people','A','23 people','Right end']},{label:'Rank of A',cells:['12th from left','↔','24th from right']}],
 'LR10-1-2':[{label:'Count once',cells:['14 left of A','A','18 right of A','Total 33']}],
 'LR10-1-3':[{label:'Left to right',cells:['A at 7','8 … 18 (11 people)','B at 19']}],
 'LR10-1-4':[{label:'Left to right',cells:['8 through A','5 between','9 from B','Total 22']}],
 'LR10-1-5':[{label:'Before',cells:['A at 10','B at 24']},{label:'After swap',cells:['B at 10','A at 24 → 17th from right']}],
 'LR10-2-1':[{label:'Tall → short',cells:['A','> B','> C','> D']}],
 'LR10-2-2':[{label:'Possible order 1',cells:['A','> B','> C']},{label:'Possible order 2',cells:['A','> C','> B']}],
 'LR10-2-3':[{label:'Forward movement',cells:['Rank 18','← 11 places','Rank 7']}],
 'LR11-1-2':[{label:'Page-left → right · face south ↓',cells:['1 ↓','2 B ↓','3 A ↓','4 ↓','5 ↓']}],
 'LR11-1-3':[{label:'Page-left → right',cells:['1','2','3 A ↑','4 C','5 B ↓']}],
 'LR11-1-4':[{label:'Upper row · facing south',cells:['A ↓','B ↓','C ↓']},{label:'Lower row · facing north',cells:['P ↑','Q ↑','R ↑']}],
 'LR11-2-4':[{label:'Clockwise seats',cells:['1 A corner','2 side','3 corner','4 side','5 B corner','6 side','7 corner','8 side']}],
 'LR11-2-5':[{label:'Valid order 1',cells:['A','B','C','D']},{label:'Valid order 2',cells:['A','B','D','C']}],
 'LR11-3-1':[{label:'Seats facing north',cells:['1 A ↑','2 F ↑','3 C ↑','4 B ↑','5 D ↑','6 E ↑']}],
 'LR12-1-2':[{label:'Top → bottom',cells:['4 Green','3 Yellow','2 Blue','1 Red']}],
 'LR12-1-3':[{label:'Days',cells:['Mon A','Tue C','Wed B','Thu D']}],
 'LR12-1-4':[{label:'Person / colour',cells:['A · red','B · green','C · blue']}],
 'LR12-1-5':[{label:'Person / city / job',cells:['A · Pune · doctor','B · Delhi · chef','C · Goa · pilot']}],
 'LR12-1-6':[{label:'Implication',cells:['C not selected','→ A excluded','→ B selected']}],
 'LR12-1-7':[{label:'Valid floors 1 → 3',cells:['B','A','C']},{label:'Alternative floors 1 → 3',cells:['C','A','B']}],
 'LR12-2-1':[{label:'Bottom → top',cells:['1 D','2 E','3 C','4 B','5 A']}],
 'LR13-1-1':[{label:'Input',cells:['8','3','6','1']},{label:'Step I · move minimum',cells:['1','8','3','6']}],
 'LR13-1-2':[{label:'Input',cells:['4','9','2','7']},{label:'Step I · move maximum',cells:['9','4','2','7']}],
 'LR13-1-3':[{label:'Input',cells:['sun','ant','dog','bat']},{label:'Step I · alphabetically first',cells:['ant','sun','dog','bat']}],
 'LR13-1-4':[{label:'Input',cells:['8','dog','2','ant']},{label:'Step I · word',cells:['ant','8','dog','2']},{label:'Step II · number',cells:['ant','2','8','dog']}],
 'LR13-2-1':[{label:'Input',cells:['23','51','76']},{label:'Digit sums',cells:['2+3','5+1','7+6']},{label:'Output',cells:['5','6','13']}],
 'LR13-2-2':[{label:'Positions',cells:['1','2','3','4']},{label:'Input',cells:['4','7','2','9']},{label:'Operation',cells:['+2','retain','+2','retain']},{label:'Output',cells:['6','7','4','9']}],
 'LR13-2-3':[{label:'Input',cells:['8','2','5']},{label:'Step I',cells:['2','8','5']},{label:'Step II',cells:['2','5','8']}],
 'LR13-2-4':[{label:'Input',cells:['3','1','2']},{label:'Step I',cells:['1','3','2']},{label:'Step II',cells:['1','2','3']}],
 'LR24-1-2':[{label:'Relative angular speed',cells:['6°/min minute','− 0.5°/min hour','= 5.5°/min']},{label:'12 hours',cells:['720 × 5.5°','÷360°','11 coincidences']}],
 'LR24-1-4':[{label:'True hours',cells:['1','2','3','4','5']},{label:'Cumulative gain (min)',cells:['2','4','6','8','10']}],
 'LR24-1-5':[{label:'Mirror clock',cells:['3:20 = 200 min','720 − 200','520 min = 8:40']}],
 'LR24-2-1':[{label:'Leap-year decision',cells:['1900 divisible by 100','Not divisible by 400','Ordinary year']}],
 'LR24-2-2':[{label:'Weekday cycle',cells:['Monday','+10 ≡ +3','Thursday']}],
 'LR24-2-3':[{label:'Elapsed days',cells:['Apr 1 Monday','+29 ≡ +1','Apr 30 Tuesday']}],
 'LR24-2-4':[{label:'Calendar matching',cells:['Same start weekday','Same leap status','Same calendar']}],
 'LR29-1-1':[{label:'Undirected path',cells:['A','— B —','C','— D']},{label:'B neighbours',cells:['A','C','Degree 2']}],
 'LR29-1-2':[{label:'Directed path',cells:['A','→ B','→ C','→ D']}],
 'LR29-1-3':[{label:'Route 1',cells:['A','— B —','C']},{label:'Route 2',cells:['A','— D —','C']}],
 'LR29-2-1':[{label:'Route 1',cells:['A','→ B','→ D']},{label:'Route 2',cells:['A','→ C','→ D']}],
 'LR29-2-2':[{label:'Shortest paths',cells:['R R U','R U R','U R R']}],
 'LR29-2-3':[{label:'Component 1',cells:['A','— B —','C']},{label:'Component 2',cells:['D','— E']}],
 'LR29-2-4':[{label:'Euler test',cells:['Connected graph','Degrees 2,2,2,2','All even','Euler circuit exists']}]
};
export function WorkedDiagram({concept:c}:{concept:Concept}){
 if(c.subject==='Quantitative Aptitude')return <QuantWorkedDiagram concept={c}/>;
 const row=rows[c.id];
 if(c.id==='LR09-1-5')return <ReasoningVisual spec={{kind:'route',points:[[0,0],[0,5],[5,5],[5,0],[0,0]]}} solution/>;
 if(c.id==='LR09-2-1')return <ReasoningVisual spec={{kind:'route',points:[[0,0],[0,4],[3,4]]}} solution/>;
 if(c.id==='LR09-2-4')return <ReasoningVisual spec={{kind:'route',points:[[0,0],[4,0],[4,3]]}} solution/>;
 if(c.id==='LR24-1-3')return <ReasoningVisual spec={{kind:'clock',hour:6,minute:0}} solution/>;
 if(c.id==='LR11-2-2')return <ReasoningVisual spec={{kind:'ring',size:8,anchor:3,inward:false,labels:['1','2','A','4','B','6','7','8']}} solution/>;
 if(c.id==='LR11-2-3')return <ReasoningVisual spec={{kind:'ring',size:6,anchor:1,inward:true,labels:['A','2','3','B','5','C']}} solution/>;
 if(!row)return null;
 return <div className="pa-diagram"><div className="pa-diagram-heading">Worked example · visual trace</div>{row.map((r,i)=><div key={r.label}>{i>0&&<ArrowDown size={15} className="pa-worked-arrow"/>}<small>{r.label}</small><div className="pa-worked-row">{r.cells.map((s,j)=><span key={j}>{s}</span>)}</div></div>)}</div>
}
