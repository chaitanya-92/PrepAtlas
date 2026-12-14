// Derive plain-language placement steps from the existing verified seating constraints.
// This is display-only: never changes the registered question or its checkpoint fingerprint.
let permutations;
const mod=(x,n)=>((x%n)+n)%n;
const people='ABCDEFGH'.split('');
const colors=['Red','Blue','Green','Gold','Pink','White','Black','Purple'];
const range=Array.from({length:8},(_,i)=>i);
const perms=a=>a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p])):[[]];
const matches=(p,c)=>{
 const [k,a,b,d]=c,x=p[a],y=p[b];
 switch(k){
 case 'at':return x===b;
 case 'in':return (x<4?0:1)===b;
 case 'offset':return mod(x-y,8)===d;
 case 'rowoffset':return (x<4)===(y<4)&&(x-y)*(y<4?-1:1)===d;
 case 'pageoffset':return (x<4)===(y<4)&&x-y===d;
 case 'ringoffset':return (x<4)===(y<4)&&mod(x-y,4)===d;
 case 'pair':return mod(x-y,8)===4;
 case 'side':return x%4<y%4;
 case 'near':return (x<4)===(y<4)&&Math.abs(x-y)===1;
 case 'adj':return [1,7].includes(mod(x-y,8));
 case 'corner':return x%2===0;
 case 'if':return !matches(p,a)||matches(p,b);
 case 'xor':return matches(p,a)!==matches(p,b);
 default:return false;
 }
};
export function simpleSeatingSteps(set,q){
 const v=set?.verification;
 if(!set?.id?.startsWith('lr-seat-mastery-')||!v||!Array.isArray(v.clues)||!Array.isArray(v.p))return null;
 const seat=p=>v.layout==='concentric'?(p<4?'inner ':'outer ')+['north','east','south','west'][p%4]:v.layout==='rows'?(p<4?'upper':'lower')+' row, column '+(p%4+1):'seat '+(p+1);
 const all=permutations??=perms(range);
 const derive=(clues,names,expected,heading)=>{
  let candidates=all,known=new Map(),steps=[];
  for(let i=0;i<clues.length;i++){
   candidates=candidates.filter(p=>matches(p,clues[i]));
   if(!candidates.length)return null;
   const found=[];
   for(const a of range){
    const position=candidates[0][a];
    if(!known.has(a)&&candidates.every(p=>p[a]===position)){known.set(a,position);found.push(names[a]+' → '+seat(position));}
   }
   if(found.length)steps.push(heading+' clue '+(i+1)+': '+found.join('; ')+'.');
  }
  if(candidates.length!==1||expected.some((p,i)=>p!==candidates[0][i]))return null;
  return steps;
 };
 const primary=derive(v.clues,people,v.p,'Use');
 if(!primary)return null;
 const steps=[v.layout==='rows'?'Keep the two rows aligned; the upper row faces south, the lower row north.':v.layout==='concentric'?'Keep inner and outer positions separate. Follow the clockwise compass order.':'Number the perimeter clockwise. Keep each reference person’s facing in mind.',...primary];
 if(v.attrs){const secondary=derive(v.attrClues,colors,v.attrs,'Colour');if(!secondary)return null;steps.push(...secondary);}
 const ask=q.verification;
 if(ask?.kind==='swap'){
  const a=people[ask.a],c=people[ask.c];
  const after=v.p.slice();[after[ask.a],after[ask.c]]=[after[ask.c],after[ask.a]];
  if(people[after.indexOf(ask.seat)]!==String(q.answer))return null;
  steps.push('Exchange '+a+' ('+seat(v.p[ask.a])+') and '+c+' ('+seat(v.p[ask.c])+'). Every other seat stays unchanged.');
 }else if(ask?.kind==='opposite'){
  steps.push('From '+people[ask.a]+' at '+seat(v.p[ask.a])+', move to '+seat(mod(v.p[ask.a]+4,8))+'.');
 }else if(ask?.kind==='position')steps.push('Read '+people[ask.a]+' directly from the completed layout.');
 else if(ask?.kind==='occupant')steps.push('Read the person in '+seat(ask.seat)+' from the completed layout.');
 else if(ask?.kind==='color'||ask?.kind==='colorperson')steps.push('Match the person and colour occupying the same seat.');
 else if(ask?.kind==='pair')steps.push('Compare the corresponding positions in the completed layout.');
 return steps;
}
