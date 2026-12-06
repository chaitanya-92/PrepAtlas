import test from 'node:test';
import assert from 'node:assert/strict';
import {selectionLessons,tournamentLessons,networkLessons,questions,sets} from '../src/content/lr-combinatorial-mastery.mjs';
function verify(qs){
 const R=n=>Array.from({length:n},(_,i)=>i),A=(b,m)=>{if(!b)throw Error(m)},N='ABCDEFGH',choose=(a,k)=>k===0?[[]]:a.flatMap((x,i)=>choose(a.slice(i+1),k-1).map(r=>[x,...r]));
 const standings=(n,pairs,r)=>R(n).map(t=>{let w=0,d=0,l=0;for(let j=0;j<pairs.length;j++){let [a,b]=pairs[j];if(t!==a&&t!==b)continue;if(r[j]===1)d++;else if(t===(r[j]===0?a:b))w++;else l++;}return {wins:w,draws:d,losses:l,points:3*w+d};});
 const distance=(g,blocked=-1,skip=-1)=>{let d=R(g.n).map(a=>R(g.n).map(b=>a===b?0:Infinity));g.edges.forEach(([a,b,w],i)=>{if(i===skip||a===blocked||b===blocked)return;d[a][b]=w;if(!g.directed)d[b][a]=w;});for(let k=0;k<g.n;k++)for(let a=0;a<g.n;a++)for(let b=0;b<g.n;b++)d[a][b]=Math.min(d[a][b],d[a][k]+d[k][b]);return d;};
 for(let q of qs){let v=q.verification,ans;A(q.options.length===5&&new Set(q.options).size===5&&q.options.includes(q.answer),q.id+' choices');
 if(v.family==='team'){let valid=choose(R(8),4).filter(t=>t.filter(i=>v.group&(1<<i)).length===v.quota&&(!t.includes(v.a)||t.includes(v.e))&&!(t.includes(v.b)&&t.includes(v.f))&&(v.k!==1||t.includes(v.c)!==t.includes(v.g)));if(v.mode==='valid'){let s=new Set(valid.map(t=>t.map(i=>N[i]).join(''))),ok=q.options.filter(x=>s.has(x));A(ok.length===1,q.id+' ambiguous');ans=ok[0];}else ans=valid.length;}
 else if(v.family==='distribution'){let count=0;for(let x of choose(R(6),2))for(let y of choose(R(6).filter(i=>!x.includes(i)),2)){let b=i=>x.includes(i)?0:y.includes(i)?1:2;if(b(v.a)!==b(v.b)&&b(v.c)===v.bin&&b(v.d)!==b(v.e)&&(v.k===1?b(v.a)!==0||b(v.f)===1:b(v.f)!==2))count++;}ans=count;}
 else if(v.family==='round')ans=choose(R(v.n),2).length*v.legs;
 else if(v.family==='knockout'){let matches=0,first=0,remaining=v.n,slots=v.p;while(slots>1){let played=remaining-slots/2;if(slots===v.p)first=played;matches+=played;remaining-=played;slots/=2;}ans=[v.n-2*first,first,matches][v.mode];}
 else if(v.family==='table'){let r=standings(v.n,v.pairs,v.results);ans=v.metric==='rank'?1+r.filter((x,i)=>x.points>r[v.a].points||x.points===r[v.a].points&&(x.wins>r[v.a].wins||x.wins===r[v.a].wins&&i<v.a)).length:r[v.a][v.metric];}
 else if(v.family==='reconstruct'){let all=[];function search(r){let j=r.indexOf(null);if(j<0){if(standings(4,v.pairs,r).every((x,i)=>x.points===v.points[i]))all.push(r);return;}for(let x of [0,1,2]){let next=r.slice();next[j]=x;search(next);}}search(v.known);A(all.length===1,q.id+' ambiguous reconstruction');ans=['First team won','Draw','Second team won'][all[0][v.target]];}
 else if(v.family==='graph'){if(v.mode==='count'){let counts=R(v.g.n).map(()=>0);counts[v.from]=1;for(let a=0;a<v.g.n;a++)for(let [u,b] of v.g.edges)if(u===a)counts[b]+=counts[a];ans=counts[v.to];}else ans=distance(v.g,v.blocked)[v.from][v.to];}
 else if(v.family==='bridge')ans=v.g.edges.filter(([a,b],i)=>!Number.isFinite(distance(v.g,-1,i)[a][b])).length;
 A(String(ans)===q.answer,q.id+' '+ans+' != '+q.answer);}
}
test('14 concepts, 352 timed questions and eight shared league sets',()=>{assert.equal(selectionLessons.length,5);assert.equal(tournamentLessons.length,5);assert.equal(networkLessons.length,4);assert.equal(questions.length,352);assert.equal(sets.length,8);assert.equal(new Set(questions.map(q=>q.id)).size,352);for(let s of sets)assert.equal(questions.filter(q=>q.setId===s.id).length,5);verify(questions);});
