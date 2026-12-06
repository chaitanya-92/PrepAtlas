// Numeric counts are parsed only from explicit notation, never guessed from prose.
export function vennModel(prompt){
 const fields={};for(const m of prompt.matchAll(/\b(ABC|AB|AC|BC|A|B|C|N|both|union|total)\s*=\s*(\d+)\b/gi))fields[m[1].toUpperCase()]=+m[2];
 // Explicit survey wording used by the existing training banks.
 for(const m of prompt.matchAll(/\b(\d+)\s+(?:take|study)\s+([ABC])\b(?:\s+and\s+([ABC])\b)?/gi)){const k=(m[2]+(m[3]||'')).toUpperCase().split('').sort().join('');fields[k]=+m[1];}
 const both=prompt.match(/\b(\d+)\s+(?:study|take)\s+both\b/i);if(both)fields.AB=+both[1];
 const abc=prompt.match(/\b(\d+)\s+(?:study|take)\s+all three\b/i);if(abc)fields.ABC=+abc[1];
 if(fields.N===undefined&&fields.TOTAL!==undefined)fields.N=fields.TOTAL;
 if(fields.N===undefined){const n=prompt.match(/\b(?:Among|Of)\s+(\d+)\s+(?:students|people)|\b(\d+)\s+surveyed\b/i);if(n)fields.N=+(n[1]||n[2]);}
 if(fields.UNION===undefined){const u=prompt.match(/\bunion\s+(\d+)\b/i);if(u)fields.UNION=+u[1];}
 if(fields.BOTH!==undefined)fields.AB=fields.BOTH;
 const triple=['C','AC','BC','ABC'].some(k=>fields[k]!==undefined);
 if(!Object.keys(fields).length)return null;
 const diff=(...values)=>values.every(v=>v!==undefined)?values[0]-values.slice(1).reduce((a,b)=>a+b,0):undefined;
 const add=(...values)=>values.every(v=>v!==undefined)?values.reduce((a,b)=>a+b,0):undefined;
 const {A,B,C,AC,BC,ABC,N}=fields;let AB=fields.AB;if(!triple&&AB===undefined&&A!==undefined&&B!==undefined&&fields.UNION!==undefined)AB=A+B-fields.UNION;
 let regions=triple?{a:diff(add(A,ABC),AB,AC),b:diff(add(B,ABC),AB,BC),c:diff(add(C,ABC),AC,BC),ab:diff(AB,ABC),ac:diff(AC,ABC),bc:diff(BC,ABC),abc:ABC}:{a:diff(A,AB),b:diff(B,AB),ab:AB};
 const union=fields.UNION??add(...Object.values(regions));const outside=diff(N,union);
 const invalid=Object.values(regions).some(v=>v!==undefined&&v<0)||(outside!==undefined&&outside<0)||(!triple&&AB!==undefined&&((A!==undefined&&AB>A)||(B!==undefined&&AB>B)))||(triple&&ABC!==undefined&&[AB,AC,BC].some(v=>v!==undefined&&v<ABC));
 return {triple,fields,regions,union,outside,invalid};
}
