export function generateAdvanced(){
 const questions=[],sets=[],P=["A","B","C","D","E","F","G","H"],perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(r=>[x,...r]));
 const add=(set,type,prompt,ans,options,solution)=>{let o=[...new Set([String(ans),...options.map(String)])].slice(0,5);if(o.length!==5)throw Error(set.id+" options");let k=(questions.length*3+2)%5;o=o.slice(k).concat(o.slice(0,k));questions.push({id:set.id+"-q"+(questions.filter(q=>q.setId===set.id).length+1),chapter:set.chapter,type,prompt,answer:String(ans),options:o,solution,expected:50,difficulty:"Hard",setId:set.id});};
 const num=(set,type,prompt,a,sol,extra=[])=>add(set,type,prompt,a,[...extra,a+1,a-1,a+2,a-2,a+3],sol);
 // Mixed-facing circles. Use all 7! anchor-fixed arrangements, select indirect clues until a unique assignment is forced.
 for(let n=0;n<6;n++){
  const anchor=P[0],rest=P.slice(1),order=[anchor,...rest.slice().sort((a,b)=>((a.charCodeAt(0)*(n+3)+n)%17)-((b.charCodeAt(0)*(n+3)+n)%17))],face=Object.fromEntries(P.map((p,i)=>[p,(i+n)%3!==0]));
  const idx=(r,x)=>r.indexOf(x),off=(r,a,b)=>(idx(r,a)-idx(r,b)+8)%8;
  const all=perm(rest).map(r=>[anchor,...r]);
  const candidates=[];
  for(let i=0;i<8;i++)for(let j=0;j<8;j++){if(i===j)continue;const a=order[i],b=order[j],delta=(i-j+8)%8;
   if(delta===4)candidates.push({rule:["offset",a,b,4],text:`${a} sits opposite ${b}.`});
   else if(delta===1||delta===2||delta===6||delta===7){const clockwise=delta<=2,steps=clockwise?delta:8-delta,left=face[b]?clockwise:!clockwise;candidates.push({rule:["offset",a,b,delta],text:`${a} sits ${steps===1?"immediately": "second"} ${left?"left":"right"} of ${b}.`});}
  }
  // Prefer informative clues between non-anchor nodes; retain some ambiguity until final clues.
  let valid=all,chosen=[];
  while(valid.length>1){let best=null,bestCount=Infinity;for(const c of candidates){if(chosen.includes(c))continue;const [_,a,b,d]=c.rule;const count=valid.filter(r=>off(r,a,b)===d).length;if(count>0&&count<valid.length&&count<bestCount){best=c;bestCount=count}}if(!best)throw Error("circle");chosen.push(best);const [_,a,b,d]=best.rule;valid=valid.filter(r=>off(r,a,b)===d);}
  if(valid[0].join()!==order.join())throw Error("circle mismatch");
  const set={id:`adv-circle-${n+1}`,chapter:"Seating Arrangements",title:`Mixed-facing circle ${n+1}`,context:`Eight people A–H occupy equally spaced seats around a circle. ${P.filter(x=>face[x]).join(", ")} face the centre; ${P.filter(x=>!face[x]).join(", ")} face outside. Left/right refer to the reference person's facing.\n${chosen.map((x,i)=>`${i+1}. ${x.text}`).join("\n")}`,diagram:{kind:"ring",size:8,anchor:1,inward:face.A},solutionDiagram:{kind:"ring",size:8,anchor:1,inward:face.A,labels:order},verification:{kind:"circle",names:P,order,clues:chosen.map(c=>c.rule)}};
  sets.push(set);const sol=`Anchor A at clockwise seat 1 (rotation is irrelevant). Using each reference person's facing, translate left/right into signed clockwise offsets. The unique clockwise order is ${order.join(" → ")}.`;
  for(let j=0;j<3;j++){const reference=order[(n+j*2)%8],delta=j===0?4:j===1?2:7,answer=order[(order.indexOf(reference)+delta)%8];const direction=delta===4?"opposite":delta===2?(face[reference]?"second left of":"second right of"):(face[reference]?"immediately right of":"immediately left of");add(set,"Circular multi-clue",`Who sits ${direction} ${reference}?`,answer,P.filter(x=>x!==reference),sol);}
  const ref=order[2],other=order[6];add(set,"Circular multi-clue",`Which pair sits opposite each other?`,`${ref} and ${other}`,[`${order[0]} and ${order[1]}`,`${order[1]} and ${order[3]}`,`${order[4]} and ${order[7]}`,`${order[2]} and ${order[5]}`],sol);
 }
 // 5-person two-attribute logic grid, 120 × 120 candidates. Clues include attribute associations and exclusions.
 const names=P.slice(0,5),colors=["Red","Blue","Green","Yellow","White"],jobs=["Doctor","Pilot","Chef","Teacher","Designer"],ps=perm(colors),js=perm(jobs);
 for(let n=0;n<6;n++){
  const targetC=ps[(n*17+23)%ps.length],targetJ=js[(n*31+7)%js.length],worlds=ps.flatMap(c=>js.map(j=>({c,j})));
  const candidates=[];
  for(let i=0;i<5;i++){const person=names[i];for(const color of colors)if(color!==targetC[i])candidates.push({r:["notColor",i,color],t:`${person} does not own the ${color.toLowerCase()} bag.`});for(const job of jobs)if(job!==targetJ[i])candidates.push({r:["notJob",i,job],t:`${person} is not the ${job.toLowerCase()}.`});candidates.push({r:["link",targetC[i],targetJ[i]],t:`The ${targetJ[i].toLowerCase()} owns the ${targetC[i].toLowerCase()} bag.`});}
  function ok(w,r){return r[0]==="notColor"?w.c[r[1]]!==r[2]:r[0]==="notJob"?w.j[r[1]]!==r[2]:w.c.indexOf(r[1])===w.j.indexOf(r[2]);}
  let valid=worlds,chosen=[];
  while(valid.length>1){let best=null,bestCount=Infinity;for(const cand of candidates){if(chosen.includes(cand))continue;const count=valid.filter(w=>ok(w,cand.r)).length;if(count>0&&count<valid.length&&count<bestCount){best=cand;bestCount=count;}}if(!best)throw Error("grid");chosen.push(best);valid=valid.filter(w=>ok(w,best.r));}
  if(valid[0].c.join()!==targetC.join()||valid[0].j.join()!==targetJ.join())throw Error("grid mismatch");
  const set={id:`adv-grid-${n+1}`,chapter:"Puzzles",title:`Two-attribute logic grid ${n+1}`,context:`Five people A–E each have a different bag colour (${colors.join(", ")}) and a different profession (${jobs.join(", ")}).\n${chosen.map((c,i)=>`${i+1}. ${c.t}`).join("\n")}`,diagram:{kind:"grid",cells:[["Person","Bag","Job"],...names.map(p=>[p,"?","?"])]},solutionDiagram:{kind:"grid",cells:[["Person","Bag","Job"],...names.map((p,i)=>[p,targetC[i],targetJ[i]])]},verification:{kind:"matching",names,colors,jobs,clues:chosen.map(c=>c.r),answerColors:targetC,answerJobs:targetJ}};
  sets.push(set);const sol=`Use the colour–profession links to eliminate impossible person assignments. The unique completed table is:\n${names.map((p,i)=>`${p}: ${targetC[i]}, ${targetJ[i]}`).join("\n")}.`;
  add(set,"Attribute matching",`What is ${names[n%5]}'s profession?`,targetJ[n%5],jobs,sol);
  add(set,"Attribute matching",`Which colour belongs to ${names[(n+2)%5]}?`,targetC[(n+2)%5],colors,sol);
  add(set,"Attribute matching",`Who owns the ${targetC[(n+3)%5].toLowerCase()} bag?`,names[(n+3)%5],names,sol);
  add(set,"Attribute matching",`What is the bag colour of the ${targetJ[(n+4)%5].toLowerCase()}?`,targetC[(n+4)%5],colors,sol);
 }
 // Message coding with deliberately unordered tokens, six-word permutations and exactly one valid codebook.
 const wordPools=[["red","blue","green","white","black","pink"],["book","pen","desk","chair","lamp","paper"],["tea","milk","bread","rice","fruit","water"],["north","south","east","west","up","down"],["train","bus","car","boat","plane","bike"],["spring","summer","autumn","winter","rain","snow"]];
 for(let n=0;n<6;n++){
  const words=wordPools[n],tokens=["ki","lo","ra","mi","tu","se"].map((x,i)=>x+(n+1)),tokenOrder=perm(tokens)[n*103%720],patterns=[[0,1,2],[1,3,4],[0,4,5],[2,3,5],[0,2,4]],lines=patterns.map(a=>({words:a.map(i=>words[i]),tokens:a.map(i=>tokenOrder[i]).reverse()}));
  let valid=perm(tokens).filter(candidate=>lines.every(l=>l.words.map(w=>candidate[words.indexOf(w)]).sort().join()===l.tokens.slice().sort().join()));if(valid.length!==1)throw Error("code");
  const set={id:`adv-code-${n+1}`,chapter:"Coding-Decoding",title:`Unordered message codes ${n+1}`,context:`Each word has a distinct code, but words and codes may appear in different orders.\n${lines.map((l,i)=>`${i+1}. ${l.words.join(" ")} = ${l.tokens.join(" ")}`).join("\n")}`,verification:{kind:"code",words,tokens,lines,order:tokenOrder}};sets.push(set);
  const sol=`Intersect statements and eliminate established pairs. The only compatible mapping is ${words.map((w,i)=>w+" = "+tokenOrder[i]).join("; ")}.`;
  add(set,"Shared message decoding",`What is the code for ${words[n%6]}?`,tokenOrder[n%6],tokens,sol);
  add(set,"Shared message decoding",`Which word is represented by ${tokenOrder[(n+3)%6]}?`,words[(n+3)%6],words,sol);
  const a=(n+1)%6,b=(n+4)%6;add(set,"Shared message decoding",`Give the codes for ${words[a]} and ${words[b]} in order.`,`${tokenOrder[a]}, ${tokenOrder[b]}`,[`${tokenOrder[b]}, ${tokenOrder[a]}`,`${tokenOrder[(a+1)%6]}, ${tokenOrder[b]}`,`${tokenOrder[a]}, ${tokenOrder[(b+1)%6]}`,`${tokenOrder[(a+2)%6]}, ${tokenOrder[(b+2)%6]}`],sol);
  const c=(n+2)%6;add(set,"Shared message decoding",`Which word is represented by ${tokenOrder[c]}?`,words[c],words,sol);
 }
 // League scoring sets: use actual simulated round-robin results, not incompatible aggregate data.
 for(let n=0;n<6;n++){
  const teams=P.slice(0,5),games=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){const mode=(i*3+j*7+n*5+Math.floor(n/3)*(i+j))%3;games.push([teams[i],teams[j],mode===0?"Draw":mode===1?teams[i]:teams[j]]);}
  const rows=teams.map(t=>{let W=0,D=0,L=0;for(const [a,b,r] of games)if(a===t||b===t){if(r==="Draw")D++;else if(r===t)W++;else L++;}return {t,W,D,L,points:3*W+D}});
  const set={id:`adv-league-${n+1}`,chapter:"Games and Tournaments",title:`League results ${n+1}`,context:`Five teams A–E play one match against each other. Win = 3 points, draw = 1, loss = 0. Results:\n${games.map(([a,b,r])=>`${a} vs ${b}: ${r==="Draw"?"draw":r+" wins"}`).join("\n")}`,verification:{kind:"league",teams,games,rows}};sets.push(set);
  let row=rows[n%5];num(set,"League table",`How many points does team ${row.t} earn?`,row.points,`${row.W} wins × 3 + ${row.D} draws = ${row.points}.`);
  row=rows[(n+2)%5];num(set,"League table",`How many matches does team ${row.t} lose?`,row.L,`Its record is ${row.W} wins, ${row.D} draws, ${row.L} losses.`);
  const draws=games.filter(g=>g[2]==="Draw").length;num(set,"League table","Total drawn matches?",draws,`Count ${draws} matches marked draw.`);
  const total=rows.reduce((a,r)=>a+r.points,0);num(set,"League table","Total points across all teams?",total,`Decisive matches distribute 3 points; drawn matches distribute 2. ${games.length-draws}×3+${draws}×2=${total}.`);
 }
 return {questions,sets};
}
