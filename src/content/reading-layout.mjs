// Presentation only: never evaluate, rewrite or infer a missing mathematical step.
export function readingBlocks(text){return String(text??'').split(/\r?\n/).map(line=>{
 const numbered=/^\s*(?:Step\s+)?\d{1,2}[.):]\s+.+$/i.test(line);
 const equation=/[=≈≡]/.test(line)&&/^[\s\dA-Za-zα-ωΑ-Ωπ√∞°₹$%.,:;+\-−–×÷*/^²³⁰¹⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉()[\]{}=≈≡<>≤≥|!]+$/.test(line)&&!/[A-Za-z]{3,}/.test(line)&&/\d/.test(line);
 return {text:line,kind:!line.trim()?'space':numbered?'step':equation?'equation':'text'};
})}
export function passageParagraphs(text){return String(text??'').split(/\r?\n[ \t]*\r?\n/).filter(p=>p.trim().length>0)}
export function fractionParts(text){const m=String(text).match(/^([+-]?\d+)\s*\/\s*(\d+)$/);return m&&Number(m[2])!==0?[m[1],m[2]]:null}
