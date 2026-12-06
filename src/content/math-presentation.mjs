// Rendering only. Never evaluate expressions or change answer keys.
const sup={'⁰':'0','¹':'1','²':'2','³':'3','⁴':'4','⁵':'5','⁶':'6','⁷':'7','⁸':'8','⁹':'9','⁻':'-','⁺':'+','ⁿ':'n','ᵉ':'e'};
const sub={'₀':'0','₁':'1','₂':'2','₃':'3','₄':'4','₅':'5','₆':'6','₇':'7','₈':'8','₉':'9','ₙ':'n'};
const symbols={'−':'-','×':'\\times ','÷':'\\div ','±':'\\pm ','≤':'\\le ','≥':'\\ge ','≠':'\\ne ','≈':'\\approx ','≡':'\\equiv ','π':'\\pi ','Σ':'\\sum ','∏':'\\prod ','∞':'\\infty ','°':'^{\\circ}','%':'\\%','→':'\\to '};
function unicodeTex(s){return s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵉ]+/g,m=> '^{'+[...m].map(c=>sup[c]).join('')+'}').replace(/[₀₁₂₃₄₅₆₇₈₉ₙ]+/g,m=>'_{'+[...m].map(c=>sub[c]).join('')+'}').replace(/[−×÷±≤≥≠≈≡πΣ∏∞°%→]/g,c=>symbols[c]);}
const number='(?:\\d+(?:\\.\\d+)?|\\.\\d+)';
// Only isolated numerical fractions. Do not guess slash precedence, dates, units or symbolic fractions.
const simpleFraction=new RegExp('^([+−-]?'+number+')\\s*/\\s*('+number+')$');
export function legacyTex(source){
 const s=source.trim();if(!s||s.length>250||/[\\{}$₹]/.test(s))return null;
 const fraction=s.match(simpleFraction);if(fraction&&Number(fraction[2])===0)return null;if(fraction)return '\\frac{'+unicodeTex(fraction[1])+'}{'+fraction[2]+'}';
 // Entire expressions must consist of mathematical tokens, not prose. A trailing full stop is not part of the formula.
 const t=s.replace(/\.$/,'');
 if(!/^[0-9A-Za-z\s.+\-−×÷*/^()=≈≡≤≥≠<>±√πΣ∏∞°%→⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ⁿᵉ₀₁₂₃₄₅₆₇₈₉ₙ]+$/.test(t)||/[A-Za-z]{2,}/.test(t)||/[A-Za-z]\s+[A-Za-z]/.test(t)||!/[\d=≤≥≠√^²³]/.test(t)||!/[=≈≡≤≥≠<>×÷*/^±√²³⁴⁵⁶⁷⁸⁹ⁿ₀₁₂₃₄₅₆₇₈₉ₙ]/.test(t))return null;
 if(/\/.*\//.test(t)||/\/\s*[A-Za-z]/.test(t)||/[A-Za-z]\s*\//.test(t))return null;
 // Retain slash form within compound expressions rather than inventing grouping.
 let out=unicodeTex(t);
 // Only roots of a single number or a flat parenthesized expression.
 out=out.replace(/√\(([^()]+)\)/g,(_,x)=>'\\sqrt{'+x+'}').replace(/√(\d+(?:\.\d+)?)(?![\d.])/g,(_,x)=>'\\sqrt{'+x+'}');
 if(out.includes('√'))return null;
 out=out.replace(/\^\(([^(){}]+)\)/g,'^{$1}').replace(/\^([+-]?\d+|[A-Za-z])(?![A-Za-z0-9])/g,'^{$1}');
 // Avoid unsupported ambiguous caret nesting.
 if(/\^(?!\{)/.test(out))return null;
 return out;
}
export function mathSegments(source,legacy=false){
 const text=String(source??'');const result=[];
 // Explicit delimiters only: never interpret a single $ as maths (prices remain literal).
 const pattern=/\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]|\$\$([\s\S]+?)\$\$/g;
 let pos=0;for(const match of text.matchAll(pattern)){const at=match.index;if(at>pos)result.push({kind:'text',source:text.slice(pos,at)});result.push({kind:'math',source:match[0],tex:match[1]??match[2]??match[3],display:match[1]===undefined});pos=at+match[0].length;}
 if(!result.length&&legacy){const tex=legacyTex(text);if(tex)return [{kind:'math',source:text,tex,display:false}];}
 if(pos<text.length)result.push({kind:'text',source:text.slice(pos)});
 return result;
}
