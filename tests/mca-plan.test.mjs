import test from 'node:test';
import assert from 'node:assert/strict';
import {dayGoal,totalMinutes,commitments,mockMinutes,startDate,shift,chapterPriority,calendarBudget,calendarHorizon} from '../src/content/mca-plan.mjs';
import {buildPlan,taskRemaining} from '../src/content/adaptive-plan.mjs';
import fs from 'node:fs';
test('MCA dates, collisions and protected preparation limits',()=>{
 assert.equal(commitments('2026-12-28').conflict,true);assert.equal(commitments('2026-12-30').items.length,2);assert.equal(commitments('2026-12-31').conflict,false);
 assert.match(commitments('2027-01-04','Web Development').items[0],/Web Development.*09:30/);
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
