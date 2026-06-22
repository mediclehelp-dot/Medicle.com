import React from 'react';
import { Eye, EyeOff, Mail, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import { signIn, AuthError } from '../services/authService';

export default function LoginPage({ onNavigate, onAuthSuccess }) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [rememberMe, setRememberMe] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);

  const canSubmit = email.trim().length > 0 && password.length > 0 && !loading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    try {
      const user = await signIn({ email, password, rememberMe });
      console.log(user);
      onAuthSuccess?.(user);
      onNavigate?.('home');
    } catch (err) {
      setError(err instanceof AuthError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout eyebrow="Welcome back" onLogoClick={() => onNavigate?.('home')}>
      <h1 className="auth-heading">Sign in to Medicle</h1>
      <p className="auth-subheading">Reason like a clinician. Pick up right where you left off.</p>

      {error && (
        <div className="auth-error-banner">
          <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="auth-field" style={{ animationDelay: '0.02s' }}>
          <label className="auth-label" htmlFor="email">Email Address</label>
          <div className="auth-input-wrap">
            <input
              id="email"
              className="auth-input has-icon-right"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <span className="auth-input-icon-btn" style={{ pointerEvents: 'none' }}>
              <Mail size={15} />
            </span>
          </div>
        </div>

        <div className="auth-field" style={{ animationDelay: '0.06s' }}>
          <label className="auth-label" htmlFor="password">Password</label>
          <div className="auth-input-wrap">
            <input
              id="password"
              className="auth-input has-icon-right"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="auth-input-icon-btn"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        <div className="auth-row" style={{ marginTop: 4 }}>
          <label className="auth-checkbox-label">
            <input
              type="checkbox"
              className="auth-checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
            />
            Remember me
          </label>
          <button type="button" className="auth-link" onClick={() => onNavigate?.('forgot-password')}>
            Forgot password?
          </button>
        </div>

        <button type="submit" className="auth-btn-primary" disabled={!canSubmit}>
          {loading ? 'Signing in…' : 'Sign In'}
          {!loading && <ArrowRight size={16} />}
        </button>
      </form>

      <div className="auth-divider"><span>OR</span></div>

      <button type="button" className="auth-btn-secondary" disabled>
        <GoogleGlyph />
        Continue with Google
        <span className="auth-coming-soon" style={{ position: 'absolute', right: 12 }}>Coming Soon</span>
      </button>

      <p className="auth-footer">
        Don't have an account?{' '}
        <button type="button" className="auth-link" onClick={() => onNavigate?.('sign-up')}>Create an Account</button>
      </p>
    </AuthLayout>
  );
}

function GoogleGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.1 0 5.8 1.1 8 3l5.7-5.7C34.6 6.1 29.6 4 24 4c-7.5 0-14 4.1-17.7 10.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.3 35.5 26.8 36 24 36c-5.3 0-9.6-3.3-11.3-7.9l-6.5 5C9.9 39.7 16.4 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.2 5.5l6.3 5.3C39.9 36.6 44 31 44 24c0-1.3-.1-2.7-.4-3.5z"/>
    </svg>
  );
}
