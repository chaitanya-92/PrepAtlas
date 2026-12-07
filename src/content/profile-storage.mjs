import {validSlot} from './detailed-timetable.mjs';
import {validBenchmarkBook} from './reserved-benchmark.mjs';
import {validCohortRecords} from './calibration-evidence.mjs';
import {validAnnotationBook} from './reading-annotations.mjs';
// Validate known persisted containers before loading or overwriting a profile.
const arrays=['archivedSessions','cetHistory','completed','attempts','tasks','revisions'];
const maps=['dailyRevision','dailyRecall','drillProgress','reviewFlags','educatorReviews','bookPractice','recall','notes','study','examAttempts','studyOverrides','mockExposure'];
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
export function decodeProfile(raw){
 if(raw===null)return {};
 const data=JSON.parse(raw);if(!object(data))throw Error('Invalid profile');
 for(const key of arrays)if(key in data&&!Array.isArray(data[key]))throw Error('Invalid profile field: '+key);
 for(const key of maps)if(key in data&&!object(data[key]))throw Error('Invalid profile field: '+key);
 for(const key of ['attempts','cetHistory','tasks','revisions','archivedSessions'])if(data[key]?.some(x=>!object(x)))throw Error('Invalid profile row: '+key);
 if(data.mockExposure&&Object.values(data.mockExposure).some(v=>typeof v!=='string'||!Number.isFinite(Date.parse(v))))throw Error('Invalid mock exposure');
 if(data.tasks?.some(t=>t.schedule!==undefined&&!validSlot(t.schedule)))throw Error('Invalid timetable slot');
 if('benchmarkPapers' in data&&!validBenchmarkBook(data.benchmarkPapers,{questions:150,minutes:120,sections:[{subject:'Logical Reasoning',questions:60},{subject:'Abstract Reasoning',questions:10},{subject:'Quantitative Aptitude',questions:40},{subject:'VARC',questions:40}]}))throw Error('Invalid benchmark papers');
 if('cohortEvidence' in data&&!validCohortRecords(data.cohortEvidence))throw Error('Invalid cohort evidence');
 if('readingAnnotations' in data&&!validAnnotationBook(data.readingAnnotations))throw Error('Invalid reading annotations');
 if('theme' in data&&!['light','dark'].includes(data.theme))throw Error('Invalid profile theme');
 return data;
}
export function writeProfile(storage,key,value){
 // Never silently replace malformed data with defaults. No second storage copy is needed.
 decodeProfile(storage.getItem(key));const next=JSON.stringify(value);decodeProfile(next);storage.setItem(key,next);
}
