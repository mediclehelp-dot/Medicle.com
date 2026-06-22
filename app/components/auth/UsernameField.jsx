import React from 'react';
import { Check, X, Loader2 } from 'lucide-react';
import { validateUsernameFormat } from '../../utils/validators';

// status: 'idle' | 'checking' | 'available' | 'taken' | 'invalid'
export default function UsernameField({ value, onChange }) {
  const [status, setStatus] = React.useState('idle');
  const [reason, setReason] = React.useState(null);
  const debounceRef = React.useRef(null);
  const requestIdRef = React.useRef(0);

  React.useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!value) {
      setStatus('idle');
      setReason(null);
      return;
    }

    const format = validateUsernameFormat(value);
    if (!format.valid) {
      setStatus('invalid');
      setReason(format.reason);
      return;
    }

    setStatus('checking');
    setReason(null);
    const thisRequest = ++requestIdRef.current;

    debounceRef.current = setTimeout(() => {
  if (requestIdRef.current !== thisRequest) return;

  // Temporary until backend/Supabase is connected.
  // Assume every valid username is available.
  setStatus("available");
}, 400);

    return () => clearTimeout(debounceRef.current);
  }, [value]);

  const inputClass =
    status === 'available' ? 'is-success' : status === 'taken' || status === 'invalid' ? 'is-error' : '';

  return (
    <div className="auth-field" style={{ animationDelay: '0.08s' }}>
      <label className="auth-label" htmlFor="username">Username</label>
      <div className="auth-input-wrap">
        <input
          id="username"
          className={`auth-input has-icon-right ${inputClass}`}
          type="text"
          placeholder="janedoe"
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/\s/g, ''))}
          maxLength={20}
        />
        <span className="auth-input-icon-btn" style={{ cursor: 'default', pointerEvents: 'none' }}>
          {status === 'checking' && <Loader2 size={15} className="auth-spin" />}
          {status === 'available' && <Check size={15} color="#4ADE80" />}
          {(status === 'taken' || status === 'invalid') && <X size={15} color="#F87171" />}
        </span>
      </div>

      {status === 'available' && <p className="auth-hint is-success"><Check size={12} /> Username available</p>}
      {status === 'taken' && <p className="auth-hint is-error"><X size={12} /> Username already taken</p>}
      {status === 'invalid' && <p className="auth-hint is-error"><X size={12} /> {reason}</p>}
      {status === 'idle' && <p className="auth-hint is-muted">4–20 characters · letters, numbers, underscores</p>}
      {status === 'checking' && <p className="auth-hint is-muted">Checking availability…</p>}

      <style>{`
        .auth-spin { animation: authSpin 0.8s linear infinite; }
        @keyframes authSpin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
