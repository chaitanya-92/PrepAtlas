// External links only: source-reported papers, not locally verified verbatim reproductions.
type Source={label:string;url:string};
const ck=(label:string,path:string):Source=>({label,url:'https://cetking.com/'+path+'/'});
export const paperSources:Source[]=[
 ck('CETKing · 2026 (7 slots)','cet2026'),ck('CETKing · 2025 (6 slots)','cet2025'),
 ck('CETKing · 2023–2026 archive','mba-cet-actual-papers'),
 {label:'MBAUniverse · 2024–2026 papers',url:'https://www.mbauniverse.com/mah-mba-cet/previous-question-papers'},
 {label:'Cracku · 2025 Slot 1',url:'https://cracku.in/mah-mba-cet-2025-previous-paper-slot-1-question-paper-solved'},
 {label:'Apti4All · 2025 Slot 1 QA/VARC',url:'https://www.apti4all.com/cat-mba/previous-year-papers/mah-cet/mah-cet-2025-slot-1'}
];
export const chapterPYQLinks:Record<string,Source[]>={
 'Series':[ck('Number series','reasoning-number-series'),ck('Alphabet series','alphabet-series'),ck('Alphanumeric series','alphanumeric-series')],
 'Ranking and Ordering':[ck('Order and ranking','order-and-ranking')],
 'Alphabet Test':[ck('Alphabet series / alphabet practice','alphabet-series'),ck('Order and ranking','order-and-ranking')],
 'Number Test':[ck('Order and ranking / digit ordering','order-and-ranking')],
 'Blood Relations':[ck('Blood relations','blood-relations')],
 'Direction Sense':[ck('Direction sense','direction-sense')],
 'Coding-Decoding':[ck('Coding decoding','coding-decoding')],
 'Analogy':[ck('Analogy','analogy')],
 'Classification':[ck('Odd one out','odd-one-out')],
 'Machine Input-Output':[ck('Input output','input-output')],
 'Puzzles':[ck('Puzzles and arrangements','puzzles')],
 'Seating Arrangements':[ck('Puzzles and arrangements','puzzles')],
 'Reading Comprehension':[ck('Reading comprehension','reading-comprehension')],
 'Grammar':[ck('Grammar','grammar')],
 'Para Jumbles':[ck('Para jumbles','parajumbles')],
 'Figure Series':[ck('Figure series','figure-series')]
};
