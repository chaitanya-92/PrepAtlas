import { gzipSync, gunzipSync, strFromU8, strToU8 } from 'fflate';
import { profiles, profileKey } from '../content/profile-sessions.mjs';
import { checkpointKey } from '../content/session-checkpoint.mjs';
import { decodeProfile } from '../content/profile-storage.mjs';

export type User = { id: string; name: string; email: string; picture: string };
type Entry = { revision: string; previous: string | null; payload: string | null };
type Index = { slot: string; revision: string };
const pending = new Set<string>();
let owner = '',
  prefix = '',
  scheduled = 0,
  writer: Promise<void> | undefined,
  stopped = false;
let status = 'Saved',
  conflict = '',
  clockOnly = false;
const listeners = new Set<() => void>();
export const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};
export const getStatus = () => status;
function report(next: string) {
  status = next;
  listeners.forEach((f) => f());
}
export function scoped(key: string) {
  return prefix + key;
}
export function activeAccount() {
  return owner;
}
const valid = (key: string) =>
  /^prepatlas\.(active-profile|v1(\.profile\.(mock|extra|revision|sandbox))?|(session\.v1|calc-practice|daily-training|vocab-practice)\.(main|mock|extra|revision|sandbox))$/.test(
    key,
  ) ||
  /^private-pyq-v1:(main|mock|extra|revision|sandbox):progress$/.test(key) ||
  key.startsWith('["private-pyq-v1:');
const cache = new Map<string, { revision: string; raw: string | null }>();
function pack(raw: string | null) {
  if (raw === null) return null;
  const bytes = gzipSync(strToU8(raw), { level: 3 });
  let binary = '';
  for (let i = 0; i < bytes.length; i += 16384)
    binary += String.fromCharCode(...bytes.subarray(i, i + 16384));
  return btoa(binary);
}
function unpack(payload: string | null) {
  if (payload === null) return null;
  return strFromU8(gunzipSync(Uint8Array.from(atob(payload), (c) => c.charCodeAt(0))));
}
function read(slot: string): Entry | undefined {
  const raw = localStorage.getItem(scoped(slot));
  return raw ? JSON.parse(raw) : undefined;
}
function write(slot: string, entry: Entry) {
  localStorage.setItem(scoped(slot), JSON.stringify(entry));
}
function getItem(slot: string) {
  if (!owner || !valid(slot)) return localStorage.getItem(scoped(slot));
  const entry = read(slot);
  if (!entry) return null;
  const hit = cache.get(slot);
  if (hit?.revision === entry.revision) return hit.raw;
  const raw = unpack(entry.payload);
  cache.set(slot, { revision: entry.revision, raw });
  return raw;
}
function change(slot: string, raw: string | null) {
  if (!owner || !valid(slot)) {
    if (raw === null) localStorage.removeItem(scoped(slot));
    else localStorage.setItem(scoped(slot), raw);
    return;
  }
  if (stopped || conflict) throw Error('This workspace is no longer active');
  const current = getItem(slot);
  if (raw === current) return;
  // Timer ticks must not take ownership from a user resuming on a second device.
  // Local clock samples retain the last cloud revision until a real edit.
  if (raw && current && slot.startsWith('prepatlas.session.v1.')) {
    const content = (snapshot: string) => {
      const { savedAt, elapsed, times, ...rest } = JSON.parse(snapshot);
      return JSON.stringify(rest);
    };
    if (content(current) === content(raw)) {
      const entry = read(slot)!;
      write(slot, { ...entry, payload: pack(raw) });
      cache.set(slot, { revision: entry.revision, raw });
      return;
    }
  }
  // Keep study-clock ticks local between periodic uploads. Any answer,
  // navigation or note change moves the upload forward immediately.
  const ticking = !!(
    raw &&
    current &&
    slot.startsWith('prepatlas.v1') &&
    JSON.stringify(JSON.parse(raw).study) !== JSON.stringify(JSON.parse(current).study)
  );
  const last = read(slot),
    revision = crypto.randomUUID();
  const entry = { previous: last?.previous ?? null, revision, payload: pack(raw) };
  write(slot, entry);
  cache.set(slot, { revision, raw });
  pending.add(slot);
  report('Saving…');
  if (scheduled && clockOnly && !ticking) {
    window.clearTimeout(scheduled);
    scheduled = 0;
  }
  if (!scheduled) {
    clockOnly = ticking;
    scheduled = window.setTimeout(
      () => {
        scheduled = 0;
        void flush();
      },
      ticking ? 30000 : 450,
    );
  }
}
export const storage = {
  getItem,
  setItem: (key: string, raw: string) => change(key, raw),
  removeItem: (key: string) => change(key, null),
};
async function api(path = '', body?: string) {
  const r = await fetch('/api/progress' + path, {
    method: body ? 'PUT' : 'GET',
    body,
    cache: 'no-store',
    headers: { 'X-Account': owner, 'X-PrepAtlas': '1', 'Content-Type': 'application/json' },
    keepalive: !!body && body.length < 48000,
    signal: AbortSignal.timeout(16000),
  });
  if (r.status === 401) {
    stopped = true;
    location.replace('/');
    throw Error('Session ended');
  }
  if (r.status === 409) throw Error('conflict');
  if (!r.ok) throw Error('Connection failed');
  return r.json();
}
function halt(slot: string) {
  conflict = slot;
  report('Save conflict');
}
async function send() {
  while (pending.size && !stopped && !conflict) {
    const slot = [...pending][0],
      entry = read(slot);
    if (!entry || entry.revision === entry.previous) {
      pending.delete(slot);
      continue;
    }
    try {
      await api('', JSON.stringify({ slot, ...entry }));
      const now = read(slot);
      if (!now) break;
      // Edits can arrive while a request is in flight. Rebase only our own queue.
      write(slot, { ...now, previous: entry.revision });
      if (now.revision === entry.revision) pending.delete(slot);
    } catch (e) {
      if (e instanceof Error && e.message === 'conflict') {
        halt(slot);
        return;
      }
      report('Saved on device');
      return;
    }
  }
  if (!conflict && !pending.size) report('Saved');
}
export async function flush() {
  if (!writer)
    writer = send().finally(() => {
      writer = undefined;
    });
  await writer;
  return !pending.size && !conflict;
}
export function downloadLocal() {
  const data = Object.fromEntries(keys().map((slot) => [slot, getItem(slot)]));
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
  a.download = 'PrepAtlas-device-backup.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}
function keys() {
  return Object.keys(localStorage)
    .filter((k) => k.startsWith(prefix))
    .map((k) => k.slice(prefix.length))
    .filter(valid);
}
export function useRemote() {
  if (!conflict) return;
  downloadLocal();
  stopped = true;
  localStorage.removeItem(scoped(conflict));
  location.reload();
}
// Import only answer records after explicit consent. Large original scans
// and source archives remain local and never enter the sync queue.
const oldAnswers = new Map<string, string>();
function oldPapers() {
  if (typeof indexedDB === 'undefined' || localStorage.getItem('pa.legacy.claimed')) return;
  return new Promise<void>((resolve) => {
    const open = indexedDB.open('prepatlas-private-pyq', 1);
    open.onupgradeneeded = () => open.result.createObjectStore('local');
    open.onerror = open.onblocked = () => resolve();
    open.onsuccess = () => {
      const db = open.result;
      const tx = db.transaction('local', 'readonly');
      tx.oncomplete = tx.onabort = () => {
        db.close();
        resolve();
      };
      for (const p of profiles) {
        const key = 'private-pyq-v1:' + p.id + ':progress';
        const req = tx.objectStore('local').get(key);
        req.onsuccess = () => {
          const data = req.result;
          if (data && ['answers', 'approved', 'chapters'].some((k) => Object.keys(data[k] || {}).length))
            oldAnswers.set(key, JSON.stringify(data));
        };
      }
    };
  });
}
function oldSlots(id: string) {
  const extra = ['calc-practice', 'vocab-practice', 'daily-training'].map(
    (k) => 'prepatlas.' + k + '.' + id,
  );
  const drafts = Object.keys(localStorage).filter((k) =>
    k.startsWith('["private-pyq-v1:' + id + '","exam",'),
  );
  return [profileKey(id), checkpointKey(id), 'private-pyq-v1:' + id + ':progress', ...extra, ...drafts];
}
export function legacyProfiles() {
  if (!owner || localStorage.getItem('pa.legacy.claimed')) return [];
  return profiles.filter((p) => {
    if (read(profileKey(p.id))) return false;
    if (
      oldSlots(p.id)
        .slice(1)
        .some((slot) => oldAnswers.has(slot) || !!localStorage.getItem(slot))
    )
      return true;
    const raw = localStorage.getItem(profileKey(p.id));
    if (!raw) return false;
    try {
      const data = decodeProfile(raw);
      return (
        !!localStorage.getItem(checkpointKey(p.id)) ||
        [
          'attempts',
          'notes',
          'completed',
          'cetHistory',
          'study',
          'tasks',
          'recall',
          'revisions',
          'bookPractice',
          'dailyRevision',
          'drillProgress',
          'archivedSessions',
          'readingAnnotations',
          'dailyRecall',
          'mockExposure',
          'benchmarkPapers',
        ].some((k) => Object.keys(data[k] || {}).length)
      );
    } catch {
      return false;
    }
  });
}
export function importLegacy() {
  for (const p of legacyProfiles())
    for (const slot of oldSlots(p.id)) {
      const raw = oldAnswers.get(slot) ?? localStorage.getItem(slot);
      if (raw && !read(slot)) change(slot, raw);
    }
  localStorage.setItem('pa.legacy.claimed', '1');
}
export async function connect(user: User) {
  owner = user.id;
  prefix = 'pa.' + owner + '.';
  const [manifest] = await Promise.all([api() as Promise<Index[]>, oldPapers()]);
  const versions = new Map(manifest.map((row) => [row.slot, row.revision]));
  for (const slot of keys()) {
    const entry = read(slot)!;
    if (entry.revision === versions.get(slot)) {
      if (entry.revision !== entry.previous) write(slot, { ...entry, previous: entry.revision });
    } else if (entry.revision !== entry.previous) {
      if (entry.previous !== (versions.get(slot) ?? null)) {
        halt(slot);
        return;
      }
      pending.add(slot);
    }
  }
  await Promise.all(
    manifest.map(async ({ slot, revision }) => {
      if (!valid(slot) || pending.has(slot) || read(slot)?.revision === revision) return;
      const record = await api('?slot=' + encodeURIComponent(slot));
      const raw = unpack(record.payload);
      if (slot.startsWith('prepatlas.v1')) decodeProfile(raw);
      write(slot, { ...record, previous: record.revision });
    }),
  );
  if (pending.size) void flush();
  window.addEventListener('online', () => void flush());
  window.addEventListener('pagehide', () => void flush());
  const check = async () => {
    try {
      const res = await fetch('/api/me', { cache: 'no-store' });
      if (res.ok && (await res.json()).user?.id !== owner) {
        stopped = true;
        location.replace('/');
        return;
      }
      if (pending.size) await flush();
    } catch {
      /* Device saves remain queued until the network returns. */
    }
  };
  window.addEventListener('pageshow', (e) => {
    if (e.persisted) void check();
  });
  window.addEventListener('storage', (e) => {
    if (e.key === 'pa.logout') {
      stopped = true;
      location.replace('/');
    }
    if (e.key?.startsWith(prefix) && valid(e.key.slice(prefix.length))) {
      stopped = true;
      report('Open in another tab');
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) void flush();
    else void check();
  });
  window.setInterval(() => {
    if (!document.hidden && !stopped) void check();
  }, 60000);
}
export async function signOut() {
  if (
    !(await flush()) &&
    !window.confirm('Some changes are only saved on this device. Sign out and sync on your next visit?')
  )
    return;
  const r = await fetch('/api/auth/logout', { method: 'POST', headers: { 'X-PrepAtlas': '1' } });
  if (!r.ok) throw Error('Unable to sign out');
  stopped = true;
  localStorage.setItem('pa.logout', crypto.randomUUID());
  location.replace('/');
}
