// Independent illustrative models; no mutation of exam questions, scores or learner records.
const input=(label,min,max,step,initial)=>({label,min,max,step,initial});
export const visualModels={
 percent:{title:'Successive percentage changes',inputs:[input('First change (%)',-80,80,5,20),input('Second change (%)',-80,80,5,-10)],rule:'Apply the second change to the new base, not the original.',trap:'Equal percentage increases and decreases do not cancel.'},
 ratio:{title:'Ratio allocation',inputs:[input('First share units',1,12,1,3),input('Second share units',1,12,1,4)],rule:'Divide the total by the sum of the ratio units.',trap:'The parts of the ratio are not percentages.'},
 work:{title:'Combined work rates',inputs:[input('A alone (days)',2,24,1,6),input('B alone (days)',2,24,1,3)],rule:'Add rates, not completion times.',trap:'Combined completion time is less than either individual time for positive independent rates.'},
 remainder:{title:'Remainder on a number line',inputs:[input('Dividend',0,100,1,47),input('Divisor',2,12,1,7)],rule:'Dividend = divisor × quotient + remainder.',trap:'The remainder must be nonnegative and smaller than the divisor.'},
 quadratic:{title:'Quadratic vertex',inputs:[input('Vertex x-coordinate',-4,4,1,1),input('Vertex height',-5,5,1,-2),input('Curvature a',1,3,1,1)],rule:'For a > 0, y = a(x−h)²+k has minimum k at x=h.',trap:'The vertex is not necessarily a root.'},
 triangle:{title:'Right-triangle geometry',inputs:[input('Base',1,12,1,4),input('Height',1,12,1,3)],rule:'Area = half the base × perpendicular height.',trap:'Use perpendicular height, not the sloping side.'},
 cylinder:{title:'Cylinder volume',inputs:[input('Radius',1,10,1,3),input('Height',1,12,1,5)],rule:'Volume = circular base area × height.',trap:'Doubling radius quadruples volume when height is fixed.'},
 probability:{title:'Equally likely outcomes',inputs:[input('Favourable outcomes',0,10,1,3),input('Unfavourable outcomes',1,10,1,7)],rule:'Probability = favourable outcomes / total equally likely outcomes.',trap:'Do not divide by unfavourable outcomes.'},
 di:{title:'Data interpretation: weighted growth',inputs:[input('Group A previous',10,100,10,40),input('Group B previous',10,100,10,60),input('Group A current',10,150,10,60),input('Group B current',10,150,10,70)],rule:'Combined growth uses combined previous and current totals.',trap:'Do not simply average the two percentage changes.'},
 venn:{title:'Two-set inclusion–exclusion',inputs:[input('Only A',0,12,1,5),input('Only B',0,12,1,4),input('Both',0,12,1,3),input('Neither',0,12,1,2)],rule:'Count the overlap once in the union.',trap:'The sum of individual set sizes double-counts the intersection.'},
 direction:{title:'Direction and shortest distance',inputs:[input('Eastward distance',1,12,1,4),input('Northward distance',1,12,1,3)],rule:'For perpendicular legs, use Pythagoras for displacement.',trap:'Total path length differs from straight-line displacement.'},
 rotation:{title:'Rotation and reflection',inputs:[input('Clockwise quarter turns',0,3,1,1),input('Vertical mirror (0 off, 1 on)',0,1,1,0)],rule:'Rotate first; if enabled, reflect across a vertical axis afterward.',trap:'Rotation and reflection are different operations and order can matter.'}
};
export const chapterModels={
 'Quantitative Aptitude':{'Arithmetic':['percent','ratio','work'],'Number Systems':['remainder'],'Algebra':['quadratic'],'Geometry':['triangle'],'Mensuration':['cylinder'],'Modern Mathematics':['probability'],'Data Interpretation':['di']},
 'Logical Reasoning':{'Venn Diagrams':['venn'],'Direction Sense':['direction'],'Syllogism':['venn']},
 'Abstract Reasoning':{'Figure Series':['rotation'],'Figure Analogy':['rotation'],'Mirror and Water Images':['rotation'],'Figure Matrix':['rotation']}
};
export function modelsFor(subject,chapter){return chapterModels[subject]?.[chapter]||[]}
export function initialValues(id){return visualModels[id].inputs.map(x=>x.initial)}
const fmt=x=>Number(x.toFixed(3)).toString();
export function evaluateVisual(id,values){
 const def=visualModels[id];if(!def||values.length!==def.inputs.length||values.some((v,i)=>!Number.isFinite(v)||v<def.inputs[i].min||v>def.inputs[i].max))throw Error('Invalid visual model input');
 const [a,b,c,d]=values;
 switch(id){
 case 'percent':{const first=100+a,final=first*(1+b/100);return {bars:[['Original',100],['After first change',first],['After second change',final]],result:'Net change: '+fmt(final-100)+'%',steps:['Original base = 100','After first change = '+fmt(first),'Apply second change to '+fmt(first),'Final = '+fmt(final)]};}
 case 'ratio':return {bars:[['A',a],['B',b]],result:'A: '+fmt(100*a/(a+b))+'%; B: '+fmt(100*b/(a+b))+'%',steps:['Total ratio units = '+(a+b),'A gets '+a+'/'+(a+b),'B gets '+b+'/'+(a+b)]};
 case 'work':return {bars:[['A rate',1/a],['B rate',1/b],['Combined rate',1/a+1/b]],result:'Combined time: '+fmt(a*b/(a+b))+' days',steps:['A rate = 1/'+a,'B rate = 1/'+b,'Combined rate = '+fmt(1/a+1/b),'Time = 1 / combined rate']};
 case 'remainder':{const q=Math.floor(a/b),r=a%b;return {result:'Quotient '+q+'; remainder '+r,steps:[a+' = '+b+' × '+q+' + '+r,'0 ≤ '+r+' < '+b],points:[q*b,a,(q+1)*b]};}
 case 'quadratic':return {result:'Minimum = '+b+' at x = '+a,steps:['y = '+c+'(x − ('+a+'))² + ('+b+')','The squared term is nonnegative','At x = '+a+' the square is zero'],points:[a,b,c]};
 case 'triangle':return {result:'Area = '+fmt(a*b/2)+' square units',steps:['Base = '+a,'Perpendicular height = '+b,'Area = '+a+' × '+b+' / 2'],points:[a,b]};
 case 'cylinder':return {result:'Volume = '+a*a*b+'π ≈ '+fmt(Math.PI*a*a*b)+' cubic units',steps:['Base area = '+a*a+'π','Height = '+b,'Volume = base area × height'],points:[a,b]};
 case 'probability':return {bars:[['Favourable',a],['Unfavourable',b]],result:'Probability = '+a+'/'+(a+b)+' ≈ '+fmt(a/(a+b)),steps:['Total outcomes = '+(a+b),'Favourable outcomes = '+a,'Divide favourable by total']};
 case 'di':return {bars:[['A previous',a],['A current',c],['B previous',b],['B current',d]],result:'Combined growth: '+fmt((c+d-a-b)/(a+b)*100)+'%',steps:['Previous total = '+(a+b),'Current total = '+(c+d),'Change = '+(c+d-a-b),'Divide by previous total and multiply by 100']};
 case 'venn':return {result:'A ∪ B = '+(a+b+c)+'; total = '+(a+b+c+d),steps:['A = '+(a+c),'B = '+(b+c),'A ∩ B = '+c,'Union = '+(a+c)+' + '+(b+c)+' − '+c],points:[a,b,c,d]};
 case 'direction':return {result:'Displacement = '+fmt(Math.hypot(a,b))+'; path = '+(a+b),steps:['East = '+a,'North = '+b,'Distance = √('+a+'² + '+b+'²)'],points:[a,b]};
 case 'rotation':{const p=((a%4)+4)%4,after=b?(4-p)%4:p;return {result:'Arrow points '+['up','right','down','left'][after],steps:['Start: arrow points up','Rotate clockwise '+a*90+'°',b?'Reflect left ↔ right across vertical axis':'No reflection'],points:[after]};}
 default:throw Error('Unknown model');
 }
}
