import test from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import unlock from '../api/practice-unlock.js';
import papers from '../api/practice-papers.js';
import {hasPaperSession} from '../server/paper-session.js';

function response(){
 return {headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(v){this.data=v;return this}};
}
test('private catalog and scans require the same valid, unexpired practice session',async()=>{
 const previous={...process.env};
 try{
  process.env.PRACTICE_PASSCODE='fixture';
  process.env.PYQ_DATABASE_URL='fake';
  const post=passcode=>{
   const res=response();
   unlock({method:'POST',body:{passcode},headers:{host:'example.org',origin:'https://example.org'},socket:{remoteAddress:'fixture-local'}},res);
   return res;
  };
  assert.equal(post('wrong').headers['Set-Cookie'],undefined);
  const ok=post('fixture');
  assert.deepEqual(ok.data,{ok:true,archive:true});
  const header=ok.headers['Set-Cookie'];
  assert.match(header,/HttpOnly; Secure; SameSite=Strict/);
  const cookie=header.split(';')[0];
  assert.ok(hasPaperSession({headers:{cookie}}));
  const expired='1000000000';
  const sig=createHmac('sha256','fake').update('practice-v1/'+expired+'/fixture').digest('hex');
  for(const invalid of ['',cookie+'x',cookie.split('=')[0]+'='+expired+'.'+sig]){
   for(const query of [{},{year:'2023'},{paper:'2023-s1',page:'2'}]){
    const res=response();
    await papers({method:'GET',headers:{cookie:invalid},query},res);
    assert.equal(res.code,401);
    assert.match(res.headers['Cache-Control'],/no-store/);
   }
  }
  for(const query of [{year:'2024/05'},{paper:'2023-s1',page:'-2'},{paper:'x',page:'1'}]){
   const res=response();
   await papers({method:'GET',headers:{cookie},query},res);
   assert.equal(res.code,400);
  }
  process.env.PRACTICE_PASSCODE='new-fixture';
  assert.equal(hasPaperSession({headers:{cookie}}),false);
 }finally{process.env=previous}
});
