import {decodeProfile} from './profile-storage.mjs';
import {profileKey,profiles} from './profile-sessions.mjs';
import {checkpointKey} from './session-checkpoint.mjs';
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const str=x=>typeof x==='string';
const date=x=>str(x)&&Number.isFinite(Date.parse(x));
const count=x=>Number.isSafeInteger(x)&&x>=0;
const finite=x=>typeof x==='number'&&Number.isFinite(x)&&x>=0;
const profileKnown=id=>profiles.some(p=>p.id===id);
export const backupSchema='prepatlas.profile-backup.v1';
// Accidental-corruption checksum, not a signature or security mechanism.
export function checksum(raw){let h=2166136261;for(let i=0;i<raw.length;i++){h^=raw.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(16).padStart(8,'0')}
const answer=x=>x===null||str(x)||typeof x==='number'&&Number.isFinite(x);
const attempt=a=>object(a)&&str(a.id)&&!!a.id&&str(a.questionId)&&!!a.questionId&&answer(a.answer)&&typeof a.correct==='boolean'&&!(a.answer===null&&a.correct)&&finite(a.seconds)&&date(a.at)&&(a.sessionId===undefined||str(a.sessionId))&&(a.guessed===undefined||typeof a.guessed==='boolean');
const result=r=>object(r)&&str(r.id)&&str(r.mode)&&date(r.at)&&finite(r.seconds)&&count(r.reused)&&Array.isArray(r.sections)&&r.sections.every(s=>object(s)&&str(s.subject)&&[s.correct,s.wrong,s.attempted,s.skipped,s.total].every(count)&&s.correct+s.wrong===s.attempted&&s.attempted+s.skipped===s.total);
function unique(rows){return new Set(rows.map(x=>x.id)).size===rows.length}
export function validateBackupData(raw){
 const s=decodeProfile(raw);
 if(!Array.isArray(s.attempts)||!Array.isArray(s.completed)||!object(s.notes)||!Array.isArray(s.tasks)||!Array.isArray(s.revisions)||!object(s.study)||!Array.isArray(s.cetHistory)||!Array.isArray(s.archivedSessions))throw Error('Backup is missing core profile fields.');
 if(!s.attempts.every(attempt)||!unique(s.attempts)||!s.cetHistory.every(result)||!unique(s.cetHistory))throw Error('Invalid attempt or examination history.');
 if(!s.archivedSessions.every(g=>object(g)&&str(g.id)&&date(g.at)&&Array.isArray(g.attempts)&&g.attempts.every(attempt)&&Array.isArray(g.results)&&g.results.every(result))||!unique(s.archivedSessions)||!unique([...s.attempts,...s.archivedSessions.flatMap(g=>g.attempts)])||!unique([...s.cetHistory,...s.archivedSessions.flatMap(g=>g.results)]))throw Error('Invalid or overlapping archived history.');
 if(!s.completed.every(str)||!Object.values(s.notes).every(str)||!Object.values(s.study).every(finite)||!s.tasks.every(t=>str(t.id)&&str(t.text)&&str(t.day)&&typeof t.done==='boolean')||!s.revisions.every(r=>str(r.questionId)&&count(r.stage)&&r.stage<=4&&date(r.due)))throw Error('Invalid lesson, task or revision data.');
 if(!str(s.selected)||!finite(s.goalMinutes)||s.goalMinutes<=0||!['light','dark'].includes(s.theme))throw Error('Invalid profile settings.');
 for(const v of Object.values(s.recall||{}))if(!object(v)||!count(v.attempts)||!count(v.correct)||v.correct>v.attempts||typeof v.lastCorrect!=='boolean'||!date(v.at))throw Error('Invalid recall history.');
 for(const v of Object.values(s.dailyRecall||{}))if(!object(v)||!count(v.stage)||!(v.due===null||date(v.due))||!date(v.last)||typeof v.correct!=='boolean')throw Error('Invalid daily recall history.');
 return s;
}
export function createBackup(profile,raw,createdAt=new Date().toISOString()){
 if(!profileKnown(profile)||!date(createdAt))throw Error('Invalid backup metadata');validateBackupData(raw);
 return {schema:backupSchema,profile,createdAt,checksum:checksum(raw),data:raw};
}
export function previewBackup(file,profile){
 if(!object(file)||file.schema!==backupSchema||!profileKnown(file.profile)||!date(file.createdAt)||!str(file.data)||checksum(file.data)!==file.checksum)throw Error('Invalid or damaged versioned backup. Older raw exports are not accepted automatically.');
 if(file.profile!==profile)throw Error('This backup belongs to '+file.profile+'. Switch to that profile first.');
 const s=validateBackupData(file.data);
 return {profile:file.profile,createdAt:file.createdAt,attempts:s.attempts.length,archived:s.archivedSessions.length,tests:s.cetHistory.length,notes:Object.keys(s.notes).length,completed:s.completed.length,papers:(s.benchmarkPapers||[]).length,consumed:(s.benchmarkPapers||[]).filter(p=>p.started).length};
}
export function assertExposurePreserved(current,incoming){
 for(const [id,at] of Object.entries(current.mockExposure||{}))if(incoming.mockExposure?.[id]!==at)throw Error('Restore would erase numbered mock exposure. Use a newer backup.');
 for(const p of current.benchmarkPapers||[]){if(!p.started)continue;const next=(incoming.benchmarkPapers||[]).find(x=>x.id===p.id);
 if(!next||JSON.stringify(next.started)!==JSON.stringify(p.started)||JSON.stringify(next.questions)!==JSON.stringify(p.questions)||p.result&&JSON.stringify(next.result)!==JSON.stringify(p.result))throw Error('Restore would erase a consumed benchmark or submitted result. Use a newer backup.');
 }
}
export function restoreBackup(storage,profile,file,expectedRaw){
 previewBackup(file,profile);const key=profileKey(profile),current=storage.getItem(key);
 if(current!==expectedRaw)throw Error('Profile changed after preview. Review the backup again.');
 if(storage.getItem(checkpointKey(profile))!==null)throw Error('Resolve the interrupted session before restoring.');
 // Single-key replacement. Validate both copies before writing, and never overwrite unreadable data.
 const previous=decodeProfile(current),incoming=validateBackupData(file.data);assertExposurePreserved(previous,incoming);
 storage.setItem(key,file.data);return incoming;
}
