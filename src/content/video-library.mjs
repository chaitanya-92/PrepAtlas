export const rodhaPlaylist={id:'PLG4bwc5fquzgfMh4YFDnv7fttM0RIKiUQ',title:'Rodha · Quantitative Aptitude',subject:'Quantitative Aptitude',source:'https://www.youtube.com/playlist?list=PLG4bwc5fquzgfMh4YFDnv7fttM0RIKiUQ',embed:'https://www.youtube-nocookie.com/embed/videoseries?listType=playlist&list=PLG4bwc5fquzgfMh4YFDnv7fttM0RIKiUQ'};
export const videoChapters=['Arithmetic','Number Systems','Algebra','Geometry','Mensuration','Modern Mathematics','Data Interpretation','Unassigned'];
export function inferChapter(path){
 const s=path.toLowerCase().replace(/[_-]/g,' ');
 const dirs=s.split('/').slice(0,-1);for(const c of videoChapters)if(c!=='Unassigned'&&dirs.some(d=>d.trim()===c.toLowerCase()))return c;
 const patterns=[['Data Interpretation',/\b(data interpretation|caselets?|bar chart|pie chart|di sets?)\b/],['Number Systems',/\b(number systems?|numbers?|divisibility|remainders?|hcf|lcm|factorials?|prime numbers?|unit digit|cyclicity)\b/],['Mensuration',/\b(mensuration|volume|surface area)\b/],['Geometry',/\b(geometry|triangles?|circles?|quadrilaterals?|coordinate geometry|polygons?)\b/],['Modern Mathematics',/\b(modern math|permutations?|combinations?|probability|statistics|set theory)\b/],['Algebra',/\b(algebra|quadratics?|equations?|inequalities|logarithms?|functions?|progressions?|maxima|minima|polynomials?)\b/],['Arithmetic',/\b(arithmetic|percentages?|ratio|proportion|averages?|profit|loss|discount|interest|mixtures?|alligation|time speed|time and work|pipes|partnership|ages|boats|trains)\b/]];
 return patterns.find(([,re])=>re.test(s))?.[0]||'Unassigned';
}
export function videoTitle(path){return path.split('/').at(-1).replace(/\.[^.]+$/,'').replace(/_/g,' ');}
export function videoKey(path,size){return JSON.stringify([path,size]);}
export function progressPercent(current,duration){return Number.isFinite(current)&&Number.isFinite(duration)&&duration>0?Math.min(100,Math.max(0,Math.round(current/duration*100))):0;}
export function formatVideoTime(s){const n=Math.max(0,Math.floor(Number.isFinite(s)?s:0));return Math.floor(n/3600)?Math.floor(n/3600)+':'+String(Math.floor(n/60)%60).padStart(2,'0')+':'+String(n%60).padStart(2,'0'):Math.floor(n/60)+':'+String(n%60).padStart(2,'0');}
