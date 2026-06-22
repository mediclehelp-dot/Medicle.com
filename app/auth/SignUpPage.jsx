import React from 'react';
import { Eye, EyeOff, Mail, User, ArrowRight, AlertCircle, Check, X } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import UsernameField from '../components/auth/UsernameField';
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter';
import { signUp, AuthError } from '../services/authService';
import {
  isPasswordValid,
  validateUsernameFormat,
  validateEmailFormat,
} from '../utils/validators';
export default function SignUpPage({ onNavigate, onAuthSuccess }) {
  const [fullName, setFullName] = React.useState('');
  const [username, setUsername] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [agreed, setAgreed] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [touched, setTouched] = React.useState(false);

  const passwordsMatch = confirmPassword.length === 0 || confirmPassword === password;
  const usernameFormatOk = validateUsernameFormat(username).valid;

  const canSubmit =
    fullName.trim().length > 1 &&
    usernameFormatOk &&
    validateEmailFormat(email) &&
    isPasswordValid(password) &&
    password === confirmPassword &&
    agreed &&
    !loading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched(true);
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    try {
      const user = await signUp({ fullName, username, email, password });
      onAuthSuccess?.(user);
      onNavigate?.('verify-email', { email });
    } catch (err) {
      setError(err instanceof AuthError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout eyebrow="Join Medicle" onLogoClick={() => onNavigate?.('home')}>
      <h1 className="auth-heading">Create your account</h1>
      <p className="auth-subheading">Start building clinical reasoning skills today.</p>

      {error && (
        <div className="auth-error-banner">
          <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="auth-field" style={{ animationDelay: '0.02s' }}>
          <label className="auth-label" htmlFor="fullName">Full Name</label>
          <div className="auth-input-wrap">
            <input
              id="fullName"
              className="auth-input has-icon-right"
              type="text"
              placeholder="Jane Doe"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
            <span className="auth-input-icon-btn" style={{ pointerEvents: 'none' }}><User size={15} /></span>
          </div>
        </div>

        <UsernameField value={username} onChange={setUsername} />

        <div className="auth-field" style={{ animationDelay: '0.1s' }}>
          <label className="auth-label" htmlFor="signupEmail">Email Address</label>
          <div className="auth-input-wrap">
            <input
              id="signupEmail"
              className="auth-input has-icon-right"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <span className="auth-input-icon-btn" style={{ pointerEvents: 'none' }}><Mail size={15} /></span>
          </div>
        </div>

        <div className="auth-field" style={{ animationDelay: '0.14s' }}>
          <label className="auth-label" htmlFor="signupPassword">Password</label>
          <div className="auth-input-wrap">
            <input
              id="signupPassword"
              className="auth-input has-icon-right"
              type={showPassword ? 'text' : 'password'}
              placeholder="Create a strong password"
              autoComplete="new-password"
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
          <PasswordStrengthMeter password={password} />
        </div>

        <div className="auth-field" style={{ animationDelay: '0.18s' }}>
          <label className="auth-label" htmlFor="confirmPassword">Confirm Password</label>
          <div className="auth-input-wrap">
            <input
              id="confirmPassword"
              className={`auth-input has-icon-right ${!passwordsMatch ? 'is-error' : confirmPassword ? 'is-success' : ''}`}
              type={showPassword ? 'text' : 'password'}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <span className="auth-input-icon-btn" style={{ pointerEvents: 'none' }}>
              {confirmPassword && (passwordsMatch ? <Check size={15} color="#4ADE80" /> : <X size={15} color="#F87171" />)}
            </span>
          </div>
          {!passwordsMatch && <p className="auth-hint is-error"><X size={12} /> Passwords don't match</p>}
        </div>

        <div className="auth-field" style={{ marginBottom: 22, animationDelay: '0.22s' }}>
          <label className="auth-checkbox-label" style={{ alignItems: 'flex-start' }}>
            <input
              type="checkbox"
              className="auth-checkbox"
              style={{ marginTop: 2 }}
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
            />
            <span>I agree to the <a className="auth-link" href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a> and <a className="auth-link" href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a>.</span>
          </label>
        </div>

        <button type="submit" className="auth-btn-primary" disabled={!canSubmit}>
          {loading ? 'Creating account…' : 'Create Account'}
          {!loading && <ArrowRight size={16} />}
        </button>

        {touched && !canSubmit && !loading && (
          <p className="auth-hint is-muted" style={{ marginTop: 12, textAlign: 'center', justifyContent: 'center' }}>
            Fill in all fields and meet password requirements to continue.
          </p>
        )}
      </form>

      <p className="auth-footer">
        Already have an account?{' '}
        <button type="button" className="auth-link" onClick={() => onNavigate?.('login')}>Sign In</button>
      </p>
    </AuthLayout>
  );
}
