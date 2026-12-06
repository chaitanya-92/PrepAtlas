export function generateCoding(){
const out=[],A="ABCDEFGHIJKLMNOPQRSTUVWXYZ",L=n=>A[((n-1)%26+26)%26],P=x=>A.indexOf(x)+1,range=(n,f)=>Array.from({length:n},(_,i)=>f(i)),shift=(s,k)=>[...s].map((c,i)=>L(P(c)+(typeof k==="function"?k(i,c):k))).join(""),rev=s=>[...s].reverse().join(""),sort=s=>[...s].sort().join(""),sum=a=>a.reduce((x,y)=>x+y,0),prod=a=>a.reduce((x,y)=>x*y,1);
const add=(id,prompt,answer,wrong,solution)=>{let o=[...new Set([answer,...wrong].map(String))].slice(0,5);if(o.length!==5)throw Error(id+" "+o);let k=(out.length*3+2)%5;out.push({id:"fresh-CD-"+id+"-1",chapter:"Coding-Decoding",concept:"CD-"+id,type:"CD-"+id,difficulty:"Medium",prompt,answer:String(answer),options:o.slice(k).concat(o.slice(0,k)),solution,expected:30,source:"fresh-concept",reviewStatus:"pending-human-review"})};
const num=(id,q,a,s)=>add(id,q,a,[a+1,a-1,a+2,a-2,a+3],s);
const code=(id,f,s)=>{const a=f("BRICK"),b=f("PLANT"),c=f("MOUSE");add(id,`Rule: ${s}\nBRICK → ${a}, PLANT → ${b}. Encode MOUSE.`,c,range(4,i=>shift(c,i+1)),`Apply the stated rule: ${s}; MOUSE becomes ${c}.`)};
const swap=s=>[...s].map((c,i,a)=>i%2?a[i-1]:a[i+1]||c).join(""),rotate=s=>s.slice(1)+s[0];
code("A-1",s=>shift(s,4),"shift every letter +4 cyclically");
code("A-2",s=>shift(s,-3),"shift every letter −3 cyclically");
code("A-3",s=>shift(s,i=>i+1),"shift positions +1,+2,+3,+4,+5");
code("A-4",s=>shift(s,i=>5-i),"shift positions +5,+4,+3,+2,+1");
code("A-5",s=>shift(s,i=>i%2?-2:2),"alternate +2 and −2");
code("A-6",s=>[...s].map(c=>L(27-P(c))).join(""),"replace each letter by its opposite (ranks sum to 27)");
code("A-7",rev,"reverse letter order");
code("A-8",rotate,"move the first letter to the end");
code("A-9",swap,"swap adjacent pairs, leaving a final unpaired letter");
code("A-10",s=>shift(rev(s),2),"reverse then shift +2");
code("A-11",s=>shift(s,(_,c)=>"AEIOU".includes(c)?1:-1),"vowels +1 and consonants −1, cyclic");
code("A-12",s=>[...s].map((c,i)=>L(27-P(c)+(i%2?0:1))).join(""),"reflect every letter, then advance odd positions by one");
const direct=`B-1|Mapping P→7, L→2, A→9, N→4, T→6. Encode PLANT.|72946|72964;72496;97246;24679|Read the code for each original letter in order.
B-2|Mapping D→K, O→R, G→M, S→T. Decode RMK.|OGD|DOG;GOD;ODS;SGD|Invert each substitution: R→O,M→G,K→D.
B-3|MAP→KRT, PEN→TUV using direct one-to-one mapping. Encode PAN.|TRV|KRV;TUV;TRU;KTV|P=T,A=R,N=V.
B-4|A direct one-to-one substitution encodes LEVEL. Which candidate preserves the repeated-letter positions?|QRSRQ|QRSTQ;QRRRQ;QRSSR;QRSST|Positions 1 and 5 match; 2 and 4 match; middle differs.
B-5|Direct mapping CAT→317. What is the code for D?|Cannot be determined|1;3;7;0|D is not in the supplied mapping.
D-1|Rows 1–3: ABC / DEF / GHI. Use row then column. Encode H.|32|23;31;22;33|H occupies row 3 column 2.
D-2|Rows 1–3: JKL / MNO / PQR. Code uses row then column. Decode 23.|O|N;Q;L;R|Row 2 column 3 is O.
D-3|Rows 1–3: ABC / DEF / GHI. Use column then row. Encode F.|32|23;22;31;13|F is row 2 column 3, so code is 32.
D-4|Rows 1–3: QAZ / WSE / XDC. Using row-column codes, encode D.|32|23;22;31;33|D is at row 3 column 2; alphabet order is irrelevant.
D-5|Rows 1–3: ABA / CDE / FAG. Use row-column codes. Which lists all positions of A?|11, 13, 32|11, 12, 32;13, 31, 32;11, 13;12, 23, 32|A appears at (1,1), (1,3), (3,2).
E-1|In a code, a chair is called desk, a desk is called lamp, a lamp is called book. What is the coded name of the object used for sitting?|Desk|Chair;Lamp;Book;Table|Identify real chair, then apply its assigned name once.
E-2|Red is called green, green is called yellow, yellow is called blue. What is the coded name of a ripe yellow banana's colour?|Blue|Red;Green;Yellow;Orange|Real colour yellow has coded name blue.
E-3|In a code, a pen is called spoon, a spoon is called key, a key is called cup. What actual object is called key?|Spoon|Pen;Key;Cup;Paper|Invert the given name mapping.
E-4|A→B, B→C, C→D, D→E, E→A. Apply the substitution twice to B.|D|A;B;C;E|First B→C, then C→D.
F-1|Unordered codes: hot tea = ko mi; cold tea = ra mi; hot soup = ko tu. Code for tea?|mi|ko;ra;tu;Cannot determine|Tea is the only common word in first two statements and mi is the only shared token.
F-2|Unordered codes: bright moon = pe su; bright sun = pe ra; dark moon = ti su. Decode ra.|sun|bright;moon;dark;Cannot determine|pe=bright, su=moon, leaving ra=sun.
F-3|Unordered codes: red apple = ka mi; green apple = tu mi; red pear = ka lo. Codes of green pear?|tu lo|ka mi;mi lo;tu mi;ka tu|Green maps to tu and pear maps to lo.
F-4|Unordered codes: book pen = ba ki; pen ink = ki mo; ink desk = mo ru. Code for book?|ba|ki;mo;ru;Cannot determine|pen=ki, so book=ba.
F-5|Unordered codes: blue sky = za ti; blue sea = za mo. Code for cloud?|Cannot be determined|za;ti;mo;za ti|Cloud does not occur.
G-1|Unordered codes: fresh fruit = 8 3; fresh juice = 8 6. Code for fresh?|8|3;6;83;Cannot determine|Only shared token 8.
G-2|Unordered codes: read book = 5 9; read note = 5 2. Decode 9.|book|read;note;book note;Cannot determine|5=read, so 9=book.
G-3|Unordered codes: fast train = 7 2; fast bus = 7 4; red bus = 1 4. Codes for red train?|1 2|1 4;7 2;7 4;2 4|Red=1, train=2.
G-4|Code vowels with @, consonants with #, digits with %. Encode R7A.|#%@|@%#;#@%;%%@;##@|R consonant, 7 digit, A vowel.
G-5|Code a word as X if both endpoints are vowels, Y if both consonants, Z otherwise. Encode ECHO.|X|Y;Z;XY;Cannot determine|E and O are vowels.
H-7|A word was encoded by shifting all letters +4 cyclically. Decode QSYWI.|MOUSE|NOUSE;MOTSE;QSYWI;LNTQD|Apply inverse shift −4 to every letter.`;
for(const row of direct.split("\n")){const [id,q,a,opts,s]=row.split("|");add(id,q,a,opts.split(";"),s)}
add("C-1","Encode letters by ordinary rank, separated with hyphens. Encode ZAP.","26-1-16",["1-26-11","26-2-16","25-1-15","16-1-26"],"Z=26,A=1,P=16.");
add("C-2","Encode each letter by reverse rank. Encode DQ.","23-10",["4-17","22-9","10-23","24-11"],"Reverse ranks 27−4 and 27−17.");
const word="CLOUD",vals=[...word].map(P);
num("C-3","Code CLOUD by sum of ordinary ranks.",sum(vals),"Add "+vals.join("+")+".");
num("C-4","Code BAG by product of ranks.",2*1*7,"B=2,A=1,G=7.");
num("C-5","Code HORIZON by number of letters.",7,"Count all seven characters.");
add("C-6","Encode PLANET as vowel count followed by consonant count.","2-4",["4-2","3-3","1-5","5-1"],"A,E are vowels; P,L,N,T are consonants.");
num("C-7","Code MAP as first rank × last rank.",13*16,"M=13 and P=16.");
num("C-8","Code ACE as square of the sum of its ranks.",81,"(1+3+5)²=81.");
add("C-9","Vowels are *, consonants are +. Encode ICE.","*+*",["+**","**+","+*+","+++"],"I and E are vowels; C is consonant.");
code("H-1",sort,"sort letters alphabetically");
code("H-2",s=>rev(sort(s)),"sort letters in descending alphabet order");
code("H-3",s=>[...s].filter((_,i)=>i%2===0).join("")+[...s].filter((_,i)=>i%2===1).join(""),"write odd-indexed letters first (1-based), then even-indexed");
code("H-4",s=>[...s].filter(c=>"AEIOU".includes(c)).join("")+[...s].filter(c=>!"AEIOU".includes(c)).join(""),"write vowels first, then consonants, preserving order within each group");
code("H-5",s=>shift(rotate(s),3),"rotate left then shift +3");
num("H-6","Reflect each letter of DOG to its opposite and add the new ranks.",(27-4)+(27-15)+(27-7),"Reflected ranks: 23,12,20; sum 55.");
code("H-8",s=>shift(s,(i,c)=>i%2?-"AEIOU".includes(c)-1:2),"odd positions +2; even positions −2 if vowel, otherwise −1");
return out;
}
