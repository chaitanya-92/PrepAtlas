import { endpoint, db, currentUser } from '../server/auth.js';
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
export default endpoint(['GET', 'PUT'], async (req, res) => {
  const user = await currentUser(req);
  if (!user || req.headers['x-account'] !== user.id) return res.status(401).end();
  const sql = db();
  if (req.method === 'GET') {
    const { slot } = req.query;
    if (slot === undefined)
      return res.json(
        await sql`SELECT slot,revision FROM prepatlas_accounts.progress WHERE owner=${user.id}`,
      );
    if (typeof slot !== 'string') return res.status(400).end();
    const [row] =
      await sql`SELECT revision,payload FROM prepatlas_accounts.progress WHERE owner=${user.id} AND slot=${slot}`;
    return row ? res.json(row) : res.status(404).end();
  }
  const { slot, previous, revision, payload } = req.body || {};
  if (
    typeof slot !== 'string' ||
    !slot ||
    Buffer.byteLength(slot) > 800 ||
    !uuid.test(revision) ||
    typeof revision !== 'string' ||
    (previous !== null && (!uuid.test(previous) || typeof previous !== 'string')) ||
    (payload !== null && (typeof payload !== 'string' || Buffer.byteLength(payload) > 3800000))
  )
    return res.status(400).end();
  // The client supplies a unique operation ID, so retrying a lost response is safe.
  const rows = await sql`INSERT INTO prepatlas_accounts.progress AS current (owner,slot,revision,payload)
    VALUES(${user.id},${slot},${revision},${payload})
    ON CONFLICT(owner,slot) DO UPDATE SET revision=excluded.revision,payload=excluded.payload,updated_at=now()
    WHERE current.revision=${previous}::uuid OR current.revision=excluded.revision
    RETURNING revision`;
  return rows.length ? res.json(rows[0]) : res.status(409).end();
});
