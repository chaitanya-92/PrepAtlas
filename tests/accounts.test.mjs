import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import login from '../api/auth/google.js';
import callback from '../api/auth/google/callback.js';
import me from '../api/me.js';
import progress from '../api/progress.js';
import logout from '../api/auth/logout.js';

const site = 'https://prepatlas.vercel.app';
function response() {
  return {
    code: 200,
    headers: {},
    setHeader(k, v) {
      this.headers[k] = v;
    },
    status(n) {
      this.code = n;
      return this;
    },
    end() {},
    json(data) {
      this.data = data;
    },
    redirect(n, url) {
      this.code = n;
      this.location = url;
    },
  };
}
test('No dashboard identity for a guest, no reads or writes to somebody else’s progress', async () => {
  const guest = response();
  await me({ method: 'GET', headers: {} }, guest);
  assert.deepEqual(guest.data, { user: null });
  assert.match(guest.headers['Cache-Control'], /no-store/);
  for (const method of ['GET', 'PUT']) {
    const res = response();
    await progress({ method, headers: { 'x-account': 'somebody', 'x-prepatlas': '1', origin: site } }, res);
    assert.equal(res.code, 401);
  }
  for (const [handler, method] of [
    [progress, 'PUT'],
    [logout, 'POST'],
  ]) {
    const res = response();
    await handler({ method, headers: { origin: 'https://invalid.example', 'x-prepatlas': '1' } }, res);
    assert.equal(res.code, 403);
  }
});
test('Production sign-in uses a single Google callback, state, PKCE and nonce, rejects tampering and handles cancellation', async () => {
  Object.assign(process.env, {
    AUTH_SECRET: 'x'.repeat(40),
    GOOGLE_CLIENT_SECRET: 'sample-secret',
    GOOGLE_CLIENT_ID: 'sample-id',
    PREPATLAS_DATABASE_URL: 'test-only',
  });
  const r = response();
  await login({ method: 'GET', headers: { host: 'prepatlas.vercel.app' } }, r);
  const url = new URL(r.location);
  assert.equal(url.origin, 'https://accounts.google.com');
  assert.equal(url.searchParams.get('redirect_uri'), site + '/api/auth/google/callback');
  assert.equal(url.searchParams.get('scope'), 'openid email profile');
  assert.equal(url.searchParams.get('code_challenge_method'), 'S256');
  assert.ok(!r.location.includes('sample-secret'));
  const header = r.headers['Set-Cookie'];
  assert.match(header, /Secure; HttpOnly; SameSite=Lax/);
  const cookie = header.split(';')[0];
  const flow = JSON.parse(Buffer.from(cookie.split('=')[1].split('.')[0], 'base64url').toString());
  assert.equal(
    createHash('sha256').update(flow.verifier).digest('base64url'),
    url.searchParams.get('code_challenge'),
  );
  assert.equal(flow.nonce, url.searchParams.get('nonce'));
  for (const [sent, state, reason] of [
    [cookie, 'bad', 'expired'],
    [cookie + 'x', flow.state, 'expired'],
    [cookie, flow.state, 'cancelled'],
  ]) {
    const res = response();
    await callback(
      { method: 'GET', headers: { cookie: sent }, query: { state, error: 'access_denied' } },
      res,
    );
    assert.equal(res.location, '/?auth=' + reason);
    assert.match(res.headers['Set-Cookie'], /Max-Age=0/);
  }
});
