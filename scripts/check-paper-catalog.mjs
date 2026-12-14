// Check the deployed configuration in memory. Never print credentials, cookies, or paper content.
import unlock from '../api/practice-unlock.js';
import papers from '../api/practice-papers.js';

function response(){
 return {headers:{},setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},json(v){this.data=v;return this}};
}
async function check(){
 const session=response();
 unlock({method:'POST',headers:{},body:{passcode:process.env.PRACTICE_PASSCODE}},session);
 if(!session.data?.archive)throw Error('Private PYQ session configuration failed');
 const cookie=session.headers['Set-Cookie'].split(';')[0];
 async function read(query){
  const res=response();
  await papers({method:'GET',headers:{cookie},query},res);
  if(res.code!==200)throw Error('Private PYQ data check failed ('+res.code+')');
  if(Buffer.byteLength(JSON.stringify(res.data))>4400000)throw Error('Split the PYQ response into smaller pages');
  return res.data;
 }
 const {items,papers:catalog}=await read({});
 const ids=new Set(items.map(q=>q.id));
 if(!catalog.length||!ids.size||ids.size!==items.length)throw Error('Check PYQ catalog IDs');
 const years=new Set(catalog.map(p=>String(p.year)));
 for(const year of years){
  const rows=await read({year});
  for(const q of rows){
   if(!ids.delete(q.id)||q.paper.slice(0,4)!==year)throw Error('Inconsistent PYQ record');
  }
 }
 if(ids.size)throw Error('Incomplete PYQ archive');
 const {paper,page}=items[0];
 const source=await read({paper,page:String(page)});
 if(!source.image&&!source.body)throw Error('Missing PYQ source page');
 console.log('Checked private PYQ catalog and source access. Papers '+catalog.length+', questions '+items.length+', reviewed '+items.filter(x=>x.solved).length);
}
if(process.env.VERCEL_ENV==='production'&&process.env.PYQ_DATABASE_URL)await check();
