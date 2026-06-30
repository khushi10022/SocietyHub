import React from 'react';

const FEATURES = [
  { icon: '✦', title: 'Gemini AI classification', desc: 'Upload a photo of any issue — Gemini detects the category, severity, and routes it to the right department automatically.', color: '#6366f1' },
  { icon: '🗺️', title: 'Live issue map', desc: 'See every reported problem plotted on a real-time map, color-coded by status and severity.', color: '#22c55e' },
  { icon: '👥', title: 'Community verification', desc: 'Neighbours upvote real issues, automatically raising priority when 10+ residents confirm.', color: '#f59e0b' },
  { icon: '📋', title: 'Digital notice board', desc: 'Water shutdowns, festival notices, maintenance dues — all residents notified instantly, no group spam.', color: '#ec4899' },
  { icon: '🛠️', title: 'Service directory', desc: 'Verified plumbers, electricians, hospitals — one tap to call or WhatsApp, no more asking around.', color: '#06b6d4' },
  { icon: '🏆', title: 'Gamified participation', desc: 'Residents earn points and badges for reporting and verifying issues — turning civic duty into a habit.', color: '#a78bfa' },
];

export default function Features() {
  return (
    <section id="features" style={{ padding: '100px 0' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 56px' }}>
          <div style={{ fontSize: 12.5, color: 'var(--accent2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Features</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.5vw,40px)', fontWeight: 700, lineHeight: 1.2, marginBottom: 14 }}>Everything a society needs, one platform</h2>
          <p style={{ color: 'var(--muted)', fontSize: 15.5 }}>From the first complaint photo to the final resolution — built for how Indian societies actually run.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="features-grid">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="fade-in" style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, padding: '28px 24px', transition: 'var(--transition)', animationDelay: `${i * 0.06}s` }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.borderColor = `${f.color}44`; e.currentTarget.style.boxShadow = `0 12px 32px ${f.color}1a`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none'; }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: `${f.color}18`, color: f.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 19, marginBottom: 18 }}>{f.icon}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16.5, fontWeight: 600, marginBottom: 9 }}>{f.title}</div>
              <div style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.6 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 860px) { .features-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}
