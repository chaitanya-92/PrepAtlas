// Primary concepts are explicit curricular links, not independent educator approval.
// A question can exercise several skills; this records one primary practice target.
const direct={
 'Series|Constant difference':'1A-1','Series|Second difference':'1B-3','Series|Geometric progression':'1A-6',
 'Alphabet Test|Alphabet positions':'AT-A-2','Number Test|Digit sum':'NT-A-2','Number Test|Digit product':'NT-A-2','Number Test|Reversal':'NT-A-4',
 'Coding-Decoding|Letter coding':'CD-A-1','Blood Relations|Generation chains':'LR08-1-3','Direction Sense|Shortest displacement':'LR09-1-4',
 'Ranking and Ordering|Opposite rank':'LR10-1-1','Seating Arrangements|Multi-clue arrangement':'LR11-3-1','Seating Arrangements|Circular multi-clue':'LR11-2-3',
 'Puzzles|Floor positions':'LR12-1-1','Puzzles|Floor puzzle':'LR12-1-1','Puzzles|Attribute matching':'LR12-1-5',
 'Machine Input-Output|Machine sorting':'LR13-1-1','Syllogism|Categorical inference':'LR14-2-5','Inequalities|Transitivity':'LR15-1-2',
 'Statement and Conclusion|Necessary conclusion':'LR16-1-1','Statement and Conclusion|Quantifiers':'LR16-1-2','Statement and Conclusion|Conditional':'LR16-1-3','Statement and Conclusion|Numerical evidence':'LR16-1-5','Statement and Conclusion|Scope':'LR16-1-4',
 'Statement and Assumption|Necessary assumption':'LR17-1-2','Statement and Assumption|Feasibility':'LR17-1-3','Statement and Assumption|Comparison':'LR17-1-4','Statement and Assumption|Sample inference':'LR17-1-4','Statement and Assumption|Recommendation':'LR17-1-3',
 'Statement and Arguments|Relevant support':'LR18-1-1','Statement and Arguments|Relevant opposition':'LR18-1-4','Statement and Arguments|Evidence':'LR18-1-2','Statement and Arguments|Fallacy':'LR18-1-5','Statement and Arguments|Proportionality':'LR18-1-3',
 'Course of Action|Immediate action':'LR19-1-1','Course of Action|Evidence gathering':'LR19-1-4','Course of Action|Prevention':'LR19-1-2','Course of Action|Feasibility':'LR19-1-3','Course of Action|Prioritisation':'LR19-1-1',
 'Cause and Effect|Confounding':'LR20-1-3','Cause and Effect|Temporal order':'LR20-1-1','Cause and Effect|Common cause':'LR20-1-3','Cause and Effect|Control':'LR20-1-6','Cause and Effect|Causal chain':'LR20-1-5',
 'Critical Reasoning|Strengthen':'LR21-1-2','Critical Reasoning|Weaken':'LR21-1-3','Critical Reasoning|Resolve paradox':'LR21-1-5','Critical Reasoning|Evaluate':'LR21-1-6','Critical Reasoning|Conclusion':'LR21-1-1',
 'Venn Diagrams|Two-set counting':'LR22-1-3','Clocks and Calendars|Clock angle':'LR24-1-1','Mathematical Operations|Custom operators':'LR25-1-3','Logical Sequence of Words|Dictionary order':'LR26-1-4',
 'Selection and Distribution|Pigeonhole':'LR27-1-5','Games and Tournaments|Round robin':'LR28-1-1','Games and Tournaments|Knockout':'LR28-1-2','Routes and Networks|Weighted route':'LR29-1-4'
};
export function primaryLRConcept(q){
 if(q.concept)return q.concept;
 const key=q.chapter+'|'+q.type,s=q.solution||'',p=q.prompt||'';
 if(direct[key])return direct[key];
 switch(key){
 case 'Missing Character|Number matrix':
  return /square/i.test(s)?'MC-B-1':/product|multiply|×|times/i.test(s)?'MC-B-3':/sum|add/i.test(s)?'MC-A-1':undefined;
 case 'Analogy|Number analogy':
  return /cube|³|\^3/i.test(s)?'AN-C-7':/square|²|\^2/i.test(s)?'AN-C-10':/multiply|×|3n/i.test(s)?'AN-C-20':undefined;
 case 'Classification|Odd numeral':
  return /square/i.test(p)?'CL-D-4':/multiple|divisib/i.test(p+' '+s)?'CL-D-6':undefined;
 case 'Seating Arrangements|Circular positions':return q.diagram?.inward===true?'LR11-2-1':q.diagram?.inward===false?'LR11-2-2':undefined;
 case 'Data Sufficiency|Numerical sufficiency':return q.answer==='Either alone'?'LR23-1-2':q.answer==='Both together'?'LR23-1-3':'LR23-1-1';
 case 'Venn Diagrams|Three-set survey':return /exactly two|only one|only A|only B|only C/i.test(p)?'LR22-1-5':'LR22-1-4';
 case 'Coding-Decoding|Shared message decoding':return /decode|represented by/i.test(p)?'CD-F-2':/codes| and /i.test(p)?'CD-F-3':'CD-F-1';
 case 'Games and Tournaments|League table':return /total|drawn|across|overall/i.test(p)?'LR28-2-1':/win|loss|lose|draw/i.test(p)&&!/points/i.test(p)?'LR28-1-4':'LR28-1-3';
 case 'Binary Logic|Compound truth values':return /XOR|iff/i.test(p)?'LR30-1-3':/implies|→/i.test(p)?'LR30-1-4':'LR30-1-5';
 default:return undefined;
 }
}
