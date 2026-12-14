import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {primaryCounts,practiceWeightage} from '../src/content/practice-weightage.mjs';

const data=name=>JSON.parse(readFileSync(new URL('../src/content/'+name+'.json',import.meta.url),'utf8'));
const curriculum=data('curriculum');
const {counts}=data('practice-weightage');
const weights=practiceWeightage(curriculum,counts);
const choices=(category,...parts)=>[{value:category},...parts.map(part=>({value:category+'::'+part,part}))];

test('all 3,798 source records contribute to the four sections and 58 category options',()=>{
 assert.equal(Object.values(counts).flatMap(Object.values).reduce((a,b)=>a+b),3798);
 assert.deepEqual(weights.sections,{'Logical Reasoning':'36.4%',VARC:'23.5%','Quantitative Aptitude':'27.5%','Abstract Reasoning':'12.6%'});
 assert.equal(Object.keys(weights.categories).length,58);
 for(const {chapters} of curriculum){
  // Use the midpoint of the displayed interval for shares below 0.1%.
  const total=chapters.reduce((sum,c)=>sum+(weights.categories[c]==='<0.1%' ? 0.05 : parseFloat(weights.categories[c])),0);
  assert.ok(Math.abs(total-100)<=chapters.length*.05);
 }
 assert.equal(weights.categories['Binary Logic'],'<0.1%');
 assert.equal(weights.categories.Series,'9.5%');
 assert.equal(weights.categories['Reading Comprehension'],'32.4%');
 assert.equal(weights.categories['Figure Series'],'21.8%');
 assert.equal(weights.categories.Arithmetic,'52.7%');
});

test('mixed sets span the full category and chapter percentages use the correct denominators',()=>{
 const {shares}=weights.chapterShares('Arithmetic',choices('Arithmetic','Percentages','Averages'));
 assert.equal(shares.Arithmetic,'100%');
 assert.equal(shares['Arithmetic::Percentages'],'10.5%');
 assert.equal(shares['Arithmetic::Averages'],'8.9%');
 assert.equal(weights.inSection('Quantitative Aptitude','Arithmetic','Percentages'),'5.6%');
});

test('related tags never inflate the distribution and untagged records stay in the denominator',()=>{
 const primary=primaryCounts([
  {chapter:'A',topic:'First',also:['A::Second','B']},
  {chapter:'A',topic:null},
  {chapter:'B',topic:'Other'}
 ]);
 const stats=practiceWeightage([{title:'Example',chapters:['A','B','Empty']}],primary);
 assert.equal(stats.categories.A,'66.7%');
 assert.equal(stats.categories.B,'33.3%');
 assert.equal(stats.categories.Empty,'0%');
 const {shares,unassigned}=stats.chapterShares('A',choices('A','First','Second'));
 assert.equal(unassigned,'50%');
 assert.equal(shares['A::First'],'50%');
 assert.equal(shares['A::Second'],'—');
 assert.equal(stats.chapterShares('Empty',choices('Empty')).shares.Empty,'—');
 assert.equal(stats.chapterShares('B',choices('B','Absent')).shares['B::Absent'],'0%');
});
