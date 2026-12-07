export const statusLabels={unvisited:'Not visited',unanswered:'Not answered',answered:'Answered',review:'Marked for review',answeredReview:'Answered & marked for review'};
export function paletteStatus(id,answers,marked,visited){const saved=Object.hasOwn(answers,id);return marked[id]?(saved?'answeredReview':'review'):saved?'answered':visited[id]?'unanswered':'unvisited'}
export function commitResponse(answers,marked,id,value,review){const next={...answers};if(value===null||value===undefined)delete next[id];else next[id]=value;return {answers:next,marked:{...marked,[id]:!!review}}}
// Remove only explicitly identified author coaching lines, not legitimate logical conventions or question directions.
export function examPrompt(text){return text.split('\n').filter(line=>!/^\s*(?:Hint|Shortcut|Solving tip|Solution hint|Approach hint)\s*:/i.test(line)).join('\n').trim()}
export function examDiagramKind(kind){return typeof kind==='string'&&(kind==='abstract-panels'||kind==='abstract-geometry'||kind==='data-table'||kind==='di-mixed'||kind.startsWith('di-bar-')||kind.startsWith('di-line-')||kind.startsWith('di-pie-'))}
