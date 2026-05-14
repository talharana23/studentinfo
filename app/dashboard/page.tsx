"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

const BASE_URL = "https://api.gcuh-cms.cloud";

interface StudentUser {
  name?: string;
  email?: string;
  rollNo?: string;
  image?: string[];
  password?: string;
  mobile?: string;
  cnic?: string;
  department?: string;
  batch?: string;
  gender?: string;
  address?: string;
  fatherName?: string;
  campus?: string;
  [key: string]: unknown;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [rollNo, setRollNo] = useState("");
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState<StudentUser | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    const auth =
      sessionStorage.getItem("admin_session") ||
      localStorage.getItem("admin_session");
    if (!auth) router.push("/");
  }, [router]);

  async function searchUser() {
    if (!rollNo.trim()) return;
    setLoading(true);
    setError("");
    setUser(null);

    try {
      const email = `${rollNo.trim()}@student.gcuh.edu.pk`;
      const loginRes = await fetch(`${BASE_URL}/api/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: "00000000" }),
      });
      const loginData = await loginRes.json();

      if (!loginRes.ok || !loginData.token) {
        setError("No student found with this roll number.");
        return;
      }

      const res = await fetch(`${BASE_URL}/api/user/user-details`, {
        headers: { token: loginData.token },
      });
      const data = await res.json();
      setUser(data.userdetails);
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") searchUser();
  }

  function logout() {
    sessionStorage.clear();
    localStorage.removeItem("admin_session");
    router.push("/");
  }

  function copyValue(label: string, value: string) {
    navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 1800);
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:opsz,wght@9..40,300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body, .dash-root {
          font-family: 'DM Sans', sans-serif;
          background: #f5f3ef;
          color: #1a1714;
          min-height: 100dvh;
        }

        .dash-root {
          display: flex;
          flex-direction: column;
        }

        /* ── Topbar ── */
        .topbar {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(245,243,239,0.9);
          backdrop-filter: blur(14px);
          border-bottom: 1px solid #e2ddd8;
          padding: 0 20px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .topbar-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .topbar-icon {
          width: 32px;
          height: 32px;
          background: #1a1714;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .topbar-name {
          font-family: 'Instrument Serif', serif;
          font-size: 18px;
          color: #1a1714;
          letter-spacing: 0.01em;
        }

        .topbar-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .badge-admin {
          display: none;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #9c958e;
          background: #ede9e3;
          border: 1px solid #e2ddd8;
          padding: 4px 10px;
          border-radius: 20px;
        }

        @media (min-width: 480px) {
          .badge-admin { display: inline-block; }
        }

        .logout-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 7px 14px;
          background: #fff;
          border: 1.5px solid #e2ddd8;
          border-radius: 10px;
          font-size: 13.5px;
          font-weight: 500;
          color: #5c5650;
          cursor: pointer;
          transition: background 0.15s, border-color 0.15s, color 0.15s;
          white-space: nowrap;
        }

        .logout-btn:hover {
          background: #fdf0ef;
          border-color: rgba(192,57,43,0.2);
          color: #c0392b;
        }

        /* ── Main ── */
        .dash-main {
          flex: 1;
          padding: 28px 20px 60px;
          max-width: 900px;
          width: 100%;
          margin: 0 auto;
        }

        /* ── Search card ── */
        .search-card {
          background: #ffffff;
          border: 1px solid #e2ddd8;
          border-radius: 18px;
          padding: 24px;
          box-shadow: 0 2px 8px rgba(26,23,20,0.05);
          margin-bottom: 24px;
        }

        .search-label {
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #9c958e;
          margin-bottom: 12px;
        }

        .search-row {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .search-input-wrap {
          position: relative;
          flex: 1;
          min-width: 200px;
        }

        .search-icon {
          position: absolute;
          left: 13px;
          top: 50%;
          transform: translateY(-50%);
          color: #9c958e;
          pointer-events: none;
        }

        .search-input {
          width: 100%;
          padding: 12px 14px 12px 42px;
          background: #f5f3ef;
          border: 1.5px solid #e2ddd8;
          border-radius: 12px;
          font-size: 15px;
          color: #1a1714;
          font-family: 'DM Sans', sans-serif;
          transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
        }

        .search-input::placeholder { color: #b8b2aa; }

        .search-input:focus {
          outline: none;
          background: #fff;
          border-color: #c17b3b;
          box-shadow: 0 0 0 3px rgba(193,123,59,0.1);
        }

        .search-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 22px;
          background: #1a1714;
          color: #f5f3ef;
          border-radius: 12px;
          font-size: 14.5px;
          font-weight: 600;
          cursor: pointer;
          border: none;
          font-family: 'DM Sans', sans-serif;
          transition: background 0.15s, transform 0.15s;
          white-space: nowrap;
          flex-shrink: 0;
        }

        .search-btn:hover:not(:disabled) {
          background: #2d2520;
          transform: translateY(-1px);
        }

        .search-btn:disabled { opacity: 0.6; cursor: not-allowed; }

        .search-spinner {
          width: 14px; height: 14px;
          border: 2px solid rgba(245,243,239,0.3);
          border-top-color: #f5f3ef;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        .error-msg {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 14px;
          padding: 11px 14px;
          background: #fdf0ef;
          border: 1px solid rgba(192,57,43,0.15);
          border-radius: 10px;
          font-size: 13.5px;
          color: #c0392b;
          animation: fadeSlide 0.2s ease;
        }

        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(-4px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── Result card ── */
        .result-card {
          background: #ffffff;
          border: 1px solid #e2ddd8;
          border-radius: 18px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(26,23,20,0.05);
          animation: fadeSlide 0.3s ease;
        }

        .result-header {
          padding: 24px;
          border-bottom: 1px solid #f0ede8;
          display: flex;
          align-items: center;
          gap: 18px;
          flex-wrap: wrap;
        }

        .result-avatar {
          width: 72px;
          height: 72px;
          border-radius: 16px;
          object-fit: cover;
          background: #ede9e3;
          border: 2px solid #e2ddd8;
          flex-shrink: 0;
        }

        .result-avatar-fallback {
          width: 72px;
          height: 72px;
          border-radius: 16px;
          background: linear-gradient(135deg, #ede9e3 0%, #ddd8d0 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-family: 'Instrument Serif', serif;
          font-size: 28px;
          color: #9c958e;
        }

        .result-meta { flex: 1; min-width: 0; }

        .result-name {
          font-family: 'Instrument Serif', serif;
          font-size: 24px;
          color: #1a1714;
          line-height: 1.2;
          margin-bottom: 4px;
        }

        .result-email {
          font-size: 13.5px;
          color: #9c958e;
          margin-bottom: 6px;
          word-break: break-all;
        }

        .result-roll {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #f5f3ef;
          border: 1px solid #e2ddd8;
          border-radius: 20px;
          padding: 4px 12px;
          font-size: 12.5px;
          font-family: 'JetBrains Mono', monospace;
          color: #5c5650;
          font-weight: 500;
          letter-spacing: 0.02em;
        }

        .result-body { padding: 24px; }

        .section-label {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #b8b2aa;
          margin-bottom: 14px;
        }

        .info-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 10px;
          margin-bottom: 24px;
        }

        @media (min-width: 520px) {
          .info-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (min-width: 720px) {
          .info-grid { grid-template-columns: repeat(3, 1fr); }
        }

        .info-cell {
          background: #f5f3ef;
          border: 1px solid #ede9e3;
          border-radius: 12px;
          padding: 14px;
          position: relative;
          group: true;
          transition: border-color 0.15s;
        }

        .info-cell:hover { border-color: #c8c2ba; }

        .info-cell-label {
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          color: #9c958e;
          margin-bottom: 5px;
        }

        .info-cell-value {
          font-size: 14px;
          font-weight: 500;
          color: #1a1714;
          word-break: break-word;
          line-height: 1.4;
        }

        .info-cell-value.mono {
          font-family: 'JetBrains Mono', monospace;
          font-size: 13px;
          letter-spacing: 0.02em;
        }

        .info-cell-empty { color: #c8c2ba; font-weight: 400; }

        .copy-btn {
          position: absolute;
          top: 10px;
          right: 10px;
          width: 26px;
          height: 26px;
          border-radius: 7px;
          background: transparent;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #b8b2aa;
          opacity: 0;
          transition: opacity 0.15s, background 0.15s, color 0.15s;
        }

        .info-cell:hover .copy-btn { opacity: 1; }
        .copy-btn:hover { background: #ede9e3; color: #5c5650; }

        .copy-btn.copied { color: #2d7a5f; opacity: 1; }

        /* ── Raw toggle ── */
        .raw-toggle {
          border-top: 1px solid #f0ede8;
          padding: 0 24px;
        }

        .raw-summary {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 16px 0;
          cursor: pointer;
          font-size: 13.5px;
          font-weight: 500;
          color: #5c5650;
          user-select: none;
          list-style: none;
          transition: color 0.15s;
        }

        .raw-summary:hover { color: #1a1714; }

        .raw-pre {
          font-family: 'JetBrains Mono', monospace;
          font-size: 12px;
          background: #f5f3ef;
          border: 1px solid #e2ddd8;
          border-radius: 10px;
          padding: 16px;
          overflow-x: auto;
          color: #5c5650;
          line-height: 1.7;
          margin-bottom: 16px;
        }

        /* ── Empty state ── */
        .empty-state {
          text-align: center;
          padding: 60px 24px;
          color: #9c958e;
        }

        .empty-icon {
          width: 56px;
          height: 56px;
          background: #ede9e3;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          color: #b8b2aa;
        }

        .empty-title {
          font-family: 'Instrument Serif', serif;
          font-size: 20px;
          color: #5c5650;
          margin-bottom: 6px;
        }

        .empty-sub { font-size: 14px; }
      `}</style>

      <div className="dash-root">
        {/* Topbar */}
        <header className="topbar">
          <div className="topbar-brand">
            <div className="topbar-icon">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f5f3ef" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                <path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <span className="topbar-name">GCUH CMS</span>
          </div>

          <div className="topbar-right">
            <span className="badge-admin">Admin</span>
            <button className="logout-btn" onClick={logout}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Logout
            </button>
          </div>
        </header>

        {/* Main */}
        <main className="dash-main">
          {/* Search */}
          <div className="search-card">
            <p className="search-label">Student Lookup</p>
            <div className="search-row">
              <div className="search-input-wrap">
                <span className="search-icon">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                </span>
                <input
                  className="search-input"
                  placeholder="e.g. BSMTH-2026-001"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
              </div>
              <button className="search-btn" onClick={searchUser} disabled={loading || !rollNo.trim()}>
                {loading ? (
                  <><div className="search-spinner" /> Searching…</>
                ) : (
                  <>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                    </svg>
                    Search
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="error-msg">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{flexShrink:0}}>
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {error}
              </div>
            )}
          </div>

          {/* Result */}
          {user ? (
            <div className="result-card">
              {/* Header */}
              <div className="result-header">
                {user.image?.[0] ? (
                  <Image
                    src={`${BASE_URL}${user.image[0]}`}
                    width={72}
                    height={72}
                    alt={user.name || "Student"}
                    className="result-avatar"
                    unoptimized
                  />
                ) : (
                  <div className="result-avatar-fallback">
                    {user.name?.charAt(0)?.toUpperCase() || "?"}
                  </div>
                )}

                <div className="result-meta">
                  <h2 className="result-name">{user.name || "—"}</h2>
                  <p className="result-email">{user.email || "—"}</p>
                  {user.rollNo && (
                    <span className="result-roll">
                      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
                      </svg>
                      {user.rollNo}
                    </span>
                  )}
                </div>
              </div>

              {/* Body */}
              <div className="result-body">
                <p className="section-label">Student Information</p>
                <div className="info-grid">
                  {[
                    { label: "Password", value: user.password, mono: true },
                    { label: "Mobile", value: user.mobile, mono: true },
                    { label: "CNIC", value: user.cnic, mono: true },
                    { label: "Department", value: user.department },
                    { label: "Batch", value: user.batch },
                    { label: "Gender", value: user.gender },
                    { label: "Father's Name", value: user.fatherName },
                    { label: "Campus", value: user.campus },
                    { label: "Address", value: user.address },
                  ].map(({ label, value, mono }) => (
                    <div className="info-cell" key={label}>
                      <p className="info-cell-label">{label}</p>
                      <p className={`info-cell-value${mono ? " mono" : ""}${!value ? " info-cell-empty" : ""}`}>
                        {value || "Not provided"}
                      </p>
                      {value && (
                        <button
                          className={`copy-btn${copied === label ? " copied" : ""}`}
                          onClick={() => copyValue(label, String(value))}
                          title="Copy"
                        >
                          {copied === label ? (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="20 6 9 17 4 12"/>
                            </svg>
                          ) : (
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
                            </svg>
                          )}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Raw JSON */}
              <div className="raw-toggle">
                <details>
                  <summary className="raw-summary">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
                    </svg>
                    Raw JSON data
                  </summary>
                  <pre className="raw-pre">{JSON.stringify(user, null, 2)}</pre>
                </details>
              </div>
            </div>
          ) : !loading && (
            <div className="empty-state">
              <div className="empty-icon">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
              </div>
              <h3 className="empty-title">Search for a student</h3>
              <p className="empty-sub">Enter a roll number above to look up student details.</p>
            </div>
          )}
        </main>
      </div>
    </>
  );
}