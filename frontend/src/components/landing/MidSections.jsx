import React from 'react';

const STEPS = [
  { num: '01', title: 'Owner registers the society', desc: 'One-time setup with society details. Get a unique Society ID instantly — like GREENVALLEY-2845.' },
  { num: '02', title: 'Residents join with the ID', desc: 'Each resident verifies the Society ID and creates their account. No public sign-ups, no impersonation.' },
  { num: '03', title: 'Report issues with a photo', desc: 'Snap a photo of a pothole, leak, or broken light. Gemini AI classifies it and routes it automatically.' },
  { num: '04', title: 'Track resolution in real time', desc: 'Owner assigns staff, residents see live status updates — from Open to Resolved, fully transparent.' },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" style={{ padding: '100px 0', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 56px' }}>
          <div style={{ fontSize: 12.5, color: 'var(--accent2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>How it works</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.5vw,40px)', fontWeight: 700 }}>From sign-up to resolution in four steps</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 4, position: 'relative' }} className="steps-grid">
          {STEPS.map((s, i) => (
            <div key={s.num} style={{ padding: '0 18px', position: 'relative' }}>
              {i < 3 && <div style={{ position: 'absolute', top: 26, left: '60%', right: '-40%', height: 1, background: 'linear-gradient(90deg, var(--border2), transparent)' }} className="step-line" />}
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 13, fontWeight: 700, color: 'var(--accent2)', marginBottom: 16 }}>{s.num}</div>
              <div style={{ fontSize: 15.5, fontWeight: 600, marginBottom: 9, fontFamily: 'var(--font-display)' }}>{s.title}</div>
              <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 860px) { .steps-grid { grid-template-columns: 1fr !important; gap: 32px !important; } .step-line { display: none !important; } }`}</style>
    </section>
  );
}

export function Stats() {
  const stats = [['340+', 'Active residents'], ['47', 'Issues resolved this month'], ['3.2 days', 'Avg resolution time'], ['91%', 'AI classification accuracy']];
  return (
    <section style={{ padding: '64px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24, textAlign: 'center' }} className="stats-grid">
        {stats.map(([v, l]) => (
          <div key={l}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3vw,38px)', fontWeight: 700, background: 'var(--accent-grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{v}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 6 }}>{l}</div>
          </div>
        ))}
      </div>
      <style>{`@media (max-width: 700px) { .stats-grid { grid-template-columns: 1fr 1fr !important; gap: 32px 16px !important; } }`}</style>
    </section>
  );
}

const REASONS = [
  { title: 'Built for India, not adapted from abroad', desc: 'Society ID system, ward-level routing, WhatsApp-friendly contacts — designed around how Indian RWAs actually function.' },
  { title: 'AI that actually saves time', desc: 'Gemini doesn\'t just tag issues — it drafts responses, detects duplicates, and predicts hotspots before they escalate.' },
  { title: 'One owner, full accountability', desc: 'A single verified Society Owner manages the workspace — no anonymous chaos, no fragmented WhatsApp groups.' },
];

export function WhyChooseUs() {
  return (
    <section style={{ padding: '100px 0' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 60, alignItems: 'center' }} className="why-grid">
        <div>
          <div style={{ fontSize: 12.5, color: 'var(--accent2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Why SocietyHub</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(26px,3.2vw,36px)', fontWeight: 700, marginBottom: 28, lineHeight: 1.2 }}>Not another generic complaint app</h2>
          {REASONS.map(r => (
            <div key={r.title} style={{ display: 'flex', gap: 14, marginBottom: 24 }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--green-soft)', color: 'var(--green)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, flexShrink: 0, marginTop: 2 }}>✓</div>
              <div>
                <div style={{ fontSize: 14.5, fontWeight: 600, marginBottom: 4 }}>{r.title}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6 }}>{r.desc}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="glass" style={{ borderRadius: 20, padding: 24, boxShadow: 'var(--shadow)' }}>
          <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 14 }}>✦ Gemini AI Analysis</div>
          {[['Category', 'Water leakage', '#6366f1'], ['Severity', 'Critical', '#ef4444'], ['Department', 'Municipal Water Board', 'var(--text)'], ['Confidence', '94%', '#22c55e'], ['Urgency', '9/10', '#f59e0b']].map(([k, v, c]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
              <span style={{ color: 'var(--muted)' }}>{k}</span><span style={{ color: c, fontWeight: 600 }}>{v}</span>
            </div>
          ))}
          <div style={{ marginTop: 14, padding: 12, background: 'var(--bg3)', borderRadius: 10, fontSize: 12, color: 'var(--muted)', lineHeight: 1.6 }}>
            "Major pipeline rupture causing extensive flooding near Block B. Immediate attention recommended to prevent road damage."
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 860px) { .why-grid { grid-template-columns: 1fr !important; gap: 36px !important; } }`}</style>
    </section>
  );
}
