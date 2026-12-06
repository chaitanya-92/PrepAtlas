import {ModernStatisticsDiagram} from './ModernStatisticsDiagram';
import {ModernSetDiagram} from './ModernSetDiagram';
import {ModernProbabilityDiagram} from './ModernProbabilityDiagram';
import {ModernCombinationDiagram} from './ModernCombinationDiagram';
import {ModernPermutationDiagram} from './ModernPermutationDiagram';
import {ModernCountingDiagram} from './ModernCountingDiagram';
import {MensurationAdvancedDiagram} from './MensurationAdvancedDiagram';
import {MensurationCompositeDiagram} from './MensurationCompositeDiagram';
import {Mensuration3DDiagram} from './Mensuration3DDiagram';
import {Mensuration2DDiagram} from './Mensuration2DDiagram';
import {GeometryMixedDiagram} from './GeometryMixedDiagram';
import {GeometryCoordinateTrigDiagram} from './GeometryCoordinateTrigDiagram';
import {GeometryCircleDiagram} from './GeometryCircleDiagram';
import {GeometryPolygonDiagram} from './GeometryPolygonDiagram';
import {GeometryQuadrilateralDiagram} from './GeometryQuadrilateralDiagram';
import {GeometrySimilarityDiagram} from './GeometrySimilarityDiagram';
import {GeometryTriangleDiagram} from './GeometryTriangleDiagram';
import {GeometryAngleDiagram} from './GeometryAngleDiagram';
import {DIMixedChart} from './DIMixedChart';
import {DIPieChart} from './DIPieChart';
import {DILineChart} from './DILineChart';
import {DIBarChart} from './DIBarChart';
import {SpatialScratch} from './SpatialScratch';
import {WeightedNetwork} from './WeightedNetwork';
import {SetRegionBoard} from './SetRegionBoard';
import {LogicTable} from './LogicTable';
import {SeatingBoard} from './SeatingBoard';
import {AbstractGeometry} from './AbstractGeometry';
import {AbstractPanels} from './AbstractPanels';
import type {LessonDiagram as Diagram} from '../content';
type Point=[number,number];
const points:Record<string,Point[]>={
 triangle:[[30,104],[130,104],[80,25]],
 circle:[[80,21],[25,84],[135,84],[80,69]],
 square:[[30,30],[130,30],[30,110],[130,110]],
 cross:[[80,16],[80,124],[20,70],[140,70],[80,70]]
};
const accessibleLabels:Record<string,string[]>={triangle:['Left base','Right base','Apex'],circle:['Top','Left','Right','Centre'],square:['Top left','Top right','Bottom left','Bottom right'],cross:['Top','Bottom','Left','Right','Centre']};
export function LessonDiagram({diagram:d}:{diagram:Diagram}){
 if(d.layout==='modern-statistics')return <ModernStatisticsDiagram cells={d.cells}/>;
 if(d.layout==='modern-sets')return <ModernSetDiagram cells={d.cells}/>;
 if(d.layout==='modern-probability')return <ModernProbabilityDiagram cells={d.cells}/>;
 if(d.layout==='modern-combinations')return <ModernCombinationDiagram cells={d.cells}/>;
 if(d.layout==='modern-permutations')return <ModernPermutationDiagram cells={d.cells}/>;
 if(d.layout==='modern-counting')return <ModernCountingDiagram cells={d.cells}/>;
 if(d.layout==='mensuration-advanced')return <MensurationAdvancedDiagram cells={d.cells}/>;
 if(d.layout==='mensuration-composite')return <MensurationCompositeDiagram cells={d.cells}/>;
 if(d.layout==='mensuration-3d')return <Mensuration3DDiagram cells={d.cells}/>;
 if(d.layout==='mensuration-2d')return <Mensuration2DDiagram cells={d.cells}/>;
 if(d.layout==='geometry-mixed')return <GeometryMixedDiagram cells={d.cells}/>;
 if(d.layout==='geometry-coordinate-trig')return <GeometryCoordinateTrigDiagram cells={d.cells}/>;
 if(d.layout==='geometry-circle')return <GeometryCircleDiagram cells={d.cells}/>;
 if(d.layout==='geometry-polygon')return <GeometryPolygonDiagram cells={d.cells}/>;
 if(d.layout==='geometry-quadrilateral')return <GeometryQuadrilateralDiagram cells={d.cells}/>;
 if(d.layout==='geometry-similarity')return <GeometrySimilarityDiagram cells={d.cells}/>;
 if(d.layout==='geometry-triangle')return <GeometryTriangleDiagram cells={d.cells}/>;
 if(d.layout==='geometry-angle')return <GeometryAngleDiagram cells={d.cells}/>;
 if(d.layout==='di-mixed')return <DIMixedChart key={JSON.stringify(d.panels)} panels={d.panels||[]}/>;
 if(d.layout.startsWith('di-pie-'))return <DIPieChart key={JSON.stringify(d.cells)} kind={d.layout} cells={d.cells}/>;
 if(d.layout.startsWith('di-line-'))return <DILineChart key={JSON.stringify(d.cells)} cells={d.cells}/>;
 if(d.layout.startsWith('di-bar-'))return <DIBarChart key={JSON.stringify(d.cells)} kind={d.layout} cells={d.cells}/>;
 if(d.layout==='table')return <div className="reasoning-grid-wrap" style={{overflowX:'auto'}}><table className="reasoning-grid" aria-label="Lesson data table"><thead><tr>{(d.cells[0]||[]).map((v,j)=><th scope="col" key={j}>{v}</th>)}</tr></thead><tbody>{d.cells.slice(1).map((row,i)=><tr key={i}>{row.map((v,j)=>j===0?<th scope="row" key={j}>{v}</th>:<td key={j}>{v}</td>)}</tr>)}</tbody></table></div>;
 if(d.layout==='family-scratch'||d.layout==='route-scratch')return <SpatialScratch key={JSON.stringify(d.cells)} kind={d.layout} cells={d.cells}/>;
 if(d.layout==='weighted-network')return <WeightedNetwork key={JSON.stringify(d.cells)} cells={d.cells}/>;
 if(d.layout==='set-regions')return <SetRegionBoard key={JSON.stringify(d.cells)} cells={d.cells}/>;
 if(d.layout==='logic-table')return <LogicTable key={JSON.stringify(d.cells)} cells={d.cells}/>;
 if(d.layout==='seating-layout')return <SeatingBoard layout={d.cells[0]?.[0]||'rows'}/>;
 if(d.layout==='abstract-geometry')return <AbstractGeometry cells={d.cells}/>;
 if(d.layout==='abstract-panels')return <AbstractPanels cells={d.cells}/>;
 if(d.layout==='row'||d.layout==='column')return <div className="reasoning-grid-wrap"><table className="reasoning-grid" aria-label={'Missing character '+d.layout+' grid'}><tbody>{d.cells.map((row,i)=><tr key={i}>{row.map((value,j)=><td key={j} className={value==='?'?'missing-cell':''}>{value}</td>)}</tr>)}</tbody></table><small>{d.layout==='row'?'Compare rows from left to right.':'Compare columns from top to bottom.'}</small></div>;
 const p=points[d.layout];if(!p)return null;
 return <div className="reasoning-figures">{d.cells.map((row,i)=><figure key={i} className="reasoning-figure"><svg viewBox="0 0 160 140" role="img" aria-label={d.layout+' '+(i+1)+': '+row.map((v,j)=>accessibleLabels[d.layout][j]+' '+v).join(', ')}>
 {d.layout==='triangle'&&<path d="M80 25 L30 104 H130 Z" className="figure-outline"/>}
 {d.layout==='circle'&&<ellipse cx="80" cy="70" rx="57" ry="50" className="figure-outline"/>}
 {d.layout==='square'&&<rect x="30" y="30" width="100" height="80" rx="3" className="figure-outline"/>}
 {d.layout==='cross'&&<path d="M80 16 V124 M20 70 H140" className="figure-outline"/>}
 {row.map((value,j)=><g key={j} className={value==='?'?'figure-node missing-node':'figure-node'}><rect x={p[j][0]-17} y={p[j][1]-12} width="34" height="24" rx="5"/><text x={p[j][0]} y={p[j][1]+4} textAnchor="middle">{value}</text></g>)}
 </svg><figcaption>Figure {String(i+1).padStart(2,'0')}</figcaption></figure>)}</div>;
}
