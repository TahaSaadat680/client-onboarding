"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [showPw, setShowPw]     = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError("");
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.error) {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
    } else {
      router.push("/admin");
    }
  };

  return (
    <div className="lp-root">
      {/* Orbs */}
      <div className="lp-orb lp-orb-1" /><div className="lp-orb lp-orb-2" /><div className="lp-orb lp-orb-3" />

      {/* Left brand panel */}
      <div className="lp-brand-panel">
        <div className="lp-brand-content">
          <div className="lp-brand-logo">SK</div>
          <h1 className="lp-brand-title">SourceKode<br />Admin Portal</h1>
          <p className="lp-brand-sub">Monitor registrations, track application progress, and manage client approvals — all in one powerful dashboard.</p>

          <div className="lp-brand-stats">
            {[
              { val: 'Live',  label: 'Real-time data',     color: '#34d399' },
              { val: 'AI',    label: 'Powered analytics',  color: '#60a5fa' },
              { val: '100%',  label: 'Secure access',      color: '#a78bfa' },
            ].map(s => (
              <div key={s.label} className="lp-stat">
                <span className="lp-stat-val" style={{color:s.color}}>{s.val}</span>
                <span className="lp-stat-label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="lp-features">
            {[
              '📊 Analytics dashboard with live charts',
              '✅ One-click approve / reject clients',
              '📧 Auto-triggered approval emails',
              '🔒 Secure NextAuth authentication',
            ].map(f => (
              <div key={f} className="lp-feature">{f}</div>
            ))}
          </div>
        </div>
      </div>

      {/* Right login form */}
      <div className="lp-form-panel">
        <div className="lp-form-wrap glass animate-fade-up">
          {/* Header */}
          <div className="lp-form-header">
            <div className="lp-form-icon">🔐</div>
            <h2 className="lp-form-title">Admin Login</h2>
            <p className="lp-form-sub">Sign in to access the admin portal</p>
          </div>

          {error && (
            <div className="lp-error">
              <span>⚠️</span><span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="lp-form">
            <div className="lp-field">
              <label className="lp-label">Email Address</label>
              <div className="lp-input-wrap">
                <span className="lp-input-icon">✉️</span>
                <input
                  type="email"
                  placeholder="admin@sourcekode.com"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="lp-input"
                />
              </div>
            </div>

            <div className="lp-field">
              <label className="lp-label">Password</label>
              <div className="lp-input-wrap">
                <span className="lp-input-icon">🔑</span>
                <input
                  type={showPw ? "text" : "password"}
                  placeholder="••••••••••"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="lp-input"
                  style={{paddingRight:'48px'}}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="lp-pw-toggle"
                >
                  {showPw ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary lp-submit">
              {loading
                ? <><span className="lp-spinner" /> Signing in...</>
                : '→ Sign In to Dashboard'
              }
            </button>
          </form>

          <div className="lp-back">
            <Link href="/" className="btn-ghost" style={{fontSize:'14px'}}>← Return to Site</Link>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{__html:`
        .lp-root {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 100vh;
          background: var(--bg);
          color: var(--text-1);
          position: relative;
          overflow: hidden;
        }

        .lp-orb {
          position: fixed; border-radius: 50%;
          filter: blur(100px); pointer-events: none; z-index: 0;
        }
        .lp-orb-1 { width:500px;height:500px;background:rgba(59,130,246,0.08);top:-150px;left:-100px; }
        .lp-orb-2 { width:400px;height:400px;background:rgba(139,92,246,0.07);bottom:0;right:0; }
        .lp-orb-3 { width:300px;height:300px;background:rgba(16,185,129,0.04);top:50%;left:40%; }

        /* Brand panel */
        .lp-brand-panel {
          position: relative; z-index: 10;
          background: linear-gradient(160deg, rgba(59,130,246,0.06) 0%, rgba(139,92,246,0.05) 100%);
          border-right: 1px solid var(--border);
          display: flex; align-items: center; justify-content: center;
          padding: 60px 50px;
        }
        .lp-brand-content { max-width: 420px; }
        .lp-brand-logo {
          width: 56px; height: 56px; border-radius: 14px;
          background: linear-gradient(135deg, var(--accent), var(--accent-2));
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; font-weight: 900; letter-spacing: 0.05em;
          margin-bottom: 28px;
          box-shadow: 0 8px 24px rgba(59,130,246,0.3);
        }
        .lp-brand-title {
          font-size: clamp(1.8rem,3vw,2.5rem);
          font-weight: 900; line-height: 1.15;
          margin-bottom: 18px;
        }
        .lp-brand-sub {
          font-size: 15px; color: var(--text-2);
          line-height: 1.65; margin-bottom: 40px;
        }

        .lp-brand-stats {
          display: grid; grid-template-columns: repeat(3, 1fr);
          gap: 16px; margin-bottom: 36px;
          padding: 24px;
          background: rgba(255,255,255,0.02);
          border: 1px solid var(--border);
          border-radius: 14px;
        }
        .lp-stat { text-align: center; }
        .lp-stat-val   { display:block;font-size:1.5rem;font-weight:800;margin-bottom:4px; }
        .lp-stat-label { display:block;font-size:11px;color:var(--text-2);letter-spacing:0.03em; }

        .lp-features { display: flex; flex-direction: column; gap: 12px; }
        .lp-feature {
          font-size: 14px; color: var(--text-2);
          padding: 10px 14px;
          background: rgba(255,255,255,0.02);
          border: 1px solid var(--border);
          border-radius: 10px;
          line-height: 1.4;
        }

        /* Form panel */
        .lp-form-panel {
          position: relative; z-index: 10;
          display: flex; align-items: center; justify-content: center;
          padding: 40px 40px;
        }
        .lp-form-wrap {
          width: 100%; max-width: 440px;
          padding: 48px 40px;
        }
        .lp-form-header { text-align: center; margin-bottom: 32px; }
        .lp-form-icon   { font-size: 2.5rem; margin-bottom: 14px; }
        .lp-form-title  { font-size: 1.6rem; font-weight: 800; margin-bottom: 8px; }
        .lp-form-sub    { font-size: 14px; color: var(--text-2); }

        .lp-error {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 20px; padding: 14px 18px;
          background: rgba(239,68,68,0.08); border: 1px solid rgba(239,68,68,0.2);
          border-radius: 12px; color: #f87171; font-size: 14px;
        }

        .lp-form { display: flex; flex-direction: column; gap: 20px; }

        .lp-field { display: flex; flex-direction: column; gap: 8px; }
        .lp-label { font-size: 13px; font-weight: 600; color: var(--text-2); }

        .lp-input-wrap { position: relative; display: flex; align-items: center; }
        .lp-input-icon { position: absolute; left: 14px; font-size: 15px; pointer-events: none; }
        .lp-input {
          width: 100%;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          padding: 14px 16px 14px 44px;
          border-radius: 12px;
          color: var(--text-1);
          font-size: 15px; font-family: inherit;
          outline: none;
          transition: border-color 0.25s, background 0.25s;
        }
        .lp-input::placeholder { color: var(--text-3); }
        .lp-input:focus { border-color: rgba(59,130,246,0.5); background: rgba(59,130,246,0.04); }

        .lp-pw-toggle {
          position: absolute; right: 12px;
          background: none; border: none;
          cursor: pointer; font-size: 16px;
          color: var(--text-2);
          padding: 4px;
          transition: opacity 0.2s;
        }
        .lp-pw-toggle:hover { opacity: 0.7; }

        .lp-submit {
          width: 100%;
          padding: 15px;
          font-size: 15px;
          margin-top: 8px;
          display: flex; align-items: center; justify-content: center; gap: 8px;
        }

        .lp-spinner {
          width: 16px; height: 16px;
          border: 2px solid rgba(255,255,255,0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          display: inline-block;
        }

        .lp-back {
          display: flex; justify-content: center; margin-top: 20px;
          padding-top: 20px; border-top: 1px solid var(--border);
        }

        @media(max-width:900px) {
          .lp-root { grid-template-columns: 1fr; }
          .lp-brand-panel { display: none; }
          .lp-form-panel { padding: 40px 20px; }
        }
      `}} />
    </div>
  );
}
