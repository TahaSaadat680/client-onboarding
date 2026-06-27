"use client";
import { useState } from 'react';
import Link from 'next/link';

const STATUS_CONFIG = {
  Approved: { color: '#34d399', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.25)', icon: '✓', label: 'Approved', desc: 'Your application has been approved! Check your email for next steps.' },
  Rejected: { color: '#f87171', bg: 'rgba(239,68,68,0.1)',  border: 'rgba(239,68,68,0.25)',  icon: '✕', label: 'Rejected', desc: 'Unfortunately your application was not approved at this time.' },
  Pending:  { color: '#fbbf24', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)', icon: '⏳', label: 'Under Review', desc: 'Your application is currently being reviewed by our team.' },
};

export default function StatusPage() {
  const [email, setEmail]   = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError]   = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true); setError(''); setResult(null);
    try {
      const res  = await fetch(`/api/status?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Error fetching status');
      setResult(data.client);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const cfg = result ? (STATUS_CONFIG[result.status] || STATUS_CONFIG.Pending) : null;

  return (
    <div className="sp-root">
      <div className="sp-orb sp-orb-1" /><div className="sp-orb sp-orb-2" />

      {/* Nav */}
      <nav className="sp-nav">
        <Link href="/" className="sp-brand">
          <div className="sp-logo">SK</div>
          <span>SourceKode</span>
        </Link>
        <Link href="/register" className="btn-primary" style={{padding:'9px 20px',fontSize:'14px'}}>
          Register Now
        </Link>
      </nav>

      <div className="sp-body">
        {/* Header */}
        <div className="sp-header animate-fade-up">
          <p className="sp-tag">APPLICATION TRACKER</p>
          <h1 className="sp-title">Track Your <span className="text-gradient">Application</span></h1>
          <p className="sp-sub">Enter your registered email address to check the current status of your onboarding application.</p>
        </div>

        {/* Search card */}
        <div className="sp-search-card glass animate-fade-up delay-100">
          <div className="sp-search-icon">🔍</div>
          <h2 className="sp-search-title">Look Up Application</h2>

          <form onSubmit={handleSearch} className="sp-form">
            <div className="sp-input-wrap">
              <span className="sp-input-icon">✉️</span>
              <input
                type="email"
                placeholder="yourname@company.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="sp-input"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary sp-search-btn">
              {loading
                ? <><span className="sp-spinner" /> Searching...</>
                : <><span>Search</span> →</>
              }
            </button>
          </form>

          {error && (
            <div className="sp-error">
              <span>⚠️</span>
              <span>{error}</span>
            </div>
          )}
        </div>

        {/* Result card */}
        {result && cfg && (
          <div className="sp-result glass animate-fade-up">

            {/* Status hero */}
            <div className="sp-status-hero" style={{background: cfg.bg, borderColor: cfg.border}}>
              <div className="sp-status-badge" style={{color: cfg.color, borderColor: cfg.border}}>
                <span className="sp-status-icon" style={{background:`${cfg.color}20`}}>{cfg.icon}</span>
                <div>
                  <p className="sp-status-label" style={{color: cfg.color}}>{cfg.label}</p>
                  <p className="sp-status-desc">{cfg.desc}</p>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="sp-details">
              <h3 className="sp-details-title">Application Details</h3>
              <div className="sp-details-grid">
                {[
                  { label:'Applicant Name', val: result.fullName,  icon:'👤' },
                  { label:'Email Address',  val: result.email,     icon:'✉️' },
                  { label:'Company',        val: result.company,   icon:'🏢' },
                  { label:'Service',        val: result.service,   icon:'🛠️' },
                  { label:'Country',        val: result.country,   icon:'🌍' },
                  { label:'Submitted On',   val: new Date(result.createdAt).toLocaleDateString('en-GB', {day:'numeric',month:'long',year:'numeric'}), icon:'📅' },
                ].map(d => (
                  <div key={d.label} className="sp-detail-item">
                    <span className="sp-detail-icon">{d.icon}</span>
                    <div>
                      <p className="sp-detail-label">{d.label}</p>
                      <p className="sp-detail-val">{d.val || '—'}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="sp-timeline">
              <h3 className="sp-details-title">Process Timeline</h3>
              <div className="sp-timeline-steps">
                {[
                  { label:'Application Received', done: true },
                  { label:'AI Processing Complete', done: true },
                  { label:'Admin Review', done: result.status !== 'Pending' },
                  { label:'Decision Made', done: result.status === 'Approved' || result.status === 'Rejected' },
                ].map((t, i) => (
                  <div key={t.label} className="sp-timeline-step">
                    <div className={`sp-tl-dot ${t.done ? 'done' : ''}`} style={t.done ? {background: cfg.color, borderColor: cfg.color} : {}}>
                      {t.done ? '✓' : i+1}
                    </div>
                    <span className={`sp-tl-label ${t.done ? 'done' : ''}`}>{t.label}</span>
                    {i < 3 && <div className={`sp-tl-line ${t.done ? 'done' : ''}`} style={t.done ? {background: cfg.color} : {}} />}
                  </div>
                ))}
              </div>
            </div>

            <div className="sp-result-actions">
              <Link href="/register" className="btn-secondary">Submit Another</Link>
              <Link href="/" className="btn-ghost">← Home</Link>
            </div>
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{__html:`
        .sp-root {
          min-height: 100vh;
          background: var(--bg);
          color: var(--text-1);
          position: relative;
          overflow-x: hidden;
        }
        .sp-orb {
          position: fixed; border-radius: 50%; filter: blur(100px);
          pointer-events: none; z-index: 0;
        }
        .sp-orb-1 { width:500px;height:500px;background:rgba(59,130,246,0.06);top:-150px;right:-100px; }
        .sp-orb-2 { width:400px;height:400px;background:rgba(139,92,246,0.05);bottom:-100px;left:-100px; }

        .sp-nav {
          position: relative; z-index: 10;
          display: flex; justify-content: space-between; align-items: center;
          padding: 20px 40px;
          border-bottom: 1px solid var(--border);
        }
        .sp-brand { display:flex;align-items:center;gap:10px;font-size:17px;font-weight:700; }
        .sp-logo {
          width:34px;height:34px;border-radius:9px;
          background:linear-gradient(135deg,var(--accent),var(--accent-2));
          display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;
        }

        .sp-body {
          position: relative; z-index: 10;
          max-width: 720px;
          margin: 0 auto;
          padding: 60px 24px 80px;
        }

        .sp-header { text-align:center;margin-bottom:48px; }
        .sp-tag { font-size:12px;font-weight:700;letter-spacing:0.12em;color:var(--accent);margin-bottom:14px; }
        .sp-title { font-size:clamp(2rem,5vw,3rem);font-weight:900;line-height:1.15;margin-bottom:16px; }
        .sp-sub { font-size:1rem;color:var(--text-2);line-height:1.6;max-width:480px;margin:0 auto; }

        /* Search card */
        .sp-search-card {
          padding: 40px;
          margin-bottom: 28px;
          text-align: center;
        }
        .sp-search-icon { font-size:2.5rem;margin-bottom:16px; }
        .sp-search-title { font-size:1.3rem;font-weight:700;margin-bottom:28px; }

        .sp-form { display:flex;gap:12px;flex-wrap:wrap; }
        .sp-input-wrap {
          flex:1;min-width:250px;
          position:relative; display:flex; align-items:center;
        }
        .sp-input-icon {
          position:absolute;left:14px;font-size:16px;
          pointer-events:none;
        }
        .sp-input {
          width:100%;
          background:rgba(255,255,255,0.04);
          border:1px solid rgba(255,255,255,0.08);
          padding:13px 16px 13px 42px;
          border-radius:12px;
          color:var(--text-1);
          font-size:15px;
          font-family:inherit;
          outline:none;
          transition:border-color 0.25s,background 0.25s;
        }
        .sp-input::placeholder { color:var(--text-3); }
        .sp-input:focus { border-color:rgba(59,130,246,0.5);background:rgba(59,130,246,0.04); }
        .sp-search-btn { padding:13px 28px;white-space:nowrap;display:flex;align-items:center;gap:8px; }

        .sp-spinner {
          width:16px;height:16px;border:2px solid rgba(255,255,255,0.3);
          border-top-color:white;border-radius:50%;
          animation:spin 0.8s linear infinite;display:inline-block;
        }

        .sp-error {
          display:flex;align-items:center;gap:10px;
          margin-top:18px;padding:14px 18px;
          background:rgba(239,68,68,0.08);border:1px solid rgba(239,68,68,0.2);
          border-radius:12px;color:#f87171;font-size:14px;
        }

        /* Result card */
        .sp-result { overflow:hidden; }

        .sp-status-hero {
          padding:32px 40px;
          border-bottom:1px solid;
        }
        .sp-status-badge { display:flex;align-items:flex-start;gap:16px; }
        .sp-status-icon {
          width:44px;height:44px;border-radius:50%;
          display:flex;align-items:center;justify-content:center;
          font-size:1.2rem;flex-shrink:0;
        }
        .sp-status-label { font-size:1.1rem;font-weight:800;margin-bottom:4px; }
        .sp-status-desc  { font-size:14px;color:var(--text-2);line-height:1.5; }

        .sp-details { padding:32px 40px;border-bottom:1px solid var(--border); }
        .sp-details-title { font-size:1rem;font-weight:700;margin-bottom:20px;color:var(--text-2); }
        .sp-details-grid {
          display:grid;grid-template-columns:1fr 1fr;gap:16px;
        }
        .sp-detail-item {
          display:flex;align-items:flex-start;gap:12px;
          padding:14px;border-radius:10px;
          background:rgba(255,255,255,0.02);border:1px solid var(--border);
        }
        .sp-detail-icon { font-size:1.2rem;flex-shrink:0;margin-top:1px; }
        .sp-detail-label { font-size:11px;color:var(--text-3);font-weight:600;letter-spacing:0.04em;text-transform:uppercase;margin-bottom:3px; }
        .sp-detail-val   { font-size:14px;font-weight:600; }

        /* Timeline */
        .sp-timeline { padding:32px 40px;border-bottom:1px solid var(--border); }
        .sp-timeline-steps {
          display:flex;align-items:center;gap:0;
          position:relative;
        }
        .sp-timeline-step {
          display:flex;flex-direction:column;align-items:center;gap:8px;
          flex:1;position:relative;
        }
        .sp-tl-dot {
          width:32px;height:32px;border-radius:50%;
          border:2px solid rgba(255,255,255,0.15);
          background:rgba(255,255,255,0.04);
          display:flex;align-items:center;justify-content:center;
          font-size:12px;font-weight:700;
          color:var(--text-3);
          z-index:2;position:relative;
          transition:all 0.3s;
          flex-shrink:0;
        }
        .sp-tl-dot.done { color:white; }
        .sp-tl-label {
          font-size:11px;color:var(--text-3);text-align:center;
          max-width:80px;line-height:1.3;
        }
        .sp-tl-label.done { color:var(--text-2); }
        .sp-tl-line {
          position:absolute;top:16px;left:50%;
          width:100%;height:2px;
          background:rgba(255,255,255,0.06);
          z-index:1;
          transition:background 0.3s;
        }

        .sp-result-actions {
          display:flex;gap:12px;align-items:center;
          padding:24px 40px;
        }

        @media(max-width:600px){
          .sp-nav { padding:16px 20px; }
          .sp-body { padding:40px 16px 60px; }
          .sp-search-card { padding:28px 24px; }
          .sp-status-hero,.sp-details,.sp-timeline,.sp-result-actions { padding:24px; }
          .sp-details-grid { grid-template-columns:1fr; }
          .sp-tl-label { font-size:9px;max-width:60px; }
        }
      `}} />
    </div>
  );
}
