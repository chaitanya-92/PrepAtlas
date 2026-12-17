import { neon } from '@neondatabase/serverless';
import { createHash, randomBytes, createHmac, timingSafeEqual } from 'node:crypto';
import { createRemoteJWKSet, jwtVerify } from 'jose';

const site = 'https://prepatlas.vercel.app';
const callback = site + '/api/auth/google/callback';
const keys = createRemoteJWKSet(new URL('https://www.googleapis.com/oauth2/v3/certs'));
const sessionName = '__Host-pa_session';
const flowName = '__Host-pa_flow';
const token = () => randomBytes(32).toString('base64url');
const digest = (value) => createHash('sha256').update(value).digest('base64url');
const env = (name) => process.env[name]?.trim();
const client = () => env('GOOGLE_CLIENT_ID');
const cookie = (key, value, seconds) =>
  key + '=' + value + '; Path=/; Max-Age=' + seconds + '; Secure; HttpOnly; SameSite=Lax';
function read(req, key) {
  return (req.headers.cookie || '')
    .split(';')
    .map((x) => x.trim())
    .find((x) => x.startsWith(key + '='))
    ?.slice(key.length + 1);
}
function mac(body) {
  return createHmac('sha256', env('AUTH_SECRET')).update(body).digest('base64url');
}
function flow(req) {
  const [body, sig] = read(req, flowName)?.split('.') || [];
  if (
    !body ||
    !sig ||
    Buffer.byteLength(sig) !== 43 ||
    !timingSafeEqual(Buffer.from(mac(body)), Buffer.from(sig))
  )
    return;
  const data = JSON.parse(Buffer.from(body, 'base64url').toString());
  if (data.exp > Date.now() && data.state === req.query.state) return data;
}
export const db = () => neon(env('PREPATLAS_DATABASE_URL'));
export function endpoint(methods, fn) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('Referrer-Policy', 'no-referrer');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (!methods.includes(req.method)) return res.status(405).end();
    if (req.method !== 'GET' && (req.headers.origin !== site || req.headers['x-prepatlas'] !== '1'))
      return res.status(403).end();
    try {
      return await fn(req, res);
    } catch {
      return res.status(503).json({ error: 'Service unavailable. Please retry.' });
    }
  };
}
export async function currentUser(req) {
  const id = read(req, sessionName);
  if (!id || !/^[\w-]{43}$/.test(id)) return null;
  const [user] = await db()`SELECT m.id, m.display_name AS name,m.email,m.picture
    FROM prepatlas_accounts.sessions s JOIN prepatlas_accounts.members m ON m.id=s.owner
    WHERE s.digest=${digest(id)} AND s.expires_at>now()`;
  return user || null;
}
export function start(req, res) {
  if (req.headers.host !== new URL(site).host) return res.redirect(302, site + '/api/auth/google');
  if (
    !client() ||
    !env('GOOGLE_CLIENT_SECRET') ||
    !env('PREPATLAS_DATABASE_URL') ||
    !env('AUTH_SECRET') ||
    env('AUTH_SECRET').length < 32
  )
    return res.redirect(302, '/?auth=configuration');
  const state = token(),
    nonce = token(),
    verifier = token();
  const body = Buffer.from(JSON.stringify({ state, nonce, verifier, exp: Date.now() + 600000 })).toString(
    'base64url',
  );
  res.setHeader('Set-Cookie', cookie(flowName, body + '.' + mac(body), 600));
  const params = new URLSearchParams({
    client_id: client(),
    redirect_uri: callback,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    nonce,
    code_challenge: digest(verifier),
    code_challenge_method: 'S256',
    prompt: 'select_account',
  });
  return res.redirect(302, 'https://accounts.google.com/o/oauth2/v2/auth?' + params);
}
export async function complete(req, res) {
  const clear = cookie(flowName, '', 0);
  res.setHeader('Set-Cookie', clear);
  const fail = (reason) => res.redirect(303, '/?auth=' + reason);
  let stage = 'expired';
  try {
    const data = flow(req);
    if (!data) return fail(stage);
    if (req.query.error || typeof req.query.code !== 'string') return fail('cancelled');
    stage = 'google';
    const exchange = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      signal: AbortSignal.timeout(10000),
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: req.query.code,
        client_id: client(),
        client_secret: env('GOOGLE_CLIENT_SECRET'),
        redirect_uri: callback,
        code_verifier: data.verifier,
      }),
    });
    if (!exchange.ok) return fail(stage);
    const { id_token } = await exchange.json();
    const { payload: p } = await jwtVerify(id_token, keys, {
      issuer: ['https://accounts.google.com', 'accounts.google.com'],
      audience: client(),
      algorithms: ['RS256'],
      requiredClaims: ['exp', 'iat', 'sub', 'nonce'],
    });
    if (
      !p.sub ||
      !p.email ||
      p.email_verified !== true ||
      p.nonce !== data.nonce ||
      (p.azp && p.azp !== client())
    )
      return fail(stage);
    stage = 'storage';
    const sql = db(),
      session = token();
    const picture = /^https:\/\/([a-z0-9-]+\.)*googleusercontent\.com\//i.test(p.picture || '')
      ? p.picture
      : '';
    await sql.transaction([
      sql`DELETE FROM prepatlas_accounts.sessions WHERE expires_at<=now() OR digest=${digest(read(req, sessionName) || '')}`,
      sql`WITH member AS (
        INSERT INTO prepatlas_accounts.members (google_sub,email,display_name,picture)
        VALUES(${p.sub},${p.email},${p.name || p.email},${picture})
        ON CONFLICT (google_sub) DO UPDATE SET email=excluded.email,display_name=excluded.display_name,picture=excluded.picture,last_login=now()
        RETURNING id)
        INSERT INTO prepatlas_accounts.sessions (digest,owner,expires_at)
        SELECT ${digest(session)},id,now()+interval '30 days' FROM member`,
    ]);
    res.setHeader('Set-Cookie', [clear, cookie(sessionName, session, 2592000)]);
    return res.redirect(303, '/');
  } catch {
    return fail(stage);
  }
}
export async function logout(req, res) {
  const id = read(req, sessionName);
  if (id) await db()`DELETE FROM prepatlas_accounts.sessions WHERE digest=${digest(id)}`;
  res.setHeader('Set-Cookie', [cookie(sessionName, '', 0), cookie(flowName, '', 0)]);
  res.status(204).end();
}
