import {practiceBanks,questionSets,concepts} from './index';import {auditBank} from './global-integrity.mjs';import {actualLRAudit} from './lr-quality';import {buildMockSeries,type MockCatalog} from './mock-series.mjs';import pattern from './cet-pattern.json';
let cache:MockCatalog|undefined;
export function getMockCatalog(){if(!cache){const bank=practiceBanks.flatMap(b=>b.questions.map(q=>({...q,subject:b.subject,chapter:q.chapter||b.title})));const audit=auditBank(practiceBanks,concepts,questionSets);const blocked=[...new Set([...actualLRAudit.blockedIds,...audit.issues.filter(i=>i.blocking).map(i=>i.id)])];cache=buildMockSeries(bank,questionSets,pattern,blocked);}return cache;}

let reserved:Set<string>|undefined;
export function reservedMockIds(){return reserved??=new Set(getMockCatalog().papers.flatMap(p=>p.questions.map(q=>q.id)));}
export function ordinaryQuestions<T extends {id:string}>(rows:readonly T[]):T[]{const held=reservedMockIds();return rows.filter(q=>!held.has(q.id));}
