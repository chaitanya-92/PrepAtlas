// Ordered indexes preserve question order, duplicates and the original scoring semantics.
export function groupBy(items,key){const groups=new Map();for(const item of items){const k=key(item);if(k==null)continue;const group=groups.get(k);if(group)group.push(item);else groups.set(k,[item])}return groups}
export function passageGroups(items){return [...groupBy(items,q=>q.passage||null).values()]}
export function attemptSummary(attempts,slow=()=>false){let attempted=0,correct=0,seconds=0,skipped=0,slowCorrect=0,wrong=0;for(const a of attempts){if(a.answer===null){skipped++;continue}attempted++;seconds+=a.seconds;if(a.correct){correct++;if(slow(a))slowCorrect++}else wrong++}return {attempted,correct,accuracy:attempted?Math.round(correct/attempted*100):null,average:attempted?Math.round(seconds/attempted):null,skipped,slowCorrect,wrong}}
export function chapterAttemptGroups(attempts,scope){return groupBy(attempts,a=>{const q=scope.get(a.questionId);return q?q.subject+'|'+q.chapter:null})}
