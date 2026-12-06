import {useState} from 'react';
export function LogicTable({cells,solved=false}:{cells:string[][];solved?:boolean}){
 const [draft,setDraft]=useState<Record<string,string>>({});
 const [header,...rows]=cells;
 return <div className="reasoning-grid-wrap"><table className="reasoning-grid" aria-label={solved?'Solved logical arrangement':'Logical puzzle scratch table'}><thead><tr>{header?.map((s,i)=><th key={i} scope="col">{s}</th>)}</tr></thead><tbody>{rows.map((row,i)=><tr key={i}>{row.map((s,j)=>j===0?<th scope="row" key={j}>{s}</th>:<td key={j}>{s==='?'&&!solved?<input className="diagram-input" aria-label={row[0]+' '+header[j]} value={draft[i+'-'+j]||''} placeholder="—" onChange={e=>setDraft(d=>({...d,[i+'-'+j]:e.target.value}))}/>:s}</td>)}</tr>)}</tbody></table><small>{solved?'Verified complete table.':'Scratch table — fill the positions while solving. Not graded.'}</small>{!solved&&Object.keys(draft).length>0&&<button type="button" className="secondary" onClick={()=>setDraft({})}>Clear table</button>}</div>;
}
