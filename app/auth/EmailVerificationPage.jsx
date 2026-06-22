import React from 'react';
import { MailCheck } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import { resendVerificationEmail } from '../services/authService';

const RESEND_COOLDOWN = 45; // seconds

export default function EmailVerificationPage({ email, onNavigate }) {
  const [cooldown, setCooldown] = React.useState(RESEND_COOLDOWN);
  const [resending, setResending] = React.useState(false);

  React.useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const handleResend = async () => {
    if (cooldown > 0 || resending) return;
    setResending(true);
    try {
      await resendVerificationEmail({ email });
      setCooldown(RESEND_COOLDOWN);
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout onLogoClick={() => onNavigate?.('home')}>
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            width: 72, height: 72, borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(96,165,250,0.18), rgba(45,212,191,0.14))',
            border: '1px solid rgba(96,165,250,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 22px',
            animation: 'authCardIn 0.6s cubic-bezier(0.34,1.4,0.64,1) 0.1s both',
          }}
        >
          <MailCheck size={30} color="#7DBFFF" />
        </div>

        <h1 className="auth-heading">Verify Your Email</h1>
        <p className="auth-subheading">
          We've sent a verification link to{' '}
          {email ? <strong style={{ color: 'rgba(255,255,255,0.78)' }}>{email}</strong> : 'your email address'}.
          <br />
          Please verify your account before signing in.
        </p>

        <button
          type="button"
          className="auth-btn-primary"
          disabled={cooldown > 0 || resending}
          onClick={handleResend}
        >
          {resending ? 'Resending…' : cooldown > 0 ? `Resend Email (${cooldown}s)` : 'Resend Email'}
        </button>

        <p className="auth-footer" style={{ marginTop: 18 }}>
          Wrong email?{' '}
          <button type="button" className="auth-link" onClick={() => onNavigate?.('sign-up')}>Start over</button>
        </p>

        {/* Dev-only shortcut so the flow can be demoed without a real inbox.
            Remove once Supabase email verification redirects are live. */}
        <button
          type="button"
          className="auth-link"
          style={{ marginTop: 8, fontSize: 12, color: 'rgba(255,255,255,0.3)' }}
          onClick={() => onNavigate?.('success')}
        >
          I've verified — continue
        </button>
      </div>
    </AuthLayout>
  );
}
