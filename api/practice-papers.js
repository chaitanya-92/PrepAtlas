import {neon} from '@neondatabase/serverless';

export default async function handler(req,res){
  res.setHeader('Cache-Control','private, no-store');
  res.setHeader('X-Content-Type-Options','nosniff');
  if(req.method!=='GET')return res.status(405).json({error:'GET required'});
  // All responses are read-only paper data. No request cookies or profile inputs.
  function send(data){
    res.setHeader('Cache-Control','public, max-age=60, s-maxage=900, stale-while-revalidate=3600');
    return res.status(200).json(data);
  }
  const {paper,page,year}=req.query;
  try{
    if(!process.env.PYQ_DATABASE_URL)return res.status(503).json({error:'Past papers are temporarily unavailable.'});
    const sql=neon(process.env.PYQ_DATABASE_URL);
    if(paper!==undefined||page!==undefined){
      if(typeof paper!=='string'||!/^20\d\d-s\d{1,2}$/.test(paper)||typeof page!=='string'||!/^\d{1,3}$/.test(page))
        return res.status(400).json({error:'Invalid page.'});
      const [row]=await sql`SELECT body, replace(encode(jpeg,'base64'),chr(10),'') AS image
        FROM prepatlas.pages WHERE paper=${paper} AND page=${Number(page)}`;
      return row?send(row):res.status(404).json({error:'Page unavailable.'});
    }
    // A year at a time keeps full-text responses small. Never preload page scans.
    if(year!==undefined){
      if(typeof year!=='string'||!/^20\d\d$/.test(year))return res.status(400).json({error:'Invalid year.'});
      const rows=await sql`SELECT original || coalesce(review,'{}'::jsonb) ||
        jsonb_build_object('chapter',chapter,'topic',topic) AS item
        FROM prepatlas.questions WHERE left(paper,4)=${year}
        ORDER BY paper,page,(original->>'number')::int,id`;
      return send(rows.map(r=>r.item));
    }
    // The practice selector needs counts and scored questions only.
    const [papers,items]=await sql.transaction([
      sql`SELECT metadata FROM prepatlas.papers ORDER BY id`,
      sql`SELECT id,paper,chapter,topic,(original->>'number')::int AS number,page,review->'also' AS also,
        CASE WHEN coalesce(review->>'status',original->>'status')='solved-review'
          THEN original || coalesce(review,'{}'::jsonb) END AS solved
        FROM prepatlas.questions ORDER BY paper,page,(original->>'number')::int,id`
    ],{readOnly:true});
    if(!items.length)throw Error('No papers loaded');
    return send({papers:papers.map(p=>p.metadata),items});
  }catch{
    return res.status(503).json({error:'Past papers are temporarily unavailable.'});
  }
}
