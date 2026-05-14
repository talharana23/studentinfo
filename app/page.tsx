"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 400)); // subtle UX delay

    if (username === "admin" && password === "Office#1234") {
      const session = { user: "admin", time: Date.now() };
      if (remember) {
        localStorage.setItem("admin_session", JSON.stringify(session));
      } else {
        sessionStorage.setItem("admin_session", JSON.stringify(session));
      }
      router.push("/dashboard");
    } else {
      setError("Invalid username or password. Please try again.");
    }
    setLoading(false);
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;400;500;600;700&display=swap');

        .login-root {
          min-height: 100dvh;
          display: grid;
          grid-template-columns: 1fr;
          background: #f5f3ef;
          font-family: 'DM Sans', sans-serif;
        }

        @media (min-width: 900px) {
          .login-root { grid-template-columns: 1fr 1fr; }
        }

        /* ── Left panel ── */
        .login-brand {
          display: none;
          flex-direction: column;
          justify-content: space-between;
          padding: 48px;
          background: #1a1714;
          color: #f5f3ef;
          position: relative;
          overflow: hidden;
        }

        @media (min-width: 900px) {
          .login-brand { display: flex; }
        }

        .brand-noise {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
          pointer-events: none;
        }

        .brand-orb {
          position: absolute;
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(193,123,59,0.25) 0%, transparent 70%);
          top: -80px;
          right: -80px;
          pointer-events: none;
        }

        .brand-orb-2 {
          position: absolute;
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(193,123,59,0.15) 0%, transparent 70%);
          bottom: 80px;
          left: -60px;
          pointer-events: none;
        }

        .brand-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          position: relative;
          z-index: 1;
        }

        .brand-icon {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: rgba(193,123,59,0.2);
          border: 1px solid rgba(193,123,59,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .brand-name {
          font-family: 'Instrument Serif', serif;
          font-size: 20px;
          letter-spacing: 0.01em;
        }

        .brand-tagline {
          font-size: 12px;
          color: rgba(245,243,239,0.4);
          letter-spacing: 0.06em;
          text-transform: uppercase;
          margin-top: 2px;
        }

        .brand-headline {
          position: relative;
          z-index: 1;
        }

        .brand-headline h2 {
          font-family: 'Instrument Serif', serif;
          font-size: clamp(36px, 4vw, 52px);
          line-height: 1.15;
          color: #f5f3ef;
          margin-bottom: 16px;
        }

        .brand-headline h2 em {
          color: #c17b3b;
          font-style: italic;
        }

        .brand-headline p {
          font-size: 15px;
          color: rgba(245,243,239,0.5);
          line-height: 1.7;
          max-width: 340px;
        }

        .brand-footer {
          position: relative;
          z-index: 1;
          font-size: 12px;
          color: rgba(245,243,239,0.25);
          letter-spacing: 0.04em;
        }

        /* ── Right / Form panel ── */
        .login-form-panel {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 40px 24px;
          background: #f5f3ef;
        }

        .login-card {
          width: 100%;
          max-width: 400px;
        }

        .login-mobile-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 40px;
        }

        @media (min-width: 900px) {
          .login-mobile-header { display: none; }
        }

        .mobile-icon {
          width: 36px;
          height: 36px;
          border-radius: 9px;
          background: #1a1714;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mobile-brand-text {
          font-family: 'Instrument Serif', serif;
          font-size: 18px;
          color: #1a1714;
        }

        .form-title {
          font-family: 'Instrument Serif', serif;
          font-size: 32px;
          color: #1a1714;
          line-height: 1.1;
          margin-bottom: 6px;
        }

        .form-subtitle {
          font-size: 14px;
          color: #9c958e;
          margin-bottom: 36px;
        }

        .field {
          margin-bottom: 20px;
        }

        .field-label {
          display: block;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #5c5650;
          margin-bottom: 8px;
        }

        .field-wrap {
          position: relative;
        }

        .field-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          color: #9c958e;
          pointer-events: none;
          transition: color 0.2s;
        }

        .field-wrap:focus-within .field-icon {
          color: #c17b3b;
        }

        .field-input {
          width: 100%;
          padding: 13px 14px 13px 44px;
          background: #ffffff;
          border: 1.5px solid #e2ddd8;
          border-radius: 12px;
          font-size: 15px;
          color: #1a1714;
          transition: border-color 0.2s, box-shadow 0.2s;
          -webkit-appearance: none;
        }

        .field-input::placeholder { color: #c2bcb6; }

        .field-input:focus {
          border-color: #c17b3b;
          box-shadow: 0 0 0 3px rgba(193,123,59,0.12);
        }

        .field-suffix {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          cursor: pointer;
          color: #9c958e;
          padding: 4px;
          border-radius: 6px;
          transition: color 0.2s;
        }

        .field-suffix:hover { color: #5c5650; }

        .row-between {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
        }

        .check-label {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          font-size: 14px;
          color: #5c5650;
          user-select: none;
        }

        .check-box {
          width: 18px;
          height: 18px;
          border-radius: 5px;
          border: 1.5px solid #c8c2ba;
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s, border-color 0.15s;
          flex-shrink: 0;
        }

        .check-box.checked {
          background: #c17b3b;
          border-color: #c17b3b;
        }

        .error-box {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          padding: 12px 14px;
          background: #fdf0ef;
          border: 1px solid rgba(192,57,43,0.15);
          border-radius: 10px;
          margin-bottom: 20px;
          font-size: 13.5px;
          color: #c0392b;
          animation: slideIn 0.2s ease;
        }

        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .submit-btn {
          width: 100%;
          padding: 14px;
          background: #1a1714;
          color: #f5f3ef;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, transform 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          letter-spacing: 0.01em;
        }

        .submit-btn:hover:not(:disabled) {
          background: #2d2520;
          transform: translateY(-1px);
        }

        .submit-btn:active:not(:disabled) { transform: translateY(0); }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(245,243,239,0.3);
          border-top-color: #f5f3ef;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .form-footer {
          margin-top: 32px;
          padding-top: 24px;
          border-top: 1px solid #e2ddd8;
          text-align: center;
          font-size: 12px;
          color: #9c958e;
          letter-spacing: 0.03em;
        }
      `}</style>

      <div className="login-root">
        {/* Brand Panel */}
        <div className="login-brand">
          <div className="brand-noise" />
          <div className="brand-orb" />
          <div className="brand-orb-2" />

          <div className="brand-logo">
            <div className="brand-icon">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c17b3b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <div>
              <div className="brand-name">GCUH</div>
              <div className="brand-tagline">Student CMS</div>
            </div>
          </div>

          <div className="brand-headline">
            <h2>Manage <em>student</em> records with ease.</h2>
            <p>A secure, unified portal for administrators to access, search, and review student information.</p>
          </div>

          <div className="brand-footer">© 2024 GCUH Administration · All rights reserved</div>
        </div>

        {/* Form Panel */}
        <div className="login-form-panel">
          <div className="login-card">

            {/* Mobile header */}
            <div className="login-mobile-header">
              <div className="mobile-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f5f3ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                  <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                </svg>
              </div>
              <span className="mobile-brand-text">GCUH Admin</span>
            </div>

            <h1 className="form-title">Welcome back</h1>
            <p className="form-subtitle">Sign in to access the admin dashboard.</p>

            <form onSubmit={handleLogin}>
              {/* Username */}
              <div className="field">
                <label className="field-label" htmlFor="username">Username</label>
                <div className="field-wrap">
                  <span className="field-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                    </svg>
                  </span>
                  <input
                    id="username"
                    className="field-input"
                    type="text"
                    placeholder="Enter your username"
                    value={username}
                    autoComplete="username"
                    onChange={(e) => setUsername(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="field">
                <label className="field-label" htmlFor="password">Password</label>
                <div className="field-wrap">
                  <span className="field-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </span>
                  <input
                    id="password"
                    className="field-input"
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••••"
                    value={password}
                    autoComplete="current-password"
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <button
                    type="button"
                    className="field-suffix"
                    onClick={() => setShowPass(!showPass)}
                    aria-label={showPass ? "Hide password" : "Show password"}
                  >
                    {showPass ? (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                        <line x1="1" y1="1" x2="23" y2="23"/>
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Remember me */}
              <div className="row-between">
                <label className="check-label">
                  <div
                    className={`check-box${remember ? " checked" : ""}`}
                    onClick={() => setRemember(!remember)}
                    role="checkbox"
                    aria-checked={remember}
                  >
                    {remember && (
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                    )}
                  </div>
                  Remember me
                </label>
              </div>

              {/* Error */}
              {error && (
                <div className="error-box">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0, marginTop:1}}>
                    <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {error}
                </div>
              )}

              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? (
                  <><div className="spinner" /> Authenticating…</>
                ) : (
                  <>Sign in
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
                    </svg>
                  </>
                )}
              </button>
            </form>

            <div className="form-footer">
              GCUH Student CMS · Secure Admin Access
            </div>
          </div>
        </div>
      </div>
    </>
  );
}