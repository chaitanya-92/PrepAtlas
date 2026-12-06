export function generateClassification(){
const out=[],A="ABCDEFGHIJKLMNOPQRSTUVWXYZ",L=n=>A[((n-1)%26+26)%26],P=x=>A.indexOf(x)+1,range=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sum=a=>a.reduce((x,y)=>x+y,0),prod=a=>a.reduce((x,y)=>x*y,1),rev=s=>[...String(s)].reverse().join(""),digits=x=>[...String(x)].map(Number);
const odd=(id,good,bad,sol,prompt="Choose the odd item. Four options follow one common relationship.")=>{let options=[...good,bad].map(String);if(options.length!==5||new Set(options).size!==5)throw Error(id+" "+options);let k=(out.length*3+1)%5;out.push({id:"fresh-CL-"+id+"-1",chapter:"Classification",concept:"CL-"+id,type:"CL-"+id,difficulty:"Medium",prompt,answer:String(bad),options:options.slice(k).concat(options.slice(0,k)),solution:sol,expected:25,source:"fresh-concept",reviewStatus:"pending-human-review"})};
const semantic=`A-1|Granite;Basalt;Marble;Slate|Copper|Four are rocks; copper is a chemical element.
A-2|Scissors;Saw;Knife;Guillotine|Compass|Four are primarily cutting instruments; compass is for direction or drawing circles.
A-3|Sparrow;Eagle;Pigeon;Owl|Bat|The specific group is birds; bat is a mammal.
A-4|Author : book;Composer : symphony;Painter : painting;Potter : pot|Statue : sculptor|Four go creator to creation; the odd pair reverses direction.
A-5|16;36;64;100|48|Four are perfect squares; 48 is not. Evenness alone includes all five.
B-1|Cinnamon;Cardamom;Clove;Cumin|Spinach|Four are culinary spices, spinach a leafy vegetable.
B-2|Cautious;Wary;Circumspect;Careful|Reckless|Four describe caution; reckless is the opposite.
B-3|Silent;Quiet;Hushed;Soundless|Noisy|Four indicate absence or low level of noise; noisy contrasts.
B-4|Cartographer;Pharmacist;Optician;Architect|Prescription|Four name occupations; prescription is a document/order.
B-5|Salmon;Trout;Tuna;Cod|Dolphin|Four are fish; dolphin is a mammal.
B-6|Rose;Jasmine;Marigold;Lotus|Pine|Four are flowering angiosperms; pine is a gymnosperm.
B-7|Copper;Zinc;Iron;Aluminium|Glass|Four are metallic elements; glass is not.
B-8|Spanner;Pliers;Screwdriver;Wrench|Notebook|Four are tools for mechanical work.
B-9|Newton;Pascal;Joule;Watt|Temperature|Four are units; temperature is a quantity.
B-10|Lisbon;Rome;Vienna;Oslo|Portugal|Four are capital cities; Portugal is a country.
B-11|Gently;Rapidly;Quietly;Carefully|Gentle|Four are adverbs in ordinary use; gentle is an adjective.
B-12|April;June;September;November|October|Four months have 30 days; October has 31.
C-1|Rapid : swift;Ancient : old;Clever : smart;Silent : quiet|Sparse : crowded|Four synonym pairs; sparse/crowded contrast.
C-2|Expand : contract;Permit : forbid;Rise : fall;Arrival : departure|Brave : courageous|Four antonym pairs; brave/courageous are synonyms.
C-3|Surgeon : scalpel;Tailor : needle;Carpenter : saw;Painter : brush|Thermometer : doctor|Four occupation-to-tool; odd reverses the direction.
C-4|Thermometer : measure temperature;Scale : weigh;Sieve : separate;Microscope : magnify|Compass : cook|Four correct instrument functions; compass does not cook.
C-5|Spoke : wheel;Petal : flower;Page : book;Stanza : poem|House : roof|Four part-to-whole; house-to-roof reverses order.
C-6|Cow : milk;Bee : honey;Hen : egg;Silkworm : silk|Bread : baker|Four producer to product; bread to baker is reversed.
C-7|Goat : kid;Deer : fawn;Horse : foal;Sheep : lamb|Lion : calf|A lion's young is a cub, not a calf.
C-8|Rabbit : burrow;Bee : hive;Spider : web;Horse : stable|Fish : kennel|A kennel is a dog's shelter, not fish habitat.
C-9|Norway : Oslo;Portugal : Lisbon;Austria : Vienna;Japan : Tokyo|Italy : Madrid|Italy's capital is Rome.
C-10|Force : newton;Pressure : pascal;Energy : joule;Power : watt|Speed : kilogram|Kilogram measures mass, not speed.`;
for(const line of semantic.split("\n")){const [id,g,b,s]=line.split("|");odd(id,g.split(";"),b,s)}
const properties=[
[[24,38,56,72],61,"Four are even."],[[31,43,47,59],57,"57=3×19; the other four are prime."],[[21,39,55,77],79,"79 is prime; four are composite."],[[49,81,121,169],143,"Four are squares; 143 is not."],[[27,64,125,216],180,"Four are integer cubes."],[[42,63,84,105],83,"Four are multiples of 21."],[[117,234,315,432],431,"Four digit sums equal 9; 431 sums to 8."],[[126,134,223,216],224,"Four digit products equal 12; 224 gives 16."],[[131,242,353,464],465,"Four are palindromes."],[[15,21,28,36],40,"Four are triangular numbers; 40 is not."],[[24,120,720,5040],1440,"Four are factorials (4! to 7!)."],[[36,72,108,144],54,"Four are multiples of both 4 and 9; 54 fails divisibility by 4."]];
properties.forEach(([g,b,s],i)=>odd("D-"+(i+1),g,b,s,"Choose the odd numeral under the common numerical property."));
const pair=(x,y)=>`${x} : ${y}`;
const fs=[[x=>x+9,"second = first +9"],[x=>x-5,"second = first −5"],[x=>x*4,"second = first ×4"],[x=>x/2,"second = first ÷2"],[x=>x*x,"second = first squared"],[x=>x**3,"second = first cubed"],[x=>+rev(x),"reverse digits"],[x=>2*x+3,"double then add 3"]];
fs.forEach(([f,s],i)=>{let xs=i===6?[23,47,58,69,82]:i===3?[14,22,32,42,54]:[8,10,12,14,16];odd("E-"+(i+1),xs.slice(0,4).map(x=>pair(x,f(x))),pair(xs[4],f(xs[4])+1),`Four obey ${s}; the odd pair fails.`,"Which numerical pair violates the common mapping?")});
for(const [id,f,s] of [["E-9",(x,y)=>x+y,"third = sum"],["E-10",(x,y)=>x*y+3,"third = product plus 3"]]){let a=range(5,i=>[i+4,i+7]);odd(id,a.slice(0,4).map(([x,y])=>`(${x},${y},${f(x,y)})`),`(${a[4][0]},${a[4][1]},${f(...a[4])+2})`,`Four obey ${s}.`,"Choose the inconsistent triplet.")}
const gr=(start,gaps)=>{let a=[start];for(const d of gaps)a.push(a.at(-1)+d);return a.map(L).join("")};
const gspec=[[[1,1],"consecutive letters"],[[3,3],"constant forward gap 3"],[[-2,-2],"constant backward gap 2"],[[1,3],"increasing gaps +1,+3"],[[4,2],"decreasing gaps +4,+2"]];
gspec.forEach(([g,s],i)=>odd("F-"+(i+1),range(4,j=>gr(i===2?18+j:3+j,g)),gr(i===2?23:11,[g[0],g[1]+1]),`Four follow ${s}.`,"Choose the letter group breaking the common gap rule."));
odd("F-6",range(4,j=>L(4+j)+L(23-j)),L(9)+L(19),"Four pairs have ranks summing to 27.","Choose the inconsistent opposite-letter pair.");
odd("F-7",["TQK","XRF","NHC","ZSM"],"HPW","Four letters are in descending order; HPW ascends.");
odd("F-8",["BAT","FEN","MOP","RUG"],"EAT","Four have consonant-vowel-consonant structure; EAT has vowel-vowel-consonant.");
odd("F-9",["KTTK","MQQM","RDDR","ABBA"],"ABBC","Four are palindromes, the odd group is not.");
odd("F-10",["XYZ","YZA","ZAB","ABC"],"ZAC","Four have successive cyclic letters; ZAC skips B.");
odd("G-1",range(4,i=>L(7+i)+String(7+i)),"P17","Four numbers equal alphabet rank; P is 16.");
odd("G-2",range(4,i=>L(7+i)+String(20-i)),"Q12","Reverse rank of Q is 10, not 12.");
odd("G-3",range(4,i=>L(3+i)+String((3+i)**2)),"H63","H² rank is 64.");
odd("G-4",["GARDEN6","PLANT5","BRIDGE6","RIVER5"],"FOREST5","The number is word length; FOREST has six letters.");
odd("G-5",["B2#","D4#","F6#","H8#"],"J10@","All letter positions are even and the tag is #; J10@ violates the symbol rule.","Choose the item that breaks the stated rule: even alphabet rank, matching number and # symbol.");
odd("G-6",["C9@","D16@","E25@","F36@"],"G49#","The numeric tag is the squared alphabet position and symbol must be @.","Four options must satisfy BOTH rules: squared alphabet rank and @. Choose the exception.");
return out;
}
