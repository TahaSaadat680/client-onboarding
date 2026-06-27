"use client";
import { useState } from 'react';
import Link from 'next/link';

const SERVICES = [
  'Web Development', 'Mobile App Development', 'AI / ML Solutions',
  'Agentic AI Development', 'Cloud Solutions', 'API Development',
  'UI/UX Design', 'IT Consulting', 'Custom Software', 'Other'
];

const FIELDS = [
  { name: 'fullName',     label: 'Full Name',      type: 'text',  icon: '👤', required: true },
  { name: 'email',        label: 'Email Address',  type: 'email', icon: '✉️', required: true },
  { name: 'phone',        label: 'Phone Number',   type: 'tel',   icon: '📞', required: true },
  { name: 'company',      label: 'Company Name',   type: 'text',  icon: '🏢', required: true },
];

const STEPS = ['Basic Info', 'Business Details', 'Review'];

export default function RegisterPage() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', company: '',
    businessType: '', service: '', country: '', preferredDate: '', consultation: false
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Something went wrong');
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) return (
    <div className="rp-root">
      <div className="rp-bg-orb rp-orb-1" /><div className="rp-bg-orb rp-orb-2" />
      <div className="rp-success glass animate-fade-in">
        <div className="rp-success-icon">✓</div>
        <h2 className="rp-success-title">Application Submitted!</h2>
        <p className="rp-success-sub">
          Your onboarding request has been received. Our AI agents are already processing it — check your email for a welcome message shortly.
        </p>
        <div className="rp-success-steps">
          {['Application received', 'AI processing', 'Email sent', 'Admin review'].map((s, i) => (
            <div key={s} className="rp-step-pill" style={{animationDelay:`${i*0.1}s`}}>
              <span className="rp-pill-check">✓</span>{s}
            </div>
          ))}
        </div>
        <div style={{display:'flex',gap:'12px',justifyContent:'center',flexWrap:'wrap'}}>
          <Link href="/status" className="btn-primary">Track Status</Link>
          <Link href="/" className="btn-secondary">Return Home</Link>
        </div>
      </div>
      <RpStyles />
    </div>
  );

  return (
    <div className="rp-root">
      {/* Background */}
      <div className="rp-bg-orb rp-orb-1" /><div className="rp-bg-orb rp-orb-2" />

      {/* Nav */}
      <nav className="rp-nav">
        <Link href="/" className="rp-brand">
          <div className="rp-logo">SK</div>
          <span>SourceKode</span>
        </Link>
        <Link href="/" className="btn-ghost" style={{fontSize:'14px'}}>← Back to Home</Link>
      </nav>

      <div className="rp-layout">
        {/* Left panel */}
        <aside className="rp-aside glass">
          <div className="rp-aside-head">
            <div className="rp-aside-icon">🚀</div>
            <h2>Start Your Journey</h2>
            <p>Join 500+ clients who trust SourceKode to power their digital transformation.</p>
          </div>
          <div className="rp-aside-features">
            {[
              { icon:'⚡', text:'Instant AI processing' },
              { icon:'📧', text:'Personalised welcome email' },
              { icon:'📅', text:'Free consultation booking' },
              { icon:'🔒', text:'Secure & private data' },
            ].map(f => (
              <div key={f.text} className="rp-aside-feat">
                <span>{f.icon}</span><span>{f.text}</span>
              </div>
            ))}
          </div>
          {/* Progress Steps */}
          <div className="rp-aside-steps">
            {STEPS.map((s, i) => (
              <div key={s} className={`rp-aside-step ${i === step ? 'active' : i < step ? 'done' : ''}`}>
                <div className="rp-aside-step-num">{i < step ? '✓' : i + 1}</div>
                <span>{s}</span>
              </div>
            ))}
          </div>
        </aside>

        {/* Form panel */}
        <main className="rp-form-panel glass">
          {/* Step indicator */}
          <div className="rp-progress-bar">
            <div className="rp-progress-fill" style={{width:`${((step+1)/STEPS.length)*100}%`}} />
          </div>

          <div className="rp-form-header">
            <p className="rp-step-label">STEP {step + 1} OF {STEPS.length}</p>
            <h1 className="rp-form-title">{STEPS[step]}</h1>
          </div>

          {error && <div className="rp-error">{error}</div>}

          <form onSubmit={step < 2 ? (e) => { e.preventDefault(); setStep(s => s + 1); } : handleSubmit}>
            
            {/* Step 0: Basic Info */}
            {step === 0 && (
              <div className="rp-fields">
                {FIELDS.map(f => (
                  <div key={f.name} className="rp-field">
                    <label className="rp-label">{f.icon} {f.label}{f.required && ' *'}</label>
                    <input
                      type={f.type}
                      name={f.name}
                      value={formData[f.name]}
                      onChange={handleChange}
                      required={f.required}
                      className="rp-input"
                      placeholder={`Enter your ${f.label.toLowerCase()}`}
                    />
                  </div>
                ))}
              </div>
            )}

            {/* Step 1: Business Details */}
            {step === 1 && (
              <div className="rp-fields">
                <div className="rp-field">
                  <label className="rp-label">🏗️ Business Type *</label>
                  <select required name="businessType" value={formData.businessType} onChange={handleChange} className="rp-input">
                    <option value="">Select business type...</option>
                    {['Enterprise','Startup','SME','Agency','Freelancer','Non-profit','Other'].map(o => (
                      <option key={o} value={o} style={{background:'#0d1117'}}>{o}</option>
                    ))}
                  </select>
                </div>
                <div className="rp-field">
                  <label className="rp-label">🛠️ Required Service *</label>
                  <select required name="service" value={formData.service} onChange={handleChange} className="rp-input">
                    <option value="">Select a service...</option>
                    {SERVICES.map(s => <option key={s} value={s} style={{background:'#0d1117'}}>{s}</option>)}
                  </select>
                </div>
                <div className="rp-field">
                  <label className="rp-label">🌍 Country *</label>
                  <input required type="text" name="country" value={formData.country} onChange={handleChange} className="rp-input" placeholder="Your country" />
                </div>
                <div className="rp-field" style={{gridColumn:'1/-1'}}>
                  <label className="rp-checkbox-label">
                    <input type="checkbox" name="consultation" checked={formData.consultation} onChange={handleChange} className="rp-checkbox" />
                    <span className="rp-checkbox-custom" />
                    📅 Book a free consultation call with our team
                  </label>
                </div>
                {formData.consultation && (
                  <div className="rp-field" style={{gridColumn:'1/-1'}}>
                    <label className="rp-label">🗓️ Preferred Date & Time</label>
                    <input type="datetime-local" name="preferredDate" value={formData.preferredDate} onChange={handleChange} className="rp-input" />
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Review */}
            {step === 2 && (
              <div className="rp-review">
                <p className="rp-review-sub">Please review your information before submitting.</p>
                <div className="rp-review-grid">
                  {[
                    { label:'Name',        val: formData.fullName },
                    { label:'Email',       val: formData.email },
                    { label:'Phone',       val: formData.phone },
                    { label:'Company',     val: formData.company },
                    { label:'Business',    val: formData.businessType },
                    { label:'Service',     val: formData.service },
                    { label:'Country',     val: formData.country },
                    { label:'Consultation',val: formData.consultation ? `Yes — ${formData.preferredDate || 'TBD'}` : 'No' },
                  ].map(r => (
                    <div key={r.label} className="rp-review-item">
                      <span className="rp-review-label">{r.label}</span>
                      <span className="rp-review-val">{r.val || '—'}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="rp-form-actions">
              {step > 0 && (
                <button type="button" onClick={() => setStep(s => s - 1)} className="btn-secondary">
                  ← Back
                </button>
              )}
              <button type="submit" disabled={submitting} className="btn-primary rp-next-btn">
                {step < 2
                  ? 'Continue →'
                  : submitting
                    ? <span className="rp-spinner" />
                    : '🚀 Submit Application'
                }
              </button>
            </div>
          </form>
        </main>
      </div>

      <RpStyles />
    </div>
  );
}

function RpStyles() {
  return <style dangerouslySetInnerHTML={{__html:`
    .rp-root {
      min-height: 100vh;
      background: var(--bg);
      color: var(--text-1);
      position: relative;
      overflow-x: hidden;
    }
    .rp-bg-orb {
      position: fixed;
      border-radius: 50%;
      filter: blur(100px);
      pointer-events: none;
      z-index: 0;
    }
    .rp-orb-1 { width:500px;height:500px;background:rgba(59,130,246,0.07);top:-100px;left:-150px; }
    .rp-orb-2 { width:400px;height:400px;background:rgba(139,92,246,0.06);bottom:0;right:-100px; }

    .rp-nav {
      position: relative; z-index: 10;
      display: flex; justify-content: space-between; align-items: center;
      padding: 20px 40px;
      border-bottom: 1px solid var(--border);
    }
    .rp-brand { display:flex;align-items:center;gap:10px;font-size:17px;font-weight:700; }
    .rp-logo {
      width:34px;height:34px;border-radius:9px;
      background:linear-gradient(135deg,var(--accent),var(--accent-2));
      display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;
    }

    .rp-layout {
      position: relative; z-index: 10;
      display: grid;
      grid-template-columns: 320px 1fr;
      gap: 0;
      min-height: calc(100vh - 73px);
    }

    /* Aside */
    .rp-aside {
      padding: 40px 32px;
      border-radius: 0;
      border-top: none;
      border-left: none;
      border-bottom: none;
      display: flex;
      flex-direction: column;
      gap: 36px;
    }
    .rp-aside-head h2 { font-size:1.4rem;font-weight:800;margin:16px 0 10px; }
    .rp-aside-head p  { font-size:14px;color:var(--text-2);line-height:1.6; }
    .rp-aside-icon    { font-size:2.5rem; }

    .rp-aside-features { display:flex;flex-direction:column;gap:14px; }
    .rp-aside-feat {
      display:flex;align-items:center;gap:12px;
      font-size:14px;color:var(--text-2);
    }
    .rp-aside-feat span:first-child { font-size:1.2rem; }

    .rp-aside-steps { display:flex;flex-direction:column;gap:8px;margin-top:auto; }
    .rp-aside-step {
      display:flex;align-items:center;gap:14px;
      padding:12px 16px;border-radius:10px;
      font-size:14px;color:var(--text-3);
      transition:all 0.3s;
    }
    .rp-aside-step.active { background:rgba(59,130,246,0.1);color:var(--text-1);border:1px solid rgba(59,130,246,0.2); }
    .rp-aside-step.done   { color:var(--green); }
    .rp-aside-step-num {
      width:26px;height:26px;border-radius:50%;
      border:1px solid currentColor;
      display:flex;align-items:center;justify-content:center;
      font-size:12px;font-weight:700;flex-shrink:0;
    }

    /* Form panel */
    .rp-form-panel {
      border-radius: 0;
      border-top: none;
      border-right: none;
      border-bottom: none;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
    }
    .rp-progress-bar {
      height: 3px;
      background: rgba(255,255,255,0.06);
      flex-shrink: 0;
    }
    .rp-progress-fill {
      height: 100%;
      background: linear-gradient(90deg, var(--accent), var(--accent-2));
      transition: width 0.5s var(--ease);
    }

    .rp-form-header {
      padding: 36px 48px 0;
    }
    .rp-step-label {
      font-size: 12px; font-weight: 700; letter-spacing: 0.1em;
      color: var(--accent); margin-bottom: 8px;
    }
    .rp-form-title {
      font-size: clamp(1.6rem, 3vw, 2.2rem);
      font-weight: 800; margin-bottom: 0;
    }

    .rp-error {
      margin: 16px 48px 0;
      background: rgba(239,68,68,0.1);
      border: 1px solid rgba(239,68,68,0.2);
      color: #f87171;
      padding: 14px 18px;
      border-radius: 12px;
      font-size: 14px;
    }

    form { padding: 28px 48px 36px; }

    .rp-fields {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 0;
    }

    .rp-field { display:flex;flex-direction:column;gap:8px; }

    .rp-label {
      font-size: 13px; font-weight: 600;
      color: var(--text-2); letter-spacing: 0.01em;
    }
    .rp-input {
      width: 100%;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      padding: 13px 16px;
      border-radius: 12px;
      color: var(--text-1);
      font-size: 15px;
      font-family: inherit;
      outline: none;
      transition: border-color 0.25s, background 0.25s;
      -webkit-appearance: none;
    }
    .rp-input::placeholder { color: var(--text-3); }
    .rp-input:focus {
      border-color: rgba(59,130,246,0.5);
      background: rgba(59,130,246,0.04);
    }
    .rp-input option { background: #0d1117; color: white; }

    .rp-checkbox-label {
      display: flex; align-items: center; gap: 14px;
      cursor: pointer; font-size: 14px; font-weight: 500;
      color: var(--text-2);
      padding: 16px 18px;
      border-radius: 12px;
      border: 1px solid var(--border);
      background: rgba(255,255,255,0.02);
      transition: border-color 0.25s, background 0.25s;
    }
    .rp-checkbox-label:hover { border-color: rgba(59,130,246,0.3); background: rgba(59,130,246,0.04); }
    .rp-checkbox { display: none; }
    .rp-checkbox-custom {
      width: 20px; height: 20px;
      border-radius: 6px;
      border: 1.5px solid rgba(255,255,255,0.2);
      background: transparent;
      flex-shrink: 0;
      transition: all 0.2s;
    }
    .rp-checkbox:checked + .rp-checkbox-custom {
      background: var(--accent);
      border-color: var(--accent);
    }

    /* Review step */
    .rp-review { flex: 1; }
    .rp-review-sub { font-size:14px;color:var(--text-2);margin-bottom:24px;line-height:1.5; }
    .rp-review-grid { display:flex;flex-direction:column;gap:0; }
    .rp-review-item {
      display: flex; justify-content: space-between; align-items: center;
      padding: 14px 0;
      border-bottom: 1px solid var(--border);
    }
    .rp-review-item:last-child { border-bottom: none; }
    .rp-review-label { font-size:13px;color:var(--text-2); }
    .rp-review-val   { font-size:14px;font-weight:600; }

    .rp-form-actions {
      display: flex; gap: 12px; justify-content: flex-end;
      padding-top: 28px; border-top: 1px solid var(--border); margin-top: 28px;
    }
    .rp-next-btn { min-width: 200px; }
    .rp-spinner {
      width: 18px; height: 18px;
      border: 2px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      display: inline-block;
    }

    /* Success */
    .rp-success {
      max-width: 560px; width: 100%;
      padding: 60px 50px;
      text-align: center;
      margin: 60px auto;
      position: relative; z-index: 10;
    }
    .rp-success-icon {
      width: 80px; height: 80px; border-radius: 50%;
      background: rgba(16,185,129,0.12);
      border: 1px solid rgba(16,185,129,0.25);
      color: #34d399;
      font-size: 2.5rem;
      display: flex; align-items: center; justify-content: center;
      margin: 0 auto 24px;
    }
    .rp-success-title { font-size: 1.8rem; font-weight: 800; margin-bottom: 14px; }
    .rp-success-sub { font-size: 15px; color: var(--text-2); line-height: 1.6; margin-bottom: 30px; }
    .rp-success-steps {
      display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; margin-bottom: 36px;
    }
    .rp-step-pill {
      display: flex; align-items: center; gap: 8px;
      padding: 8px 14px; border-radius: 50px;
      background: rgba(16,185,129,0.08);
      border: 1px solid rgba(16,185,129,0.2);
      color: #34d399; font-size: 13px; font-weight: 500;
      animation: fadeUp 0.5s var(--ease) both;
    }
    .rp-pill-check { font-size: 12px; }

    /* Responsive */
    @media (max-width: 900px) {
      .rp-layout { grid-template-columns: 1fr; }
      .rp-aside { display: none; }
      .rp-nav { padding: 16px 20px; }
      .rp-form-header { padding: 30px 24px 0; }
      form { padding: 24px; }
      .rp-fields { grid-template-columns: 1fr; }
      .rp-error { margin: 16px 24px 0; }
    }
  `}} />;
}
