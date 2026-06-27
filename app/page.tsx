import Link from 'next/link';

/* ─────────────────────────────────────────────────
   Home Page — Server Component (no "use client")
   Uses only CSS animations & <video> autoplay.
───────────────────────────────────────────────── */
export default function Home() {
  return (
    <main className="hp-root">

      {/* ══════════ HERO ══════════ */}
      <section className="hp-hero">

        {/* Background video */}
        <div className="hp-video-wrap">
          <video autoPlay loop muted playsInline className="hp-video">
            <source
              src="https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4"
              type="video/mp4"
            />
          </video>
          {/* Gradient overlays */}
          <div className="hp-video-overlay" />
          <div className="hp-video-overlay-b" />
        </div>

        {/* Animated background orbs */}
        <div className="hp-orb hp-orb-1" />
        <div className="hp-orb hp-orb-2" />
        <div className="hp-orb hp-orb-3" />

        {/* Navigation */}
        <nav className="hp-nav animate-fade-in">
          <div className="hp-nav-brand">
            <div className="hp-nav-logo">SK</div>
            <span>SourceKode</span>
          </div>
          <div className="hp-nav-links">
            <Link href="/register" className="btn-ghost">Register</Link>
            <Link href="/status"   className="btn-ghost">Status</Link>
            <Link href="/admin"    className="btn-primary" style={{padding:'9px 20px', fontSize:'14px'}}>Admin</Link>
          </div>
        </nav>

        {/* Hero content */}
        <div className="hp-hero-body">
          <div className="hp-badge animate-fade-up">
            <span className="hp-badge-dot" />
            AI-POWERED CLIENT ONBOARDING
          </div>

          <h1 className="hp-h1 animate-fade-up delay-100">
            Seamless Onboarding<br />
            Powered by <span className="text-gradient">Agentic AI</span>
          </h1>

          <p className="hp-lead animate-fade-up delay-200">
            From registration to project kickoff in minutes.
            Our intelligent n8n workflows handle everything — validations,
            emails, calendar bookings and more, automatically.
          </p>

          <div className="hp-hero-cta animate-fade-up delay-300">
            <Link href="/register" className="btn-primary hp-cta-primary">
              Start Onboarding
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
              </svg>
            </Link>
            <Link href="/status" className="btn-secondary hp-cta-secondary">
              Track My Application
            </Link>
          </div>

          {/* Scroll indicator */}
          <div className="hp-scroll-hint animate-fade-up delay-500">
            <div className="hp-scroll-mouse">
              <div className="hp-scroll-wheel" />
            </div>
            <span>Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* ══════════ STATS BANNER ══════════ */}
      <section className="hp-stats-bar">
        <div className="container">
          <div className="hp-stats-grid">
            {[
              { val: '500+', label: 'Clients Onboarded',    color: '#60a5fa' },
              { val: '3',    label: 'AI Agents Active',     color: '#a78bfa' },
              { val: '< 5m', label: 'Avg Onboarding Time',  color: '#34d399' },
              { val: '99%',  label: 'Satisfaction Rate',    color: '#fbbf24' },
            ].map(s => (
              <div key={s.label} className="hp-stat-item">
                <span className="hp-stat-val" style={{color: s.color}}>{s.val}</span>
                <span className="hp-stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ ONBOARDING PROGRESS / STEPS ══════════ */}
      <section className="hp-process">
        <div className="container">
          <div className="hp-section-head">
            <p className="hp-section-tag">HOW IT WORKS</p>
            <h2 className="hp-section-title">
              Your Journey from <span className="text-gradient">Registration to Launch</span>
            </h2>
            <p className="hp-section-sub">
              A fully automated pipeline handles every step. You just fill the form — we handle the rest.
            </p>
          </div>

          <div className="hp-steps">
            {[
              {
                num: '01',
                icon: '📋',
                title: 'Register Your Details',
                desc:  'Fill in your company info, select the services you need, and optionally book a consultation. Done in under 2 minutes.',
                color: '#3b82f6',
              },
              {
                num: '02',
                icon: '🤖',
                title: 'AI Validates & Processes',
                desc:  'Our n8n AI Agent validates your data, saves it to Google Sheets, and generates a personalised welcome email — instantly.',
                color: '#8b5cf6',
              },
              {
                num: '03',
                icon: '📧',
                title: 'Automated Email Suite',
                desc:  'You receive a welcome email with services overview. Our admin gets an alert. Everything logged and tracked automatically.',
                color: '#10b981',
              },
              {
                num: '04',
                icon: '✅',
                title: 'Admin Reviews & Approves',
                desc:  'Our team reviews your application on the dashboard. You receive an approval or rejection email the moment a decision is made.',
                color: '#f59e0b',
              },
            ].map((step, i) => (
              <div key={step.num} className="hp-step-card glass">
                <div className="hp-step-num" style={{color: step.color}}>{step.num}</div>
                <div className="hp-step-icon">{step.icon}</div>
                <h3 className="hp-step-title">{step.title}</h3>
                <p className="hp-step-desc">{step.desc}</p>
                <div className="hp-step-bar">
                  <div className="hp-step-bar-fill" style={{background: step.color, width: `${75 + i * 6}%`}} />
                </div>
                <span className="hp-step-pct" style={{color: step.color}}>{75 + i * 6}% automated</span>
                {i < 3 && <div className="hp-step-connector" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}
      <section className="hp-features">
        <div className="container">
          <div className="hp-section-head">
            <p className="hp-section-tag">CAPABILITIES</p>
            <h2 className="hp-section-title">Why Choose <span className="text-gradient">SourceKode?</span></h2>
          </div>

          <div className="hp-features-grid">
            {[
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z"/>
                  </svg>
                ),
                title: 'Lightning Fast',
                desc:  'n8n workflows trigger the moment you submit. No waiting, no delays.',
                color: '#3b82f6',
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                ),
                title: 'Agentic AI',
                desc:  '24/7 Langchain-powered chat assistant answers any question about our services.',
                color: '#8b5cf6',
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                  </svg>
                ),
                title: 'Admin Analytics',
                desc:  'Live charts, KPI cards, and status tracking so the admin always knows what\'s happening.',
                color: '#10b981',
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                  </svg>
                ),
                title: 'Calendar Booking',
                desc:  'Clients can book a consultation slot and a Google Calendar invite is created automatically.',
                color: '#f59e0b',
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                ),
                title: 'Smart Email Suite',
                desc:  'Personalised welcome emails, services brochure, and admin notifications all auto-generated by AI.',
                color: '#ec4899',
              },
              {
                icon: (
                  <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
                  </svg>
                ),
                title: 'Secure & Transparent',
                desc:  'MongoDB-backed data, NextAuth admin auth, real-time status page for clients.',
                color: '#14b8a6',
              },
            ].map(f => (
              <div key={f.title} className="hp-feat-card glass">
                <div className="hp-feat-icon" style={{background: `${f.color}18`, color: f.color}}>
                  {f.icon}
                </div>
                <h3 className="hp-feat-title">{f.title}</h3>
                <p className="hp-feat-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA BANNER ══════════ */}
      <section className="hp-cta-section">
        <div className="hp-cta-glow" />
        <div className="container">
          <div className="hp-cta-box glass">
            <p className="hp-section-tag" style={{textAlign:'center', marginBottom:'12px'}}>GET STARTED TODAY</p>
            <h2 className="hp-cta-title">
              Ready to join <span className="text-gradient">SourceKode?</span>
            </h2>
            <p className="hp-cta-sub">
              Complete the registration form and our AI will handle everything else.
            </p>
            <div className="hp-cta-buttons">
              <Link href="/register" className="btn-primary hp-cta-primary">
                Register Now
                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
                </svg>
              </Link>
              <Link href="/status" className="btn-secondary">
                Check Application Status
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <footer className="hp-footer">
        <div className="container">
          <div className="hp-footer-inner">
            <div className="hp-nav-brand">
              <div className="hp-nav-logo">SK</div>
              <span style={{fontWeight:600}}>SourceKode Solutions</span>
            </div>
            <p style={{color:'var(--text-3)', fontSize:'13px'}}>
              © {new Date().getFullYear()} SourceKode Solutions. All rights reserved.
            </p>
            <Link href="/admin" className="btn-ghost" style={{fontSize:'13px'}}>Admin Portal</Link>
          </div>
        </div>
      </footer>

      {/* ══════════ STYLES ══════════ */}
      <style dangerouslySetInnerHTML={{__html:`
        /* ─ Root ──────────────────────────────────── */
        .hp-root {
          min-height: 100vh;
          background: var(--bg);
          color: var(--text-1);
        }

        /* ─ Hero ──────────────────────────────────── */
        .hp-hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* Video */
        .hp-video-wrap {
          position: absolute;
          inset: 0;
          z-index: 0;
        }
        .hp-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.55;
        }
        .hp-video-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom,
            rgba(2,4,10,0.3) 0%,
            rgba(2,4,10,0.1) 40%,
            rgba(2,4,10,0.85) 100%);
        }
        .hp-video-overlay-b {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 60% 40%, rgba(59,130,246,0.12) 0%, transparent 60%),
                      radial-gradient(ellipse at 20% 70%, rgba(139,92,246,0.10) 0%, transparent 55%);
        }

        /* Orbs */
        .hp-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          z-index: 1;
          pointer-events: none;
        }
        .hp-orb-1 {
          width: 600px; height: 600px;
          background: rgba(59,130,246,0.08);
          top: -200px; left: -150px;
          animation: float 8s ease-in-out infinite;
        }
        .hp-orb-2 {
          width: 500px; height: 500px;
          background: rgba(139,92,246,0.07);
          top: 100px; right: -100px;
          animation: float 10s ease-in-out infinite reverse;
        }
        .hp-orb-3 {
          width: 400px; height: 400px;
          background: rgba(16,185,129,0.05);
          bottom: 100px; left: 30%;
          animation: float 12s ease-in-out infinite;
        }

        /* Nav */
        .hp-nav {
          position: relative;
          z-index: 20;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 40px;
        }
        .hp-nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 18px;
          font-weight: 700;
        }
        .hp-nav-logo {
          width: 36px; height: 36px;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--accent), var(--accent-2));
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 0.05em;
        }
        .hp-nav-links {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* Hero body */
        .hp-hero-body {
          position: relative;
          z-index: 10;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 60px 24px 100px;
          text-align: center;
          max-width: 900px;
          margin: 0 auto;
          width: 100%;
        }

        .hp-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          border-radius: 50px;
          background: rgba(59,130,246,0.08);
          border: 1px solid rgba(59,130,246,0.2);
          color: #60a5fa;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.08em;
          margin-bottom: 28px;
        }
        .hp-badge-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: #34d399;
          box-shadow: 0 0 0 0 rgba(52,211,153,0.5);
          animation: pulse-ring 2s infinite;
        }

        .hp-h1 {
          font-size: clamp(2.8rem, 6vw, 5rem);
          font-weight: 900;
          line-height: 1.1;
          letter-spacing: -0.03em;
          margin-bottom: 24px;
          text-shadow: 0 2px 40px rgba(0,0,0,0.5);
        }

        .hp-lead {
          font-size: clamp(1rem, 2vw, 1.2rem);
          color: #cbd5e1;
          line-height: 1.7;
          max-width: 680px;
          margin-bottom: 40px;
        }

        .hp-hero-cta {
          display: flex;
          gap: 16px;
          flex-wrap: wrap;
          justify-content: center;
          margin-bottom: 60px;
        }
        .hp-cta-primary  { padding: 15px 32px; font-size: 16px; }
        .hp-cta-secondary { padding: 14px 28px; font-size: 15px; }

        /* Scroll hint */
        .hp-scroll-hint {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          color: rgba(255,255,255,0.3);
          font-size: 12px;
          letter-spacing: 0.05em;
        }
        .hp-scroll-mouse {
          width: 22px; height: 34px;
          border: 1px solid rgba(255,255,255,0.2);
          border-radius: 12px;
          display: flex;
          justify-content: center;
          padding-top: 6px;
        }
        .hp-scroll-wheel {
          width: 3px; height: 6px;
          background: rgba(255,255,255,0.4);
          border-radius: 3px;
          animation: float 1.5s ease-in-out infinite;
        }

        /* ─ Stats Bar ─────────────────────────────── */
        .hp-stats-bar {
          background: var(--surface);
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          padding: 36px 0;
        }
        .hp-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }
        .hp-stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }
        .hp-stat-val {
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 800;
          line-height: 1;
        }
        .hp-stat-label {
          font-size: 13px;
          color: var(--text-2);
          text-align: center;
        }

        /* ─ Section headers ───────────────────────── */
        .hp-section-head {
          text-align: center;
          margin-bottom: 60px;
        }
        .hp-section-tag {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--accent);
          margin-bottom: 14px;
        }
        .hp-section-title {
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 16px;
        }
        .hp-section-sub {
          color: var(--text-2);
          max-width: 560px;
          margin: 0 auto;
          font-size: 1.05rem;
          line-height: 1.6;
        }

        /* ─ Process / Steps ───────────────────────── */
        .hp-process {
          padding: 100px 0;
          background: var(--bg);
        }
        .hp-steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 24px;
          position: relative;
        }
        .hp-step-card {
          padding: 32px 28px;
          position: relative;
          transition: transform 0.3s var(--ease);
        }
        .hp-step-card:hover { transform: translateY(-6px); }
        .hp-step-num {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
          margin-bottom: 16px;
        }
        .hp-step-icon {
          font-size: 2.4rem;
          margin-bottom: 18px;
          display: block;
        }
        .hp-step-title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 12px;
          line-height: 1.3;
        }
        .hp-step-desc {
          font-size: 14px;
          color: var(--text-2);
          line-height: 1.6;
          margin-bottom: 24px;
        }
        /* Progress bar inside each step */
        .hp-step-bar {
          height: 4px;
          background: rgba(255,255,255,0.06);
          border-radius: 4px;
          margin-bottom: 8px;
          overflow: hidden;
        }
        .hp-step-bar-fill {
          height: 100%;
          border-radius: 4px;
          background: var(--accent);
          animation: shimmer 3s linear infinite;
          background-size: 200% 100%;
          background-image: linear-gradient(90deg,
            transparent 0%,
            rgba(255,255,255,0.25) 50%,
            transparent 100%);
        }
        .hp-step-pct {
          font-size: 12px;
          font-weight: 600;
        }

        /* ─ Features Grid ─────────────────────────── */
        .hp-features {
          padding: 100px 0;
          background: var(--surface);
        }
        .hp-features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 24px;
        }
        .hp-feat-card {
          padding: 32px 28px;
          background: rgba(255,255,255,0.02);
          transition: transform 0.3s var(--ease), box-shadow 0.3s var(--ease);
        }
        .hp-feat-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.3);
        }
        .hp-feat-icon {
          width: 60px; height: 60px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
        }
        .hp-feat-title {
          font-size: 1.1rem;
          font-weight: 700;
          margin-bottom: 10px;
        }
        .hp-feat-desc {
          font-size: 14px;
          color: var(--text-2);
          line-height: 1.6;
        }

        /* ─ CTA Banner ────────────────────────────── */
        .hp-cta-section {
          padding: 100px 0;
          background: var(--bg);
          position: relative;
          overflow: hidden;
        }
        .hp-cta-glow {
          position: absolute;
          top: 50%; left: 50%;
          transform: translate(-50%,-50%);
          width: 700px; height: 400px;
          background: radial-gradient(ellipse, rgba(59,130,246,0.1), transparent 70%);
          pointer-events: none;
        }
        .hp-cta-box {
          padding: 70px 60px;
          text-align: center;
          max-width: 780px;
          margin: 0 auto;
          background: rgba(13,17,23,0.8);
        }
        .hp-cta-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 800;
          margin-bottom: 16px;
          line-height: 1.15;
        }
        .hp-cta-sub {
          color: var(--text-2);
          font-size: 1.05rem;
          margin-bottom: 36px;
          line-height: 1.6;
        }
        .hp-cta-buttons {
          display: flex;
          gap: 16px;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* ─ Footer ────────────────────────────────── */
        .hp-footer {
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding: 28px 0;
        }
        .hp-footer-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        /* ─ Responsive ────────────────────────────── */
        @media (max-width: 768px) {
          .hp-nav { padding: 18px 20px; }
          .hp-nav-links .btn-ghost { display: none; }
          .hp-stats-grid { grid-template-columns: repeat(2,1fr); gap: 28px; }
          .hp-cta-box { padding: 40px 24px; }
          .hp-footer-inner { justify-content: center; text-align: center; }
        }
        @media (max-width: 480px) {
          .hp-stats-grid { grid-template-columns: 1fr 1fr; }
        }
      `}} />
    </main>
  );
}
