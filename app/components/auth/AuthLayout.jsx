import React from 'react';

// ============================================================================
// AuthLayout
// The shared shell every auth screen renders inside. Mirrors Medicle's
// existing design language: dark canvas, blue→teal gradient accents,
// Inter typeface, glassmorphism card, generous whitespace.
// ============================================================================
export default function AuthLayout({ children, eyebrow, onLogoClick }) {
  return (
    <div className="auth-shell" style={{ fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

        @keyframes authFadeIn   { from { opacity: 0; } to { opacity: 1; } }
        @keyframes authCardIn   { from { opacity: 0; transform: scale(0.98) translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes authFieldUp  { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }

        .auth-shell {
          min-height: 100vh;
          width: 100%;
          background: #050608;
          background-image:
            radial-gradient(ellipse 60% 50% at 20% 0%, rgba(96,165,250,0.14), transparent 60%),
            radial-gradient(ellipse 50% 45% at 100% 100%, rgba(45,212,191,0.10), transparent 60%);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 32px 20px;
          animation: authFadeIn 0.5s ease both;
        }

        .auth-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-bottom: 28px;
          cursor: pointer;
          background: none;
          border: none;
          padding: 0;
        }
        .auth-logo span {
          font-size: 19px;
          font-weight: 700;
          letter-spacing: -0.01em;
          background: linear-gradient(90deg, #60A5FA, #2DD4BF);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        .auth-card {
          width: 100%;
          max-width: 480px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(28px) saturate(160%);
          -webkit-backdrop-filter: blur(28px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.10);
          border-radius: 24px;
          padding: 40px 36px;
          box-shadow: 0 24px 64px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06);
          animation: authCardIn 0.55s cubic-bezier(0.25,0.46,0.45,0.94) 0.08s both;
        }
        @media (max-width: 480px) {
          .auth-card { padding: 32px 22px; border-radius: 20px; }
        }

        .auth-eyebrow {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: rgba(96,165,250,0.85);
          text-align: center;
          margin-bottom: 10px;
        }

        .auth-heading {
          font-size: 28px;
          font-weight: 700;
          letter-spacing: -0.02em;
          color: rgba(255,255,255,0.96);
          text-align: center;
          margin-bottom: 8px;
        }

        .auth-subheading {
          font-size: 14.5px;
          font-weight: 400;
          color: rgba(255,255,255,0.5);
          text-align: center;
          line-height: 1.6;
          margin-bottom: 28px;
        }

        /* ── Form primitives shared by every auth page ── */
        .auth-field { margin-bottom: 18px; animation: authFieldUp 0.5s cubic-bezier(0.25,0.46,0.45,0.94) both; }
        .auth-label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: rgba(255,255,255,0.7);
          margin-bottom: 7px;
        }
        .auth-input-wrap { position: relative; }
        .auth-input {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 12px;
          padding: 13px 14px;
          font-size: 14.5px;
          color: rgba(255,255,255,0.94);
          font-family: inherit;
          transition: border-color 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
          outline: none;
        }
        .auth-input.has-icon-right { padding-right: 42px; }
        .auth-input::placeholder { color: rgba(255,255,255,0.32); }
        .auth-input:focus {
          background: rgba(255,255,255,0.07);
          border-color: rgba(96,165,250,0.55);
          box-shadow: 0 0 0 4px rgba(96,165,250,0.12);
        }
        .auth-input.is-error { border-color: rgba(248,113,113,0.6); }
        .auth-input.is-success { border-color: rgba(74,222,128,0.55); }

        .auth-input-icon-btn {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: rgba(255,255,255,0.45);
          cursor: pointer;
          padding: 6px;
          display: flex;
          border-radius: 8px;
          transition: color 0.2s ease, background 0.2s ease;
        }
        .auth-input-icon-btn:hover { color: rgba(255,255,255,0.85); background: rgba(255,255,255,0.06); }

        .auth-hint { font-size: 12.5px; margin-top: 6px; display: flex; align-items: center; gap: 6px; }
        .auth-hint.is-error { color: rgba(248,113,113,0.9); }
        .auth-hint.is-success { color: rgba(74,222,128,0.9); }
        .auth-hint.is-muted { color: rgba(255,255,255,0.4); }

        .auth-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 22px; }

        .auth-checkbox-label {
          display: flex; align-items: center; gap: 9px;
          font-size: 13.5px; color: rgba(255,255,255,0.62);
          cursor: pointer; user-select: none;
        }
        .auth-checkbox {
          appearance: none; -webkit-appearance: none;
          width: 17px; height: 17px;
          border-radius: 5px;
          border: 1.5px solid rgba(255,255,255,0.28);
          background: rgba(255,255,255,0.04);
          cursor: pointer;
          display: grid; place-content: center;
          transition: background 0.2s ease, border-color 0.2s ease;
          flex-shrink: 0;
        }
        .auth-checkbox:checked {
          background: linear-gradient(135deg, #60A5FA, #2DD4BF);
          border-color: transparent;
        }
        .auth-checkbox:checked::after {
          content: '';
          width: 5px; height: 9px;
          border: solid #0a0a0a;
          border-width: 0 2px 2px 0;
          transform: rotate(45deg) translate(-1px, -1px);
        }

        .auth-link {
          font-size: 13.5px;
          font-weight: 500;
          color: rgba(125,191,255,0.9);
          text-decoration: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          font-family: inherit;
          transition: color 0.2s ease;
        }
        .auth-link:hover { color: #7DBFFF; text-decoration: underline; }

        .auth-btn-primary {
          width: 100%;
          padding: 14px 20px;
          border-radius: 12px;
          border: none;
          font-size: 14.5px;
          font-weight: 600;
          font-family: inherit;
          color: #0a0a0a;
          background: linear-gradient(135deg, #ffffff, #e8edf2);
          cursor: pointer;
          display: flex; align-items: center; justify-content: center; gap: 8px;
          transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.25s ease, opacity 0.2s ease;
          box-shadow: 0 8px 24px rgba(255,255,255,0.08);
        }
        .auth-btn-primary:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(255,255,255,0.14); }
        .auth-btn-primary:active:not(:disabled) { transform: translateY(0); }
        .auth-btn-primary:disabled { opacity: 0.55; cursor: not-allowed; }

        .auth-btn-secondary {
          width: 100%;
          padding: 13px 20px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.14);
          font-size: 14px;
          font-weight: 500;
          font-family: inherit;
          color: rgba(255,255,255,0.55);
          background: rgba(255,255,255,0.03);
          cursor: not-allowed;
          display: flex; align-items: center; justify-content: center; gap: 9px;
          position: relative;
        }

        .auth-coming-soon {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: rgba(96,165,250,0.9);
          background: rgba(96,165,250,0.14);
          border: 1px solid rgba(96,165,250,0.25);
          padding: 2px 7px;
          border-radius: 100px;
        }

        .auth-divider {
          display: flex; align-items: center; gap: 14px;
          margin: 24px 0;
        }
        .auth-divider::before, .auth-divider::after {
          content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.1);
        }
        .auth-divider span { font-size: 11.5px; font-weight: 500; letter-spacing: 0.08em; color: rgba(255,255,255,0.35); }

        .auth-footer {
          text-align: center;
          margin-top: 26px;
          font-size: 13.5px;
          color: rgba(255,255,255,0.45);
        }

        .auth-error-banner {
          background: rgba(248,113,113,0.1);
          border: 1px solid rgba(248,113,113,0.25);
          color: rgba(254,202,202,0.95);
          font-size: 13px;
          border-radius: 10px;
          padding: 11px 14px;
          margin-bottom: 18px;
          display: flex; align-items: flex-start; gap: 8px;
          animation: authFieldUp 0.3s ease both;
        }
      `}</style>

      <div style={{ width: '100%', maxWidth: 480 }}>
        <button className="auth-logo" onClick={onLogoClick} aria-label="Back to Medicle home">
          <span>medicle</span>
        </button>

        <div className="auth-card">
          {eyebrow && <div className="auth-eyebrow">{eyebrow}</div>}
          {children}
        </div>
      </div>
    </div>
  );
}
