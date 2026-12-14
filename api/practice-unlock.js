import {openPaperSession} from '../server/paper-session.js';
import {createHash,timingSafeEqual} from 'node:crypto';
// Best-effort per-instance throttling, not a distributed rate limiter.
const attempts=new Map();
const limit=8,windowMs=5*60*1000;
const digest=v=>createHash('sha256').update(v,'utf8').digest();
export function matchesPasscode(input,secret){
 return typeof input==='string'&&input.length<=256&&typeof secret==='string'&&!!secret&&timingSafeEqual(digest(input),digest(secret));
}
export default function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({ok:false});}
 const origin=req.headers.origin,host=req.headers.host;
 if(origin&&origin!=='https://'+host&&origin!=='http://'+host)return res.status(403).json({ok:false});
 const secret=process.env.PRACTICE_PASSCODE;
 if(!secret)return res.status(503).json({ok:false,message:'Practice access has not been configured.'});
 const now=Date.now();
 for(const [key,record] of attempts)if(record.until<=now)attempts.delete(key);
 const key=String(req.headers['x-vercel-forwarded-for']||req.socket?.remoteAddress||'unknown').slice(0,150);
 let record=attempts.get(key)||{count:0,until:now+windowMs};
 if(record.count>=limit)return res.status(429).json({ok:false,message:'Too many attempts. Try again in five minutes.'});
 let body=req.body;
 if(typeof body==='string'){try{body=JSON.parse(body)}catch{return res.status(400).json({ok:false});}}
 if(!matchesPasscode(body?.passcode,secret)){record.count++;if(attempts.size<10000||attempts.has(key))attempts.set(key,record);return res.status(401).json({ok:false,message:'Incorrect passcode.'});}
 attempts.delete(key);
 if(process.env.PYQ_DATABASE_URL){openPaperSession(res);return res.status(200).json({ok:true,archive:true});}
 // Return private reviewed question content only after a successful secret check.
 let questions;
 try{if(process.env.PRIVATE_REVIEWED_PYQS){questions=JSON.parse(process.env.PRIVATE_REVIEWED_PYQS);if(!Array.isArray(questions))throw Error('bad bank');}}catch{return res.status(503).json({ok:false,message:'Private question bank is temporarily unavailable.'});}
 return res.status(200).json(questions?{ok:true,questions}:{ok:true});
}
