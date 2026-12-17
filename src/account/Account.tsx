import { createContext, useContext, useState, useSyncExternalStore } from 'react';
import { Cloud, CloudOff, LogOut, UserRound } from 'lucide-react';
import { flush, signOut, subscribe, getStatus, type User } from './sync';

export const AccountContext = createContext<User | null>(null);
export function Account() {
  const user = useContext(AccountContext);
  const status = useSyncExternalStore(subscribe, getStatus);
  const [failed, setFailed] = useState(false);
  if (!user) return null;
  return (
    <details
      className="pa-account"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false;
      }}
    >
      <summary aria-label="My account" title={user.name + ' · ' + status}>
        {user.picture ? (
          <img src={user.picture} referrerPolicy="no-referrer" alt="" />
        ) : (
          <UserRound size={19} />
        )}
        <i data-off={status !== 'Saved'} />
      </summary>
      <div tabIndex={-1}>
        <strong>{user.name}</strong>
        <small>{user.email}</small>
        <span role="status">
          {status === 'Saved' ? <Cloud size={16} /> : <CloudOff size={16} />}
          {status === 'Saved' ? 'Progress saved' : status}
        </span>
        {status === 'Saved on device' && (
          <button className="secondary" onClick={() => void flush()}>
            Retry sync
          </button>
        )}
        <button className="secondary" onClick={() => void signOut().catch(() => setFailed(true))}>
          <LogOut size={16} />
          Sign out
        </button>
        {failed && <small role="alert">Sign out failed. Check your connection and retry.</small>}
      </div>
    </details>
  );
}
