// app/reset-password/page.jsx
//
// Where a user lands after clicking a password-reset email link, via the
// redirect chain: email link -> app/auth/callback/route.js -> here.
// By this point Supabase has already established a session (the callback
// route exchanged the one-time code for it), so this page just needs to
// collect and save a new password.
//
// This is a real App Router route, not part of the old single-file
// currentPage/navigateTo system — navigation here uses next/navigation's
// useRouter, since there's no in-memory router to call into.

'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { Lock, ArrowRight, AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import PasswordStrengthMeter from '../components/auth/PasswordStrengthMeter';
import { updatePassword, AuthError } from '../services/authService';
import { isPasswordValid } from '../utils/validators';

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [showPassword, setShowPassword] = React.useState(false);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const [done, setDone] = React.useState(false);

  const passwordsMatch = confirmPassword.length === 0 || confirmPassword === password;
  const canSubmit = isPasswordValid(password) && password === confirmPassword && !loading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSubmit) return;
    setLoading(true);
    setError(null);
    try {
      await updatePassword({ password });
      setDone(true);
      setTimeout(() => router.push('/login'), 2000);
    } catch (err) {
      setError(err instanceof AuthError ? err.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout eyebrow="Account recovery" onLogoClick={() => router.push('/')}>
      <h1 className="auth-heading">Set a new password</h1>
      <p className="auth-subheading">Choose a new password for your account.</p>

      {error && (
        <div className="auth-error-banner">
          <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{error}</span>
        </div>
      )}

      {done ? (
        <div
          style={{
            textAlign: 'center',
            padding: '20px 12px',
            background: 'rgba(74,222,128,0.08)',
            border: '1px solid rgba(74,222,128,0.22)',
            borderRadius: 14,
            animation: 'authFieldUp 0.4s ease both',
          }}
        >
          <CheckCircle2 size={28} color="#4ADE80" style={{ margin: '0 auto 10px' }} />
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)', fontWeight: 500, marginBottom: 4 }}>
            Password updated
          </p>
          <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', lineHeight: 1.6 }}>
            Redirecting you to sign in…
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="auth-field" style={{ animationDelay: '0.02s' }}>
            <label className="auth-label" htmlFor="newPassword">New Password</label>
            <div className="auth-input-wrap">
              <input
                id="newPassword"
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

          <div className="auth-field" style={{ animationDelay: '0.06s' }}>
            <label className="auth-label" htmlFor="confirmNewPassword">Confirm New Password</label>
            <div className="auth-input-wrap">
              <input
                id="confirmNewPassword"
                className={`auth-input has-icon-right ${!passwordsMatch ? 'is-error' : confirmPassword ? 'is-success' : ''}`}
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <span className="auth-input-icon-btn" style={{ pointerEvents: 'none' }}>
                <Lock size={15} />
              </span>
            </div>
            {!passwordsMatch && <p className="auth-hint is-error">Passwords don't match</p>}
          </div>

          <button type="submit" className="auth-btn-primary" disabled={!canSubmit}>
            {loading ? 'Updating…' : 'Update Password'}
            {!loading && <ArrowRight size={16} />}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}