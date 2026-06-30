import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Btn } from '../common/UI';

export default function Hero() {
  const navigate = useNavigate();
  return (
    <section style={{ position: 'relative', paddingTop: 160, paddingBottom: 100, overflow: 'hidden' }}>
      {/* Ambient gradient orbs */}
      <div style={{ position: 'absolute', top: -100, right: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 200, left: '-15%', width: 450, height: 450, borderRadius: '50%', background: 'radial-gradient(circle, rgba(45,212,191,0.12) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px', position: 'relative' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }} className="fade-in">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--accent2)', background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.22)', padding: '6px 16px', borderRadius: 30, marginBottom: 28, fontWeight: 500 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', animation: 'pulse 2s infinite' }} />
            Powered by Gemini AI · Built for Indian societies
          </div>

          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(36px,5.5vw,64px)', fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.02em', marginBottom: 22 }}>
            Run your society like a <span style={{ background: 'var(--accent-grad)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>well-oiled team</span>, not a WhatsApp group.
          </h1>

          <p style={{ fontSize: 17, color: 'var(--muted)', lineHeight: 1.65, marginBottom: 36, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
            One private workspace for every resident, every complaint, every notice. AI classifies issues the moment they're reported — so nothing gets lost in a group chat again.
          </p>

          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 56 }}>
            <Btn variant="primary" size="lg" onClick={() => navigate('/register-society')}>Register your society →</Btn>
            <Btn variant="outline" size="lg" onClick={() => navigate('/register-resident')}>I'm a resident</Btn>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontSize: 12.5, color: 'var(--muted2)' }}>
            <div style={{ display: 'flex' }}>
              {['#6366f1', '#22c55e', '#f59e0b', '#ec4899'].map((c, i) => (
                <div key={i} style={{ width: 26, height: 26, borderRadius: '50%', background: c, border: '2px solid var(--bg)', marginLeft: i ? -8 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, color: '#fff', fontWeight: 700 }}>{['R','P','S','A'][i]}</div>
              ))}
            </div>
            Trusted by 340+ residents across Patna societies
          </div>
        </div>

        {/* Floating dashboard preview */}
        <div style={{ marginTop: 64, maxWidth: 920, marginLeft: 'auto', marginRight: 'auto', position: 'relative' }} className="fade-in">
          <div className="glass float" style={{ borderRadius: 20, padding: 18, boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f59e0b' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e' }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 12, marginBottom: 14 }}>
              {[['Total Issues', '47', '#6366f1'], ['Resolved', '31', '#22c55e'], ['In Progress', '12', '#f59e0b'], ['Residents', '340', '#ec4899']].map(([l, v, c]) => (
                <div key={l} style={{ background: 'var(--bg3)', borderRadius: 12, padding: '14px 16px' }}>
                  <div style={{ fontSize: 10.5, color: 'var(--muted)', textTransform: 'uppercase', marginBottom: 6 }}>{l}</div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: c }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ background: 'var(--bg3)', borderRadius: 12, height: 180, display: 'flex', alignItems: 'flex-end', padding: 16, gap: 8 }}>
              {[40, 65, 45, 80, 55, 90, 70, 60, 95, 50, 75, 85].map((h, i) => (
                <div key={i} style={{ flex: 1, height: `${h}%`, background: 'var(--accent-grad)', borderRadius: '4px 4px 0 0', opacity: 0.8 }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
