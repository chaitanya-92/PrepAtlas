import { lazy, Suspense, useSyncExternalStore, useState } from 'react';
import { AccountContext } from './Account';
import {
  connect,
  importLegacy,
  legacyProfiles,
  useRemote,
  subscribe,
  getStatus,
  signOut,
  type User,
} from './sync';
import { Landing } from './Landing';
import './entry.css';

const Workspace = lazy(() => import('../app/App').then((m) => ({ default: m.App })));
const errors: Record<string, string> = {
  configuration: 'Sign-in settings are incomplete. Please try again later.',
  google: 'Google could not verify this sign-in. Please try again.',
  storage: 'Your workspace could not be opened. Please try again.',
  expired: 'This sign-in link has expired. Start again from the top bar.',
  cancelled: 'Sign-in was cancelled. You can try again at any time.',
};
const local =
  ['localhost', '127.0.0.1', '[::1]', 'tauri.localhost'].includes(location.hostname) ||
  location.protocol === 'tauri:';
export async function startApp() {
  if (local) return <WorkspaceView />;
  const reason = new URLSearchParams(location.search).get('auth');
  if (reason) history.replaceState(null, '', '/');
  let user: User | null = null;
  try {
    const r = await fetch('/api/me', { cache: 'no-store', signal: AbortSignal.timeout(12000) });
    if (!r.ok) throw Error();
    user = (await r.json()).user;
    if (!user) return <Landing error={reason ? errors[reason] || errors.expired : ''} />;
    await connect(user);
    return <SignedIn user={user} />;
  } catch {
    return (
      <Notice title="We couldn’t load your workspace.">
        <p>Check your connection and try again. Your saved work has been left in place.</p>
        <button onClick={() => location.reload()}>Try again</button>
        {user && <button onClick={() => void signOut()}>Sign out</button>}
      </Notice>
    );
  }
}
function WorkspaceView() {
  return (
    <Suspense fallback={<Loading />}>
      <Workspace />
    </Suspense>
  );
}
export function Loading() {
  return (
    <div className="pa-loading" role="status">
      <img src="/prepatlas.svg" alt="" />
      Opening PrepAtlas…
    </div>
  );
}
function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="pa-notice">
      <section>
        <img src="/prepatlas.svg" alt="PrepAtlas" />
        <h1>{title}</h1>
        {children}
      </section>
    </main>
  );
}
function SignedIn({ user }: { user: User }) {
  const status = useSyncExternalStore(subscribe, getStatus);
  const [legacy, setLegacy] = useState(legacyProfiles);
  const [failed, setFailed] = useState(false);
  if (status === 'Open in another tab')
    return (
      <Notice title="Progress changed in another tab">
        <p>Close the other tab and reload to continue with its latest saves.</p>
        <button onClick={() => location.reload()}>Reload</button>
      </Notice>
    );
  if (status === 'Save conflict')
    return (
      <Notice title="Another device saved a different version">
        <p>
          To avoid overwriting either version, download the work from this device before opening the cloud
          version.
        </p>
        <button onClick={useRemote}>Back up this device and reload</button>
        <button onClick={() => void signOut()}>Sign out</button>
      </Notice>
    );
  if (legacy.length)
    return (
      <Notice title="Bring your previous work with you?">
        <p>
          This browser has saved work for {legacy.map((p) => p.name).join(', ')}. Only import it if it
          belongs to you.
        </p>
        <p>
          Signed in as <strong>{user.email}</strong>
        </p>
        <button
          onClick={() => {
            try {
              importLegacy();
              setLegacy([]);
            } catch {
              setFailed(true);
            }
          }}
        >
          Import my progress
        </button>
        <button onClick={() => setLegacy([])}>Keep it separate</button>
        {failed && <p role="alert">Import failed. Your original files are still on this device.</p>}
      </Notice>
    );
  return (
    <AccountContext.Provider value={user}>
      <WorkspaceView />
    </AccountContext.Provider>
  );
}
