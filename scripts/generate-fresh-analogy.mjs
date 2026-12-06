export function generateAnalogy(){
const out=[],alpha="ABCDEFGHIJKLMNOPQRSTUVWXYZ",L=n=>alpha[((n-1)%26+26)%26],P=x=>alpha.indexOf(x)+1,range=(n,f)=>Array.from({length:n},(_,i)=>f(i)),shift=(s,k)=>[...s].map((c,i)=>L(P(c)+(typeof k==="function"?k(i):k))).join(""),rev=s=>[...s].reverse().join(""),rot=s=>s.slice(1)+s[0],sum=a=>a.reduce((x,y)=>x+y,0),prod=a=>a.reduce((x,y)=>x*y,1);
const add=(id,prompt,answer,wrong,solution)=>{let opts=[...new Set([answer,...wrong].map(String))];if(opts.length<5)throw Error(id+" "+opts);opts=opts.slice(0,5);let k=(out.length*3+1)%5;out.push({id:"fresh-"+id+"-1",chapter:"Analogy",concept:id,type:id,difficulty:"Medium",prompt,answer:String(answer),options:opts.slice(k).concat(opts.slice(0,k)),solution,expected:30,source:"fresh-concept",reviewStatus:"pending-human-review"})};
const n=(id,q,a,s,wrong=[])=>add(id,q,a,[...wrong,a+1,a-1,a+2,a-2,a+3,a-3],s);
const word=`A-1|Lens : camera :: key : ?|Lock|Door;Desk;Window;Paper|An essential operating component is associated with the device.
A-2|Compass : direction :: thermometer : ?|Temperature|Distance;Speed;Mass;Pressure|Instrument to measured quantity.
A-3|Chapter : book :: stanza : ?|Poem|Poet;Letter;Alphabet;Library|Part to whole, not the reverse.
A-4|Seed : plant :: egg : ? (developmental origin)|Bird|Nest;Feather;Wing;Food|An earlier biological stage develops into the organism.
A-5|Surgeon : scalpel :: carpenter : ? (specific cutting tool)|Saw|Toolbox;Workshop;Wood;Chair|Match the specific instrument used to cut, not the workplace or material.
A-6|4 : 17 and 6 : 37 :: 9 : ?|82|81;90;18;64|Both pairs fit n²+1; 9²+1=82.
B-1|Reluctant : unwilling :: meticulous : ?|Careful|Careless;Hasty;Angry;Silent|Synonyms, or near synonyms.
B-2|Scarce : abundant :: opaque : ?|Transparent|Dense;Dark;Thick;Obscure|Opposite meanings.
B-3|Warm : scorching :: cool : ?|Freezing|Mild;Warm;Humid;Dry|Increase in degree of the same temperature quality.
B-4|Person who navigates a ship : navigator :: person who maps land : ?|Cartographer|Astronomer;Geologist;Sculptor;Chemist|Person and their specific occupation.
B-5|Librarian : library :: pharmacist : ?|Pharmacy|Factory;Airport;Court;Garage|Professional and typical workplace.
B-6|Tailor : needle :: surveyor : ?|Theodolite|Stethoscope;Spanner;Brush;Oven|Occupation and characteristic measuring instrument.
B-7|Sieve : separate :: microscope : ?|Magnify|Weigh;Heat;Freeze;Fasten|Instrument and main function.
B-8|Ammeter : electric current :: barometer : ?|Atmospheric pressure|Mass;Volume;Temperature;Distance|Instrument and measured quantity.
B-9|Umbrella : shelter from rain :: helmet : ?|Head protection|Timekeeping;Navigation;Illumination;Cooling food|Object and intended protective purpose.
B-10|Earthen pot : clay :: paper : ?|Wood pulp|Iron;Silicon;Wool;Glass|Manufactured object and common source material.
B-11|Silkworm : silk :: honeybee : ?|Honey|Wax paper;Cotton;Wool;Milk|Organism and characteristic product.
B-12|Petal : flower :: spoke : ?|Wheel|Road;Engine;Pedal;Seat|Part and containing whole.
B-13|Musician : orchestra :: juror : ?|Jury|Judge;Courtroom;Case;Verdict|Individual and the group to which they belong.
B-14|Violin : string instrument :: trumpet : ?|Brass instrument|Percussion instrument;String instrument;Keyboard;Electronic screen|Object and its specific instrument category.
B-15|Ram : ewe :: stallion : ?|Mare|Foal;Calf;Bull;Doe|Male and female of the same animal species.
B-16|Goat : kid :: deer : ?|Fawn|Cub;Puppy;Chick;Colt|Animal and young.
B-17|Bee : hive :: rabbit : ?|Burrow|Web;Pond;Stable;Kennel|Animal and typical dwelling.
B-18|Frog : croak :: donkey : ?|Bray|Roar;Hiss;Bleat;Neigh|Animal and characteristic sound.
B-19|Snake : slither :: kangaroo : ?|Hop|Swim;Fly;Glide;Crawl|Characteristic movement.
B-20|Friction : heat :: heavy rain : ? (common immediate consequence)|Waterlogging|Drought;Frost;Sunrise;Eclipse|A cause can produce the paired effect.
B-21|Compress : reduced volume :: evaporate : ?|Vapour formation|Freezing;Solidification;Condensation;Melting|Action and typical physical result.
B-22|Blunt blade : sharpening :: loose screw : ?|Tightening|Painting;Cooling;Weighing;Polishing|Problem and targeted remedy.
B-23|Seedling : mature plant :: larva : ? (complete metamorphosis, next stage)|Pupa|Egg;Adult before larva;Nest;Leaf|Developmental progression from larva to pupa; seedling to plant is later-stage progression.
B-24|Japan : Tokyo :: Portugal : ?|Lisbon|Madrid;Rome;Vienna;Athens|Country and capital city.
B-25|Japan : yen :: Switzerland : ?|Swiss franc|Euro;Dollar;Rupee;Peso|Country and national currency.
B-26|Entomology : insects :: ornithology : ?|Birds|Fungi;Rocks;Stars;Fish|Field and its object of study.
B-27|Force : newton :: power : ?|Watt|Pascal;Joule;Volt;Metre|Physical quantity and SI unit.
B-28|Rubber band : elasticity :: copper wire : ?|Electrical conductivity|Transparency;Magnetism as a permanent magnet;Brittleness;Solubility in water|Characteristic property useful in typical application.
F-1|Book : reading :: musical score : ?|Performing music|Cooking;Sewing;Weighing;Digging|Object and typical use.
F-2|Wheel : axle :: door : ? (axis of rotation support)|Hinge|Handle;Paint;Lock;Glass|Supporting rotational component.
F-3|Choose the pair with the same relation as kiln : pottery production.|Loom : weaving|Pottery : kiln;Loom : wool;Weaver : loom;Kiln : fuel|Equipment and its production process.
F-4|Murmur : speak softly :: sprint : ?|Run rapidly|Walk slowly;Sit quietly;Swim slowly;Stand still|Specific manner of a broader action.
F-5|Complete both analogies: architect : building :: composer : ?; editor : manuscript :: mechanic : ?|Composition, machine|Machine, composition;Song, library;Book, building;Instrument, poem|Creator to creation, specialist to object worked on.
F-6|Select the item completing the pattern: seconds : minutes : hours :: centimetres : metres : ?|Kilometres|Grams;Litres;Seconds;Watts|Successively larger units of the same quantity.
F-7|Which relationship matches microscope : magnification?|Refrigerator : cooling|Cooling : refrigerator;Fridge : kitchen;Food : cooling;Scientist : microscope|Device and its function.
F-8|? : calf :: sheep : lamb (adult animal to offspring)|Cow|Horse;Goat;Deer;Dog|A calf is the young of a cow in this context.
F-9|Complete in order: ? : cub :: horse : ? (adult to young)|Lion, foal|Foal, lion;Dog, calf;Ewe, kid;Lion, lamb|Lion young is cub, horse young is foal.
F-10|Only the numerical pair 3 : 9 is given, with no intended relation or options. Which statement is valid?|Several rules could relate 3 and 9|Squaring is necessarily intended;Only multiplication by 3 is possible;There is no possible relation;Addition is impossible|Squaring, ×3, +6 and other rules fit; extra evidence is required.`;
for(const row of word.split("\n")){const [id,q,a,opts,s]=row.split("|");add("AN-"+id,q,a,opts.split(";"),s)}
const funcs=[
[x=>x+8,"add 8"],[x=>x-4,"subtract 4"],[x=>x*7,"multiply by 7"],[x=>x/3,"divide by 3"],[x=>x*3/2,"scale in ratio 3:2"],[x=>x*x,"square"],[x=>x**3,"cube"],[x=>Math.sqrt(x),"square root"],[x=>x**4,"fourth power"],[x=>x*x-3,"square minus 3"],[x=>x**3+4,"cube plus 4"],[x=>[2,3,5,7,11,13,17,19,23,29][x-1],"nth prime"],[x=>prod(range(x,i=>i+1)),"factorial"],[x=>x*5,"fifth multiple"],[x=>sum([...String(x)].map(Number)),"digit sum"],[x=>prod([...String(x)].map(Number)),"digit product"],[x=>Math.abs(+String(x)[0]-+String(x)[1]),"absolute digit difference"],[x=>+rev(String(x)),"reverse digits"],[x=>+([...String(x)].sort().reverse().join("")),"descending digits"],[x=>3*x+5,"multiply by 3 then add 5"],[x=>x*.25,"one quarter"]];
for(let i=0;i<funcs.length;i++){let [f,label]=funcs[i],xs=i===3?[21,33,48]:i===4?[8,14,18]:i===7?[49,81,121]:i>=14&&i<=18?[27,94,63]:i===20?[20,36,52]:[4,6,8];let [a,b,c]=xs;n("AN-C-"+(i+1),`${a} : ${f(a)} and ${b} : ${f(b)} :: ${c} : ?`,f(c),`Common mapping: ${label}. ${c} → ${f(c)}.`)}
n("AN-C-22","(7,4,33) and (9,3,32) :: (8,6,?)",53,"Third = first × second + 5.");
const code=(id,f,rule,inputs=["CAMP","FROG","MINT"])=>{const [a,b,c]=inputs,ans=f(c);let opts=range(4,i=>shift(ans,i+1));add(id,`${a} : ${f(a)} and ${b} : ${f(b)} :: ${c} : ?`,ans,opts,rule)};
add("AN-D-1","C : 3 :: R : ?",18,[17,19,9,8],"Ordinary alphabet position.");
code("AN-D-2",s=>shift(s,4),"Shift every letter +4.");
code("AN-D-3",s=>shift(s,-3),"Shift every letter −3.");
code("AN-D-4",s=>shift(s,i=>i+1),"Apply +1,+2,+3,+4.");
code("AN-D-5",s=>shift(s,i=>4-i),"Apply +4,+3,+2,+1.");
code("AN-D-6",s=>shift(s,i=>i%2?-3:3),"Alternate +3 and −3.");
code("AN-D-7",s=>[...s].map(c=>L(27-P(c))).join(""),"Reflect each rank across 27.");
add("AN-D-8","E : 22 :: N : ?",13,[12,14,15,26],"Reverse position =27−forward rank.");
code("AN-D-9",s=>shift(s,2),"Both letters advance by two.",["DK","FM","HT"]);
code("AN-D-10",s=>shift(s,i=>i+1),"Three positions advance +1,+2,+3.",["BDF","GIK","MPR"]);
code("AN-D-11",s=>shift(s,i=>2*i+1),"Apply +1,+3,+5,+7,+9.",["ABCDE","FGHIJ","KLMNO"]);
code("AN-D-12",s=>rot(rev(s)),"Reverse and rotate left once.");
code("AN-D-13",s=>shift([...s].sort().join(""),2),"Sort letters, then shift +2.");
code("AN-D-14",s=>shift(s,5),"Shift +5 with cyclic wrap.",["WXYZ","UVWX","ZABC"]);
n("AN-E-1","H : 8 :: W : ?",23,"Forward alphabet rank.");
add("AN-E-2","11 : K :: 19 : ?","S",["R","T","U","Q"],"Convert rank to letter.");
add("AN-E-3","D4 : E5 :: M13 : ?","N14",["N13","M14","L12","O15"],"Advance both components by one.");
n("AN-E-4","CF : 9 :: HM : ?",21,"Add positions H=8,M=13.");
add("AN-E-5","D4@ : F6# :: G7@ : ?","I9#",["I7#","H9#","I9@","G9#"],"Advance letter and number by two; replace @ with #.");
n("AN-E-6","GARDEN : 6 :: MOUNTAIN : ?",8,"Count the letters.");
add("AN-E-7","LEMON : 2V3C :: PEARL : ?","2V3C",["3V2C","1V4C","4V1C","5V0C"],"Two vowels E,A; three consonants P,R,L.");
n("AN-E-8","CAB : 6 and FAD : 11 :: MOP : ?",44,"Add M=13,O=15,P=16.");
code("AN-E-9",s=>shift(rev(s),i=>i%2?2:1),"Reverse then apply alternating +1,+2.");
code("AN-E-10",s=>shift([...s].sort().join(""),i=>i%2?-1:1),"Sort then alternate +1,−1.");
return out;
}
