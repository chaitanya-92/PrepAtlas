import type {Question} from './index';

// Editorial practice bands for skills imported with a blanket Medium label.
// Keep the underlying mock, lesson and progress records untouched.
const foundation=new Set([
 'Hand angles','Arithmetic progression','Geometric progression','Perfect cubes','Factorials',
 'Forward alphabet positions','Reverse alphabet positions','EJOTY and position shortcuts',
 'Constant forward gaps','Constant backward gaps','Position from the left','Position from the right',
 'Immediate preceding elements','Immediate succeeding elements','Counting letters, numbers and symbols',
 'Single-letter repetition','Two-letter alternating patterns','Three-letter repeating blocks',
 'Four-letter repeating blocks','Intervening letters','Digit rearrangement','Number matrix',
 'Number analogy','Letter coding','Machine sorting','Categorical inference','Two-set counting',
 'Numerical sufficiency','Pigeonhole','Weighted route',
 'Repeated round-robin fixtures','Knockout brackets and byes','Exact relation and equality'
]);
const multiStep=new Set([
 'Constant third differences','Third differences','Alternating operation sequences',
 'Interleaved quadratic sequences','Wrong term in quadratic sequences','Geometric differences',
 'Three independent series','Multiplication with subtraction','Division with adjustment',
 'Non-consecutive powers and primes','Adjusted squares and cubes','Alternating operations',
 'Decreasing multipliers','Alternating forward and backward movement','Three interwoven sequences',
 'Odd-even independent sequences','Second-order letter gaps','Four-letter and larger groups',
 'Independent progression within groups','Internal letter-gap patterns','Changing order within groups',
 'Missing alphabet series','Wrong alphabet series','Multiple missing letter groups',
 'Square and cube alphabet positions','Prime-number alphabet positions','Increasing and decreasing group lengths',
 'Square and cube based alphanumeric series','Alternating alphanumeric groups','Wrong alphanumeric groups',
 'Missing alphanumeric groups','Multiple simultaneous transformations','Combined preceding and succeeding conditions',
 'Dependent letter and number progression','Digit manipulation in three-digit arrangements',
 'Advanced IBPS-style mixed sequence sets','Prime-number conditions','Interchanging elements',
 'Rearranging elements in ascending or descending order','Pair formation within the sequence',
 'Irregular-looking nested blocks','Alternating run lengths','Boundary-spanning blanks',
 'Interleaved continuous patterns','Cyclic block rotation','Multiple missing letters',
 'Alternating forward and reversed blocks','Fixed separator with growing runs','Overlapping sliding blocks',
 'Changing numerical runs','Letter-number-symbol blocks','Option elimination by blank position',
 'Palindromic blocks','Alternating two different blocks','Ambiguous or insufficient patterns',
 'Unchanged positions after sorting','Alphabetical rearrangement of words','Letter substitution and position changes',
 'Counting numbers after transformation','Combined number manipulation','Alternating digit sums',
 'Grouped operation grid','Squared-entry grid','Reversal and shift analogies','Digit-operation analogies',
 'Cubic number analogies','Quadratic number analogies','Quadratic pair classification',
 'Cubic pair classification','Cyclic letter classification','Alternating position shifts','Variable matrix coding',
 'Progressive position shifts','Conditional vowel and consonant codes','Reverse decoding',
 'Multi-generation family chains','Coded family relationships','Extended family deduction',
 'Compound route and relative direction','Multiple rotations and final facing','Shadow and subsequent turns',
 'Either-or complementary conclusions','Five-statement conclusion evaluation','Multi-statement necessary conclusions',
 'Reverse syllogisms','Coded inequality conclusions','Multiple-chain inequality inference','Conditional inequalities',
 'Three-set inclusion–exclusion','Four-set inclusive counts','Conditional exclusive regions',
 'Three-statement minimal sufficiency','Contradictory information','Product and relational sufficiency',
 'Redundant statements','Gregorian leap-year counts','Nested symbolic operations','Coded operator precedence',
 'Quota and mutual-exclusion team counts','Conditional room allocation','Capacity-constrained allocations',
 'Conditional team selection','Points and tie-break ranking','Missing match outcome reconstruction',
 'Shortest paths with forbidden vertices','Weighted shortest paths',
 'Five-person truth assignment','Forced type with multiple solutions','Truth-teller population count'
]);
export function reasoningLevel(q:Question):Question{
 if(q.difficulty!=='Medium'||q.paper||q.pyq||q.setId)return q;
 if(q.type==='Geometric progression'&&/find term/i.test(q.prompt))return q;
 if(q.type==='Compound truth values'&&q.prompt.includes('NOT(P AND Q)'))return {...q,difficulty:'Easy'};
 if(q.type==='Layered alphanumeric series')return {...q,difficulty:'Hard'};
 if(foundation.has(q.type))return {...q,difficulty:'Easy'};
 if(multiStep.has(q.type))return {...q,difficulty:'Hard'};
 return q;
}
