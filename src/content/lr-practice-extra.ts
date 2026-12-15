import type {Question} from './index';

// Chapter-only drills. Each key is calculated from the given data before rotating the options.
export function reasoningDrills():Question[]{
 const rows:Question[]=[];
 const letter=(i:number)=>String.fromCharCode(65+((i%26)+26)%26);
 function add(chapter:string,type:string,i:number,prompt:string,answer:string,others:string[],solution:string,difficulty='Hard'){
  const options=[...new Set([answer,...others])].slice(0,5);
  if(options.length!==5)throw Error('Incomplete options in '+type);
  const at=(i*3+type.length)%5;
  rows.push({id:'lr-drill-'+type+'-'+i,chapter,type,prompt,answer,solution,expected:difficulty==='Hard'?55:30,
   difficulty,source:'chapter-mastery-original',options:[...options.slice(at),...options.slice(0,at)]});
 }
 const near=(n:number)=>[-2,1,-1,2].map(x=>String(n+x));
 for(let i=0;i<12;i++){
  const a=2+i%4,b=3+i%5;
  const token=(j:number)=>letter(i+a*j)+(b+j*j)+letter(25-i-b*j);
  add('Series','Alphanumeric Series',i,
   'Find the missing group. Letters wrap around the alphabet.\n'+[0,1,2,3,4,5].map(j=>j===3?'?':token(j)).join(', '),
   token(3),[token(2),token(3).replace(String(b+9),String(b+8)),token(3).slice(0,-1)+letter(26-i-3*b),letter(i+3*a-1)+token(3).slice(1)],
   `The first letters advance by ${a}, and the last letters move back by ${b}. Add successive odd numbers to the middle value. The fourth group is ${token(3)}.`);
  const base=[i,i+3,i+1,i+5].map(letter);
  const word=Array.from({length:4},(_,j)=>[...base.slice(j),...base.slice(0,j)].join('')).join('');
  const gap=i%2?[2,7,9,14]:[1,6,8,15];
  const key=gap.map(k=>word[k]).join('');
  add('Series','Continuous Pattern Series',i,
   'Each block of four rotates the preceding block one place to the left. Fill the blanks in order.\n'+[...word].map((c,k)=>gap.includes(k)?'_':c).join(' '),
   key,[0,1,2,3].map(j=>[...key].map((c,k)=>k===j?base[(base.indexOf(c)+1)%4]:c).join('')),
   `Restore the four blocks by moving the first letter of each block to the end. They are ${word.match(/.{4}/g)?.join(', ')}. The blanks give ${key}.`);
 }
 for(let i=0;i<10;i++){
  const simple=i<5, step=i%5+1,level=simple?'Easy':'Medium';
  const term=(j:number)=>letter(i+j*step)+(2*i+3+(simple?j*2:j*(j+1)/2));
  add('Series','Advanced layered series',i,'What comes next? Letters wrap after Z.\n'+[0,1,2,3,4].map(term).join(', ')+', ?',
   term(5),[term(4),term(6),term(5).slice(0,1)+(parseInt(term(5).slice(1))+1),letter(i+step*5-1)+term(5).slice(1)],
   `Move the letter forward ${step} each time. ${simple?'Add 2 to each number.':'Add 1, 2, 3, 4 and then 5.'} This gives ${term(5)}.`,level);
  const start=18+i*3, delta=3+i;
  const row=Array.from({length:6},(_,j)=>start+delta*j+(simple?0:j*(j-1)));
  add('Series','Unlabelled pattern discovery',i,'Find the next term.\n'+row.slice(0,5).join(', ')+', ?',String(row[5]),near(row[5]),
   `The successive gaps are ${row.slice(1).map((v,j)=>v-row[j]).join(', ')}. ${simple?'The gap stays fixed.':'Each gap increases by 2.'} The next term is ${row[5]}.`,level);
  const digits=String(38164+i*173).split('').map(Number);
  const even=digits.filter((_,j)=>j%2===1),odd=digits.filter((_,j)=>j%2===0);
  const total=(v:number[])=>v.reduce((a,b)=>a+b,0);
  const value=total(odd)*2-total(even)**2;
  add('Number Test','Weighted digit positions',i,`Read ${digits.join('')} from the left. Double the sum of the odd-position digits and subtract the square of the sum of the even-position digits. What is the result?`,
   String(value),near(value),`Odd positions sum to ${total(odd)}. Even positions sum to ${total(even)}. Compute 2 × ${total(odd)} − ${total(even)}² = ${value}.`);
 }
 for(let i=0;i<24;i++){
  const row=Array.from({length:12},(_,j)=>letter(i+7*j));
  const left=i%4+1,right=left+4+i%3,offset=2+i%3;
  const order=[...row.slice(0,left-1),...row.slice(left-1,right).reverse(),...row.slice(right)];
  const idx=i%2?right-1:left-1,shift=i%2?-offset:offset,chosen=order[idx+shift];
  add('Alphabet Test','Reverse a segment',i,
   `In the row below, reverse positions ${left} to ${right} inclusive, counted from the left. Which letter is ${offset} places to the ${shift<0?'left':'right'} of position ${idx+1} in the new row?\n${row.join(' ')}`,
   chosen,[1,2,-1,-2].map(k=>order[idx+shift+k]),
   `The new order is ${order.join(' ')}. Count to position ${idx+shift+1} to get ${chosen}.`);
  const h=1+i%11,m=8+(7*i)%47,minutes=(60*h+m+17+i)%720;
  const raw=Math.abs(30*Math.floor(minutes/60)-5.5*(minutes%60)),angle=Math.min(raw,360-raw);
  add('Clocks and Calendars','Elapsed time and angle',i,
   `A clock reads ${h}:${String(m).padStart(2,'0')}. After ${17+i} minutes, what is the smaller angle in degrees between its hands?`,
   String(angle),near(angle),`After the interval the clock reads ${Math.floor(minutes/60)||12}:${String(minutes%60).padStart(2,'0')}. The minute hand is at ${6*(minutes%60)}° and the hour hand at ${minutes/2}°. Take the smaller separation, ${angle}°.`);
 }
 for(let i=0;i<18;i++){
  const [x,y,z,w,r]=Array.from({length:5},(_,j)=>letter(i+3*j));
  const paternal=i%2===0, aunt=i%3===0,up=i%4<2;
  const side=paternal?'father':'mother',relation=aunt?'sister':'brother';
  const ans=up?(paternal?'Paternal ':'Maternal ')+(aunt?'aunt':'uncle'):(aunt?'Niece':'Nephew');
  add('Blood Relations','Linked generations',i,
   up?`${r} is the ${side} of ${x}. ${y} and ${r} are full siblings. ${z} is the mother of ${y}. ${w} is the ${aunt?'daughter':'son'} of ${z} and a full sibling of ${y}. How is ${w} related to ${x}?`:
      `${y} is the ${relation} of ${x}. ${r} is their ${side}. ${z} is the only ${aunt?'daughter':'son'} of ${y}. ${w} is ${z}’s ${aunt?'brother':'sister'} and has the same parents. How is ${z} related to ${x}?`,
   ans,up?['Maternal aunt','Paternal aunt','Paternal uncle','Maternal uncle','Sibling']:['Daughter','Son','Niece','Nephew','Grandchild'],
   up?`${w} is the ${relation} of ${r}, who is ${x}’s ${side}. Hence ${w} is the ${ans.toLowerCase()}.`:`${y} is a sibling of ${x}. Their ${aunt?'daughter':'son'} ${z} is therefore the ${ans.toLowerCase()} of ${x}.`);
  const [east,north,dist]=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[12,16,20],[9,12,15]][i%6];
  const a=i+3,b=8+i%7;
  add('Direction Sense','Relative displacement',i,
   `Starting at the same point, ${x} walks ${a+east} m east and ${b} m north. ${y} walks ${b+north} m north and ${a} m east. What is the straight-line distance in metres between them?`,
   String(dist),near(dist),`Their eastward distances differ by ${east} m and their northward distances by ${north} m. The distance is √(${east}² + ${north}²) = ${dist} m.`);
 }
 const words=['LIME','FERN','GLOW','MATH','ROPE','TIDE','SAND','DUSK','MINT','CAVE','DOVE','BIRD'];
 const shift=(c:string,n:number)=>letter(c.charCodeAt(0)-65+n);
 const rank=(c:string)=>c.charCodeAt(0)-64;
 const variants=(s:string)=>[0,1,2,3].map(j=>[...s].map((c,k)=>j===k?shift(c,1):c).join(''));
 for(const [i,word] of words.entries()){
  const easy=i<5,level=easy?'Easy':'Hard',n=i%4+1;
  const code=(type:string,prompt:string,key:string,others:string[],why:string)=>
    add('Coding-Decoding',type,i,prompt,key,others,why,level);
  const direct=[...word].map((c,k)=>shift(c,easy?n:n+k)).join('');
  code('Direct Letter Coding',`Move each letter of ${word} forward ${easy?'by '+n+' places':'by '+[n,n+1,n+2,n+3].join(', ')+' places respectively'}, wrapping after Z. What is the code?`,
   direct,variants(direct),[...word].map((c,k)=>c+' → '+direct[k]).join(', ')+'. Read the coded letters in order.');
  const vals=[...word].map(c=>rank(c));
  const total=vals.reduce((sum,r,k)=>sum+r*(easy?1:k+1),0);
  code('Number and Symbol Coding',`Using A = 1 through Z = 26, ${easy?'sum the letter values':'multiply each letter value by its position from the left, then add the products'} for ${word}. What is the code?`,
   String(total),near(total),vals.map((v,k)=>easy?String(v):v+' × '+(k+1)).join(' + ')+' = '+total+'.');
  const grid=Array.from({length:25},(_,j)=>letter(i+j));
  const keyAt=(r:number,c:number)=>grid[r*5+c];
  const r=i%5,c=(3*i+1)%5;
  const gridText=Array.from({length:5},(_,j)=>grid.slice(j*5,j*5+5).join(' ')).join('\n');
  const result=keyAt(r,c)+(easy?'':keyAt((r+2)%5,(c+4)%5));
  code('Matrix Coding',`Rows and columns start at 1. A code gives the row then the column. Decode ${r+1}${c+1}${easy?'':', then move two rows down and one column left, wrapping at the edges. Give both letters in order'}.\n${gridText}`,
   result,[1,2,3,4].map(d=>easy?keyAt(r,(c+d)%5):keyAt(r,c)+keyAt((r+2)%5,(c+4+d)%5)),
   `Row ${r+1}, column ${c+1} gives ${result[0]}.`+(easy?'':` After wrapping, row ${(r+2)%5+1}, column ${(c+4)%5+1} gives ${result[1]}.`));
  const name=words.slice(i).concat(words.slice(0,i)).slice(0,5);
  const dict=name.map((s,j)=>s+' is called '+name[(j+1)%5]).join(', ');
  const times=easy?1:2;
  code('Substitution',`${dict}. Starting with ${name[n]}, apply the renaming rule ${easy?'once':'twice'}. What is the resulting name?`,
   name[(n+times)%5],name,`Follow the names in order. ${Array.from({length:times+1},(_,j)=>name[(n+j)%5]).join(' → ')}.`);
  for(const symbolic of [false,true]){
   const symbols=symbolic?['@','#','%','&','*']:['ki','mo','pa','ru','te'];
   const tokens=symbols.slice(n).concat(symbols.slice(0,n));
   const pair=(j:number,k:number)=>`${name[j]} ${name[k]} = ${tokens[k]} ${tokens[j]}`;
   const target=easy?0:2;
   code(symbolic?'Number and Symbol Message Codes':'Deciphering Message Word Codes',
    `Every word has a unique code. Order may change.\n${pair(0,1)}\n${pair(0,2)}\n${pair(3,1)}\nWhich code means ${name[target]}?`,
    tokens[target],tokens,`The first two messages share ${name[0]} and ${tokens[0]}.`+(easy?'':` Remove ${tokens[0]} from the second message to get ${tokens[2]} for ${name[2]}.`));
  }
  const reverse=[...word].reverse().map((x,k)=>shift(x,easy?0:k%2?-n:n)).join('');
  code('Jumbled and Advanced Coding',`Reverse ${word}${easy?'':', then shift letters at odd positions forward '+n+' and at even positions back '+n+' cyclically'}. What is the result?`,
   reverse,variants(reverse),`Reading backwards gives ${[...word].reverse().join('')}.`+(easy?'':` Apply alternating +${n} and −${n} to get ${reverse}.`));
  const transform=(s:string)=>[...s].map((c,k)=>shift(c,easy?n:(k%2?-n:n))).join('');
  const mapped=transform(word),sample=words[(i+3)%words.length];
  add('Analogy','Alphabet Analogy',i,`Apply the same cyclic shift at each corresponding position.\n${sample} : ${transform(sample)} :: ${word} : ?`,
   mapped,variants(mapped),`The shifts are ${easy?'all +'+n:'+'+n+', −'+n+', +'+n+', −'+n}. Applying them gives ${mapped}.`,level);
  const num=easy?i+2:2*i+1,calc=(v:number)=>easy?v+n:v*v+n;
  const target=mapped[0]+calc(num);
  add('Analogy','Alphanumeric and Advanced Mixed Analogy',i,
   `Find the corresponding group. Use the same letter shift and numerical operation in both examples.\nA2 : ${shift('A',n)}${calc(2)}, D4 : ${shift('D',n)}${calc(4)}. ${word[0]}${num} : ?`,
   target,[shift(mapped[0],1)+calc(num),shift(mapped[0],-1)+calc(num),mapped[0]+(calc(num)+1),mapped[0]+(calc(num)-1)],
   `Advance the letter by ${n} and ${easy?'add '+n+' to the number':'square the number and add '+n}. This gives ${target}.`,level);
 }
 const pairs=[
  ['pen','write','knife','cut'],['bird','nest','bee','hive'],['kitten','cat','puppy','dog'],
  ['doctor','hospital','teacher','school'],['wheel','car','page','book'],['pilot','aircraft','captain','ship'],
  ['author','novel','composer','symphony'],['thermometer','temperature','barometer','pressure'],
  ['flock','sheep','shoal','fish'],['seed','plant','egg','chick'],['minute','hour','month','year'],
  ['opaque','transparent','scarce','abundant'],['tailor','cloth','carpenter','wood'],
  ['leaf','tree','petal','flower'],['glove','hand','sock','foot']
 ];
 for(const [i,[a,b,c,d]] of pairs.entries()){
  const type=i<5?'Analogy Fundamentals':i<10?'Word Analogy':'Examination Question Formats';
  const reverse=i>=10;
  add('Analogy',type,i,reverse?`Complete the first pair. ? : ${d} :: ${a} : ${b}`:`Complete the second pair. ${a} : ${b} :: ${c} : ?`,reverse?c:d,
   [a,b,...pairs[(i+2)%pairs.length].slice(2)],`Keep the same relationship and direction. ${a} → ${b}, so ${c} → ${d}.`,'Easy');
 }
 for(let i=0;i<10;i++){
  const x=3+i,y=2*x+1;
  add('Analogy','Examination Question Formats',i,`Which pair has the same numerical rule as ${x} : ${x*x+1} and ${x+1} : ${(x+1)**2+1}?`,
   y+' : '+(y*y+1),[1,2,3,4].map(j=>(y+j)+' : '+((y+j)**2+(j%2?0:2))),
   `Square the first number and add 1. Only ${y}² + 1 = ${y*y+1} fits.`,i<5?'Medium':'Hard');
 }
 const analogies=[
  ['Cartographer : map :: Choreographer','dance','dancer|audience|theatre|music','Each specialist designs the second item. The dancer performs the work.'],
  ['Barometer : pressure :: Hygrometer','humidity','temperature|density|altitude|speed','The second word is the quantity measured by the instrument.'],
  ['Prologue : novel :: Overture','opera','curtain|conductor|encore|auditorium','Each is an introductory section of the work that follows it.'],
  ['Ornithology : birds :: Entomology','insects','rocks|plants|reptiles|fish','Match the scientific discipline to the group it studies.'],
  ['Tepid : hot :: Cool','cold','warm|mild|summer|heat','Move from a mild temperature to a stronger one in the same direction.'],
  ['Architect : blueprint :: Composer','score','instrument|baton|stage|orchestra','Both second terms are written plans for someone else to execute.'],
  ['Sheath : cable :: Husk','grain','soil|root|pollen|rain','Both first terms are protective outer coverings. A husk surrounds a grain.'],
  ['Kiln : pottery :: Forge','metal','ore deposit|coal|clay|anvil','Each is a place where heat is used to work the second material.']
 ];
 analogies.forEach(([stem,key,choices,why],i)=>add('Analogy','Word Analogy',i+30,
  `Which word completes the relationship?\n${stem} : ?`,key,choices.split('|'),why));
 return rows;
}
