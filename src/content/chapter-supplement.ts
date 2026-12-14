// These original items belong only to chapter practice. Their stable IDs support local recovery.
import type {Question} from './index';

export function chapterSupplement(): Question[] {
  const rows: Question[] = [];
  const add = (chapter:string, n:number, type:string, prompt:string, answer:string, alternatives:string[], solution:string, hard=false) => {
    const choices=[...new Set([answer,...alternatives])].slice(0,5);
    if(choices.length!==5) throw Error('Incomplete choices for '+chapter+' '+n);
    const offset=(n*3+1)%5;
    rows.push({id:'chapter40-'+chapter+'-'+n,chapter,type,prompt,answer,solution,
      options:[...choices.slice(offset),...choices.slice(0,offset)],difficulty:hard?'Hard':n%2?'Medium':'Easy',
      expected:hard?65:35,source:'chapter-original'});
  };
  const units=['repair requests','grant applications','permit renewals','library orders','travel claims','course registrations','inspection reports','service tickets'];
  const sites=['West','North','Central','East','South'];
  const letter=(n:number)=>String.fromCharCode(65+(n+260)%26);
  for(let n=0;n<40;n++){
    const hard=n>=20, site=sites[Math.floor(n/8)], unit=units[n%8], a=21+n, b=4+n%7;
    const siteUnit=site+' desk for '+unit;
    const evaluate=(chapter:string, type:string, context:string, claims:[string,boolean,string][])=>{
      // Rotate the three positions so the right combination depends on the facts.
      const k=n%3, ordered=[...claims.slice(k),...claims.slice(0,k)];
      const labels=['I','II','III'];
      const valid=labels.filter((_,i)=>ordered[i][1]);
      const answer=valid.length?valid.join(' and ')+' only':'None';
      const options=['I only','II only','III only','I and II only','I and III only','II and III only','None'];
      add(chapter,n,type,context+'\n'+ordered.map(([s],i)=>labels[i]+'. '+s).join('\n')+'\nWhich of the statements above are supported?',answer,options.slice(n%4).concat(options),ordered.map(([,yes,why],i)=>labels[i]+(yes?' follows. ':' fails. ')+why).join('\n'),hard);
    };
    const rule='At the '+siteUnit+', every expedited file needs a signature. ';
    evaluate('Statement and Conclusion','Necessary inference',rule+(hard?'A signed file needs inspection unless it has a waiver. File K is expedited and has no waiver.':'File K is expedited. File J has a signature.'),hard?[
      ['K needs a signature.',true,'Apply the expedited-file rule.'],['K needs inspection once signed.',true,'K lacks the only stated exemption.'],['Every inspected file is expedited.',false,'The rules give no converse.']]:[
      ['K needs a signature.',true,'K satisfies the condition.'],['J must be expedited.',false,'Other files may also be signed.'],['K has already been signed.',false,'A requirement does not establish completion.']]);
    evaluate('Statement and Assumption','Necessary assumptions','The '+siteUnit+' proposes to eliminate return visits solely by sending a usable confirmation to each applicant by text.'+(hard?' Applicants may share phones. The plan allows a delegate to show the message.':''),[
      ['The applicant'+(hard?' or delegate':'')+' can access the confirmation.',true,'Without access the proposed mechanism cannot work.'],['Every applicant owns a personal smartphone.',false,'A usable text does not require individual smartphone ownership.'],[hard?'Showing the message can replace the return visit.':'Sending texts has zero cost.',hard,hard?'The proposal relies on substitution for the visit.':'A plan can work while incurring cost.']]);
    evaluate('Statement and Arguments','Evaluate reasons','The '+siteUnit+' wants to split one queue into two to reduce mean waiting time, with the same staff.'+(hard?' A trial reported shorter waits but omitted people who left before service.':''),[
      ['A comparison under equal arrivals and staffing bears on the proposal.',true,'The comparison addresses the stated outcome.'],[hard?'Excluding those who left may bias the trial.':'Choosing attractive queue signs proves the change works.',hard,hard?'The measured group may differ from everyone who joined.':'Appearance alone supplies no waiting-time evidence.'],['Two queues necessarily double service capacity.',false,'The number of staff is unchanged.']]);
    evaluate('Course of Action','Proportionate response','The '+siteUnit+' found '+b+' duplicate entries among '+a+' records. Original records are retained. Staff may flag duplicates and verify the originals before any correction.'+(hard?' Two entries share a name but have different reference numbers.':''),[
      ['Flag suspected matches and compare originals.',true,'Verification directly addresses the duplicates.'],['Delete every repeated name automatically.',false,'A shared name is insufficient evidence.'],[hard?'Retain the two records until their identifiers are checked.':'Stop processing all records permanently.',hard,hard?'The reference-number difference needs investigation.':'Permanent closure is disproportionate.']]);
    evaluate('Cause and Effect','Causal alternatives','The '+siteUnit+' recorded more enquiries and more delayed files in the same week.'+(hard?' A system outage both delayed approvals and triggered automatic enquiry reminders.':''),[
      ['The two counts alone establish that enquiries caused the delays.',false,'Coincidence does not settle direction.'],[hard?'The outage provides a common-cause explanation.':'A common cause remains possible.',true,hard?'The outage affects both processes.':'The counts do not eliminate a third factor.'],[hard?'Every enquiry must have been due to the outage.':'Delays could have prompted enquiries.',!hard,hard?'A common cause need not explain every observation.':'Reverse direction is consistent with the evidence.']]);
    evaluate('Critical Reasoning','Evaluate a comparison','The '+siteUnit+' introduced a checklist. The error rate fell from '+(b+8)+'% to '+b+'%. The supervisor credits the checklist.'+(hard?' During the second period only routine files were accepted.':''),[
      ['The decline alone proves the checklist caused it.',false,'A before-and-after comparison leaves alternative causes open.'],['Comparing similar files with and without the checklist would test the explanation.',true,'Comparable groups help isolate the change.'],[hard?'A different file mix could explain the decline.':'A lower rate guarantees fewer errors in absolute numbers.',hard,hard?'Routine files may have a different baseline risk.':'The volumes of files may differ.']]);
    const names=['Mira','Ravi','Anu','Dev','Leela','Arun','Tara','Nikhil'];
    const [x,y,z,w]=Array.from({length:4},(_,i)=>names[(n+i*(n%3+1)+Math.floor(n/8))%8]);
    const kin=['Maternal grandmother','Paternal grandmother','Maternal grandfather','Paternal grandfather','Mother','Father','Brother','Sister'];
    const parent=n%2?'mother':'father', elder=n%4<2?'mother':'father';
    const relation=(parent==='mother'?'Maternal ':'Paternal ')+(elder==='mother'?'grandmother':'grandfather');
    add('Blood Relations',n,'Trace generations',hard?`${x} and ${y} are full siblings. ${z} is their ${parent}. ${w} is the ${elder} of ${z}. How is ${w} related to ${n%2?x:y}?`:`${x} is the ${parent} of ${y}. ${z} is the ${elder} of ${x}. How is ${z} related to ${y}?`,relation,kin,`Follow the child's ${parent} to that parent's ${elder}: ${relation}.`,hard);
    const numeric=(chapter:string,type:string,prompt:string,ans:number,why:string)=>add(chapter,n,type,prompt,String(ans),[1,-1,2,-2,3].map(d=>String(ans+d)),why,hard);
    numeric('Ranking and Ordering','Positions from opposite ends',hard?`In a row of ${a+b+15}, A ranks ${b}th from the left. After A exchanges places with B, A ranks ${a}th from the right. How many people originally stood between them?`:`In a row of ${a+b}, a runner ranks ${b} from the front. What is the rank from the back?`,hard?15:a+1,hard?`B's original left rank was ${b+16}. Subtract ${b} and one endpoint gap to get 15.`:`Back rank = ${a+b} − ${b} + 1 = ${a+1}.`);
    numeric('Direction Sense','Net displacement',`Walk ${a} m east, ${b+3} m north, ${hard?a+4:a} m west, then ${b} m south. What is your straight-line distance in metres from the start?`,hard?5:3,hard?'The net legs are 4 m west and 3 m north. Their hypotenuse is 5 m.':'East and west cancel. The net movement is 3 m north.');
    const h=1+n%11,m=hard?7+n%48:0,raw=Math.abs(30*h-5.5*m),angle=Math.min(raw,360-raw);
    numeric('Clocks and Calendars','Hand angles',`At ${h}:${String(m).padStart(2,'0')}, what is the smaller angle between the hands in degrees?`,angle,`From twelve the hands are at ${30*h+m/2}° and ${6*m}°. Take the smaller separation.`);
    numeric('Mathematical Operations','Substitution and precedence',`Let x ◆ y = ${b}x − y. Evaluate ${hard?'('+a+' ◆ 3) ◆ 2':a+' ◆ 3'}.`,hard?b*(b*a-3)-2:b*a-3,`First calculate ${b} × ${a} − 3 = ${b*a-3}.`+(hard?` Apply ◆ again: ${b} × ${b*a-3} − 2.`:''));
    const tasks=['record','screen','assign','inspect','release'].map(v=>v+' '+unit);
    const order=[...tasks.slice(n%5),...tasks.slice(0,n%5)];
    const ranks=[1,2,3,4,5], shown=hard?[2,0,3,1]:[1,2,0,3];
    add('Logical Sequence of Words',n,'Precedence constraints','At the '+siteUnit+', the workflow has these constraints. '+shown.map(i=>'“'+order[i]+'” precedes “'+order[i+1]+'”.').join(' ')+(hard?' If the first two stages have finished, which stage is second among the remaining ones?':' Which stage must be third?'),order[hard?3:2],ranks.map(i=>order[i-1]),'The constraints give '+order.join(' → ')+'.',hard);
    if(!hard){
      numeric('Puzzles','Floor assignments',`A building has ${a} floors. Tara lives three floors below the roof. Nila lives ${b} floors below Tara and Dev is directly above Nila. On which floor does Dev live?`,a-2-b,`Tara is on ${a-3}, Nila on ${a-3-b}, so Dev is on ${a-2-b}.`);
      // Positions in a 5×5 grid give a direct, one-operation visual exercise.
      const row=1+Math.floor(n/5),col=n%5+1;
      const grid=(cells:number[])=>Array.from({length:5},(_,r)=>Array.from({length:5},(_,c)=>cells.includes(5*r+c)?'■':'□').join('')).join(' / ');
      const tile=(r:number,c:number)=>(r-1)*5+c-1;
      const idx=tile(row,col);
      const gridItem=(chapter:string,type:string,prompt:string,correct:number[],why:string)=>{
        const answer=grid(correct);
        add(chapter,n,type,prompt,answer,[1,2,3,4].map(d=>grid(correct.map(v=>(v+d)%25))),why);
      };
      gridItem('Mirror and Water Images','Single reflection','Reflect this grid in a vertical mirror on its right: '+grid([idx]),[tile(row,6-col)],'A vertical mirror preserves the row and maps column c to 6 − c.');
      const r=1+Math.floor((n%10)/2),c=1+(n%2);
      const line=n<10, pos=line?tile(r,c):tile(c,r);
      gridItem('Paper Folding and Cutting','Unfold one crease',`A 5 × 5 sheet is folded ${line?'right to left along column 3':'bottom to top along row 3'}. A hole passes through both layers at row ${Math.floor(pos/5)+1}, column ${pos%5+1} of the original grid. Choose the unfolded sheet.`,[pos,line?tile(Math.floor(pos/5)+1,5-pos%5):tile(5-Math.floor(pos/5),pos%5+1)],'Reflect the punch across the crease and keep both positions.');
      const fixed=(idx+8)%25;
      gridItem('Figure Completion','Missing piece','Fill the target without overlap. Target: '+grid([idx,fixed])+' Fixed piece: '+grid([fixed]),[idx],'Remove the fixed cell from the target.');
      gridItem('Pattern Assembly','Overlay pieces','Which grid results from overlaying these two pieces without turning either one? A: '+grid([idx])+' B: '+grid([fixed]),[idx,fixed],'Keep the marked positions from both pieces.');
    }
    if(hard){
      const start=n%26, tokens=Array.from({length:5},(_,i)=>letter(start+i*(i+1)/2));
      add('Alphabet Test',n,'Alphabet positions after ordering','Arrange '+tokens.join(', ')+' alphabetically. Move '+b+' letters forward cyclically from the middle letter. Where do you land?',letter([...tokens].sort()[2].charCodeAt(0)-65+b),[1,2,3,4].map(d=>letter([...tokens].sort()[2].charCodeAt(0)-65+b+d)),'Sorted order: '+[...tokens].sort().join(', ')+'. Advance '+b+' positions.',true);
      const num=234+n*13, digits=String(num).split('').map(Number);
      numeric('Number Test',n%2?'Digit reversal':'Digit transformation',`Reverse the three digits of ${num}, subtract its digit sum and give the result.`,Number(String(num).split('').reverse().join(''))-digits.reduce((s,v)=>s+v,0),'Reverse first, then subtract '+digits.join(' + ')+'.');
      const f=(x:number,y:number)=>x*y+x-y;
      numeric('Missing Character','Row operations',`Find the missing result using one common rule. (${b}, 3) → ${f(b,3)}; (${b+1}, 4) → ${f(b+1,4)}; (${a}, 5) → ?`,f(a,5),`Multiply the inputs, add the first and subtract the second: ${a} × 5 + ${a} − 5.`);
      numeric('Analogy','Paired operations',`Using one relation, ${b} : ${b*b+b+1} and ${b+2} : ${(b+2)*(b+3)+1}. What corresponds to ${a}?`,a*(a+1)+1,'Multiply each input by its successor and add one.');
      const sequence=Array.from({length:5},(_,i)=>(a+i)*(a+i+1));
      add('Classification',n,'Pronic numbers','Four values are products of consecutive positive integers. Which one differs?',String(sequence[3]+1),sequence.filter((_,i)=>i!==3).map(String),`The nearby product ${a+3} × ${a+4} equals ${sequence[3]}, one below the exception.`,true);
      const value=b+a;
      add('Data Sufficiency',n,'Independent statements',`Find integer x. I: x² = ${value*value}. II: x ${n%2?'is positive':'= '+value+'.'} Which information is sufficient?`,n%2?'Both together only':'II alone',['I alone','II alone','Either alone','Both together only','Even together insufficient'],'I leaves both signs possible. '+(n%2?'II selects the positive root.':'II supplies the value directly.'),true);
      numeric('Selection and Distribution','Restricted groups',`From ${b} designers and ${a} analysts select three people, exactly two designers. How many groups are possible?`,b*(b-1)/2*a,`Choose two of ${b} designers and one of ${a} analysts.`);
      numeric('Routes and Networks','Compare route costs',`Only two routes connect A to D: A–B–D costs ${a} + ${b+4} units; A–C–D costs ${a-2} + ${b+5}. A fee of 2 applies once on the route via C. Find the cheaper total.`,a+b+4,'Compare the two full totals including the fee. Via B costs one unit less.');
      numeric('Games and Tournaments','League fixture counts',`In a ${b+4}-team single round robin, ${b} matches were cancelled permanently. How many matches were played?`,(b+4)*(b+3)/2-b,'Count unordered pairs of teams, then subtract the cancellations.');
      numeric('Binary Logic','Count truth assignments',`A panel has ${n} independent switches. The first two must differ and the last must be on. How many switch settings qualify?`,2**(n-2),'Two choices for the first pair, one for the last switch and two choices for each remaining switch.');
    }
    if(hard){
      const j=n-20, start=j%15, step=2+j%4;
      const alphabet=Array.from({length:6},(_,i)=>letter(start+i*step+i*(i-1)/2));
      add('Series',n,'Alphabet Series',alphabet.slice(0,5).join(', ')+', ?',alphabet[5],[1,2,3,4].map(d=>letter(start+5*step+10+d)),`The forward jumps increase from ${step} to ${step+4}, wrapping after Z.`,true);
      const term=(i:number)=>letter(start+2*i)+(a+i*(i+1)/2);
      add('Series',n+40,'Alphanumeric Series',[0,1,2,3,4].map(term).join(', ')+', ?',term(5),[term(4),term(6),letter(start+10)+(a+14),letter(start+9)+(a+15)],'Letters advance two places. Numerical increments are 1, 2, 3, 4, then 5.',true);
      const block=[0,2,1,3,1].map(k=>letter(start+k)).join('');
      const full=block.repeat(3), gaps=[2,5+j%3,11+j%3], missing=gaps.map(i=>full[i]).join('');
      add('Series',n+80,'Continuous Pattern Series','The shortest repeating block has five letters. Fill the gaps from left to right: '+[...full].map((c,i)=>gaps.includes(i)?'_':c).join(' '),missing,[1,2,3,4].map(d=>letter(full.charCodeAt(gaps[0])-65+d)+missing.slice(1)),'Align equal positions five places apart. The block is '+block+'.',true);
    }
  }
  // The former Table DI example remains a foundation drill under its saved-session ID.
  rows.push({
    id:'chapter-lesson-QA07-04-1-advanced', chapter:'Data Interpretation', concept:'QA07-04-1',
    type:'Row and column totals', difficulty:'Easy', expected:40, source:'lesson-practice',
    prompt:'Store orders recorded across three categories in January, February and March (counts). What is the total for North across all three months? Data: Category | Jan | Feb | Mar; North | 100 | 150 | 250; Central | 150 | 200 | 150; South | 250 | 150 | 100',
    options:['502','498','499','500','501'], answer:'500', solution:'100+150+250=500.',
  });
  return rows;
}

import type {Concept, LessonDiagram} from './index';

// Keep the author's distractors and diagrams when converting worked lessons to MCQs.
export function lessonQuestions(lessons:Concept[]):Question[] {
  const rows:Question[]=[];
  for(const c of lessons){
    const cases:[string,string,string,string,LessonDiagram|undefined,string[]|undefined][]=[
      ['example',c.example,c.answer,c.solution,c.diagrams?.example,undefined],
      ['variant',c.variant.question,c.variant.answer,c.variant.solution,c.diagrams?.variant,undefined],
      ['check',c.check.question,c.check.answer,c.check.feedback,c.diagrams?.check,c.check.options],
    ];
    if(c.advanced)cases.push(['advanced',c.advanced.question,c.advanced.answer,c.advanced.solution,c.diagrams?.advanced,c.advanced.options]);
    for(const [key,raw,answer,solution,diagram,given] of cases){
      let prompt=raw, options=given;
      if(!options){
        const match=raw.match(/(?:^|\n)A[.)]\s+([^\n]+?)\s+B[.)]\s+([^\n]+?)\s+C[.)]\s+([^\n]+?)\s+D[.)]\s+([^\n]+?)\s+E[.)]\s+([^\n]+)\s*$/);
        if(match){options=match.slice(1).map(s=>s.trim());prompt=raw.slice(0,match.index).trim();}
        else if(/^-?\d+$/.test(answer)){
          const value=Number(answer),choices=[value-2,value-1,value,value+1,value+2].map(String);
          const k=c.id.length%5;options=choices.slice(k).concat(choices.slice(0,k));
        }
      }
      if(!options?.includes(answer)||new Set(options).size!==5||!prompt)continue;
      const defaultId='chapter-lesson-'+c.id+'-'+key;
      const id=key==='advanced' ? c.advanced?.practiceId??defaultId : defaultId;
      rows.push({id,chapter:c.chapter,concept:c.id,type:c.title,
        prompt,options,answer,solution,expected:c.seconds||45,difficulty:key==='advanced'?'Hard':key==='example'?'Easy':'Medium',
        source:'lesson-practice',diagram:diagram?{kind:diagram.layout,cells:diagram.cells,panels:diagram.panels}:undefined});
    }
  }
  // Use independently solvable cases from different skills in the same verbal chapter.
  const verbalChapters=['Statement and Conclusion','Statement and Assumption','Statement and Arguments','Course of Action','Cause and Effect','Critical Reasoning','Binary Logic'];
  for(const chapter of verbalChapters){
    const cases=lessons.filter(c=>c.chapter===chapter).flatMap(c=>[
      [c.example,c.answer,c.solution], [c.variant.question,c.variant.answer,c.variant.solution],
      [c.check.question,c.check.answer,c.check.feedback], ...(c.advanced?[[c.advanced.question,c.advanced.answer,c.advanced.solution]]:[])
    ].filter(([,answer])=>/^(yes|no)$/i.test(answer)).map(([prompt,answer,solution])=>({c,prompt,answer:answer.toLowerCase()==='yes'?'Yes':'No',solution})));
    if(cases.length<5)continue;
    for(let i=0;i<cases.length;i++){
      const first=cases[i], rest=cases.filter(x=>x.c.id!==first.c.id);
      if(rest.length<2)continue;
      const second=rest[i%rest.length],third=rest[(i+1)%rest.length];
      const selected=[first,second,third], answer=selected.map(x=>x.answer).join(' / ');
      const alternatives=Array.from({length:8},(_,mask)=>[4,2,1].map(bit=>mask&bit?'Yes':'No').join(' / ')).filter(x=>x!==answer);
      const options=alternatives.slice(i%4,i%4+4);options.splice(i%5,0,answer);
      rows.push({id:'chapter-cases-'+first.c.id+'-'+i,chapter,concept:first.c.id,type:first.c.title,source:'lesson-practice',expected:65,
        difficulty:'Hard',prompt:'Decide each independent case on its stated facts. Select the three answers in order.\n'+selected.map((x,j)=>(j+1)+'. '+x.prompt).join('\n'),
        options,answer,solution:selected.map((x,j)=>(j+1)+'. '+x.answer+'. '+x.solution).join('\n')});
    }
  }
  return rows;
}

// Self-checked recall supplements concepts with small authored MCQ banks.
export function tutorialRecall(lessons:Concept[]):Question[]{
  return lessons.flatMap(c=>{
    const cards=[
      ['method','Describe the method for '+c.title+'.',c.method],
      ['trap','Which mistake should you watch for in '+c.title+'?',c.trap],
      ['clue','How would you recognise a question about '+c.title+'?',c.clue],
      ['example',c.example,c.answer+' — '+c.solution],
      ['variant',c.variant.question,c.variant.answer+' — '+c.variant.solution],
      ['check',c.check.question,c.check.answer+' — '+c.check.feedback],
    ];
    return cards.filter(([,prompt,solution])=>prompt&&solution).map(([key,prompt,solution])=>({
      id:'tutorial-recall-'+c.id+'-'+key,chapter:c.chapter,concept:c.id,type:c.title,
      source:'tutorial-recall',difficulty:'Easy',prompt,solution,expected:c.seconds||45,
      diagram:c.diagrams?.[key as 'example'|'variant'|'check']?{kind:c.diagrams[key as 'example'|'variant'|'check'].layout,cells:c.diagrams[key as 'example'|'variant'|'check'].cells,panels:c.diagrams[key as 'example'|'variant'|'check'].panels}:undefined,
      options:['Recalled','Needs review'],answer:'Recalled'
    }));
  });
}
