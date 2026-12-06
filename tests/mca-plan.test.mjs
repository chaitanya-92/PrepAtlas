import test from 'node:test';
import assert from 'node:assert/strict';
import {dayGoal,totalMinutes,mockMinutes,startDate,shift,chapterPriority,calendarBudget,calendarHorizon,redistributeBacklog} from '../src/content/mca-plan.mjs';
import {buildPlan,taskRemaining} from '../src/content/adaptive-plan.mjs';
import fs from 'node:fs';
test('Date-specific CET budgets preserve reduced availability and examination windows',()=>{
 assert.equal(dayGoal('2026-12-19',840),180);assert.equal(dayGoal('2026-12-20',840),180);assert.equal(dayGoal('2026-12-26',840),120);assert.equal(dayGoal('2026-12-31',840),120);assert.equal(dayGoal('2027-01-01',840),240);assert.equal(dayGoal('2027-01-02',840),180);assert.equal(dayGoal('2027-01-03',840),240);assert.equal(dayGoal('2027-01-04',840),180);
 assert.equal(dayGoal('2026-12-28',840),120);assert.equal(dayGoal('2027-01-28',840),0);assert.equal(dayGoal('2026-12-07',840),660);
 assert.equal(dayGoal('2026-12-07',600,{'2026-12-07':0}),0);
 assert.equal(totalMinutes(startDate,shift(startDate,1),600),600);
});
test('calendar chapter inventory and mock budget',()=>{
 const curriculum=JSON.parse(fs.readFileSync(new URL('../src/content/curriculum.json',import.meta.url)));
 for(const s of curriculum)for(const ch of s.chapters)assert.equal(chapterPriority(s.title,ch,'2027-01-10'),1,s.title+' '+ch);
 assert.equal(mockMinutes('2027-01-11',600),240);assert.equal(mockMinutes('2026-12-28',600),0);assert.equal(mockMinutes('2027-01-11',600,{'2027-01-11':120}),0);
 const tasks=buildPlan({date:'2027-01-11',goal:600,study:0,tasks:[],revisionMinutes:30,revisionDone:0,focus:{},mockMinutes:240});
 assert.equal(tasks.find(t=>t.subject==='Mock').minutes,240);assert.equal(tasks.reduce((n,t)=>n+taskRemaining(t),0),600);
});
test('horizon and daily cap agree; zero-hour dates are protected',()=>{
 const s={examDate:'2027-01-28',goalMinutes:600,study:{},studyStopTime:'',studyOverrides:{}};
 const now=Date.parse('2026-12-07T05:00:00+05:30');
 assert.equal(calendarHorizon(s,now).minutes,totalMinutes(startDate,s.examDate,600));
 assert.equal(calendarBudget(s,'2026-12-28',now),120);
 assert.equal(calendarBudget(s,'2027-01-28',now),0);
});

test('Whole-task backlog redistribution respects exam-day and mock reserves, preserves history and reports unplaced',()=>{
 const tasks=[{id:'done',day:'2026-12-27',done:true,minutes:60},{id:'a',day:'2026-12-27',done:false,text:'A',minutes:80,spentSeconds:1200},{id:'b',day:'2026-12-27',done:false,text:'B',minutes:900},{id:'future',day:'2026-12-28',done:false,minutes:30}];
 const s={tasks,examDate:'2027-01-05',goalMinutes:600,study:{},studyOverrides:{'2026-12-29':0}};
 const result=redistributeBacklog(s,'2026-12-28','2026-12-27');
 assert.equal(result.moves.length,1);assert.equal(result.moves[0].to,'2026-12-30');assert.equal(result.moves[0].minutes,60);
 assert.deepEqual(result.unplaced,['b']);assert.deepEqual(result.tasks[0],tasks[0]);assert.equal(result.tasks[1].carryHistory[0].spentSeconds,1200);
 assert.deepEqual(result.tasks[2],tasks[2]);assert.equal(tasks[1].day,'2026-12-27');assert.equal(result.tasks.length,tasks.length);
});
