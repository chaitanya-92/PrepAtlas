import test from 'node:test';
import assert from 'node:assert/strict';
import {neonConfig} from '@neondatabase/serverless';
import papers from '../api/practice-papers.js';

async function call(query,method='GET'){
 const res={headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(v){this.data=v;return this}};
 await papers({method,query,headers:{}},res);
 return res;
}

test('anonymous visitors can read the catalog, a year and a source page without a session',async()=>{
 const oldURL=process.env.PYQ_DATABASE_URL,oldFetch=neonConfig.fetchFunction;
 try{
  process.env.PYQ_DATABASE_URL='postgresql://reader:fixture@db.example.com/test';
  const table=(name,value)=>{
   const json=typeof value==='object';
   return {fields:[{name,dataTypeID:json?3802:25}],rows:[[json?JSON.stringify(value):value]]};
  };
  const paper={id:'2025-s1'},item={id:'q1'};
  neonConfig.fetchFunction=async(_,options)=>{
   const body=JSON.parse(options.body);
   const data=body.queries?{results:[table('metadata',paper),table('id','q1')]}:
    body.query.includes('prepatlas.pages')?table('body','Page one'):table('item',item);
   return Response.json(data);
  };
  for(const [query,expected] of [
   [{},{papers:[paper],items:[item]}],
   [{year:'2025'},[item]],
   [{paper:'2025-s1',page:'1'},{body:'Page one'}]
  ]){
   const res=await call(query);
   assert.equal(res.code,200);
   assert.deepEqual(res.data,expected);
   assert.equal(res.headers['Set-Cookie'],undefined);
   assert.match(res.headers['Cache-Control'],/^public/);
  }
  for(const method of ['POST','PATCH','DELETE'])assert.equal((await call({},method)).code,405);
  for(const query of [{year:'2024/05'},{paper:'2023-s1',page:'-2'},{paper:'x',page:'1'}]){
   assert.equal((await call(query)).code,400);
  }
  delete process.env.PYQ_DATABASE_URL;
  const missing=await call({});
  assert.equal(missing.code,503);
  assert.match(missing.headers['Cache-Control'],/no-store/);
 }finally{
  neonConfig.fetchFunction=oldFetch;
  if(oldURL===undefined)delete process.env.PYQ_DATABASE_URL;
  else process.env.PYQ_DATABASE_URL=oldURL;
 }
});
