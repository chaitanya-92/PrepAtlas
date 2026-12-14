import {createHmac,timingSafeEqual} from 'node:crypto';

const name='__Secure-prepatlas-papers';
const lifetime=12*60*60;
function sign(expires) {
  return createHmac('sha256',process.env.PYQ_DATABASE_URL)
    .update('practice-v1/'+expires+'/'+process.env.PRACTICE_PASSCODE).digest('hex');
}
export function openPaperSession(res) {
  const expires=Math.floor(Date.now()/1000)+lifetime;
  res.setHeader('Set-Cookie',name+'='+expires+'.'+sign(expires)+'; Path=/api; Max-Age='+lifetime+'; HttpOnly; Secure; SameSite=Strict');
}
export function hasPaperSession(req) {
  if(!process.env.PYQ_DATABASE_URL||!process.env.PRACTICE_PASSCODE)return false;
  const cookie=(req.headers.cookie||'').split(/;\s*/).find(s=>s.startsWith(name+'='));
  const parts=cookie?.slice(name.length+1).match(/^(\d{10})\.([a-f0-9]{64})$/);
  if(!parts||Number(parts[1])<=Date.now()/1000)return false;
  return timingSafeEqual(Buffer.from(parts[2]),Buffer.from(sign(parts[1])));
}
