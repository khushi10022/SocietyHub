import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Btn, Avatar } from '../common/UI';

const TESTIMONIALS = [
  { name: 'Rajesh Kumar', role: 'Society Owner, Green Valley Residency', text: 'We went from a chaotic WhatsApp group to actually tracking every complaint. Resolution time dropped from 2 weeks to under 4 days.' },
  { name: 'Priya Sharma', role: 'Resident, Block A', text: 'I reported a broken streetlight with one photo and the AI figured out everything. No back and forth, no calling the office five times.' },
  { name: 'Amit Verma', role: 'Society Owner, Patliputra Colony', text: 'The service directory alone is worth it — residents stopped calling me at midnight for plumber numbers.' },
];

export function Testimonials() {
  return (
    <section style={{ padding: '100px 0', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 56px' }}>
          <div style={{ fontSize: 12.5, color: 'var(--accent2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Testimonials</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.5vw,40px)', fontWeight: 700 }}>Societies already running on this</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="testimonial-grid">
          {TESTIMONIALS.map(t => (
            <div key={t.name} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 16, padding: 26 }}>
              <div style={{ color: 'var(--amber)', fontSize: 13, marginBottom: 14 }}>★★★★★</div>
              <p style={{ fontSize: 13.5, color: 'var(--text-dim)', lineHeight: 1.65, marginBottom: 20 }}>"{t.text}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar name={t.name} size={36} />
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{t.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 860px) { .testimonial-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

const PLANS = [
  { name: 'Starter', price: '₹0', period: '/month', desc: 'For small societies getting started', features: ['Up to 50 residents', 'Issue reporting + AI classify', 'Live map', 'Basic notice board'], cta: 'Start free' },
  { name: 'Growth', price: '₹1,999', period: '/month', desc: 'For active mid-size societies', features: ['Up to 300 residents', 'Everything in Starter', 'Service directory', 'AI predictive insights', 'Priority support'], cta: 'Start free trial', popular: true },
  { name: 'Enterprise', price: 'Custom', period: '', desc: 'For large townships & builders', features: ['Unlimited residents', 'Everything in Growth', 'Multi-society management', 'Dedicated account manager'], cta: 'Contact sales' },
];

export function Pricing() {
  const navigate = useNavigate();
  return (
    <section id="pricing" style={{ padding: '100px 0' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 56px' }}>
          <div style={{ fontSize: 12.5, color: 'var(--accent2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>Pricing</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.5vw,40px)', fontWeight: 700, marginBottom: 14 }}>Simple pricing, no surprises</h2>
          <p style={{ color: 'var(--muted)', fontSize: 15 }}>Start free. Upgrade only when your society grows.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }} className="pricing-grid">
          {PLANS.map(p => (
            <div key={p.name} style={{ background: p.popular ? 'var(--card)' : 'var(--card)', border: p.popular ? '1.5px solid var(--accent)' : '1px solid var(--border)', borderRadius: 18, padding: 28, position: 'relative', boxShadow: p.popular ? '0 12px 40px rgba(99,102,241,0.18)' : 'none' }}>
              {p.popular && <div style={{ position: 'absolute', top: -12, left: '50%', transform: 'translateX(-50%)', background: 'var(--accent-grad)', color: '#fff', fontSize: 11, fontWeight: 600, padding: '4px 14px', borderRadius: 20 }}>Most popular</div>}
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 600, marginBottom: 6 }}>{p.name}</div>
              <div style={{ fontSize: 12.5, color: 'var(--muted)', marginBottom: 18 }}>{p.desc}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 22 }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 700 }}>{p.price}</span>
                <span style={{ fontSize: 13, color: 'var(--muted)' }}>{p.period}</span>
              </div>
              {p.features.map(f => (
                <div key={f} style={{ display: 'flex', gap: 9, fontSize: 13, color: 'var(--text-dim)', marginBottom: 12, alignItems: 'flex-start' }}>
                  <span style={{ color: 'var(--green)', flexShrink: 0 }}>✓</span>{f}
                </div>
              ))}
              <Btn variant={p.popular ? 'primary' : 'outline'} fullWidth style={{ marginTop: 14, justifyContent: 'center' }} onClick={() => navigate('/register-society')}>{p.cta}</Btn>
            </div>
          ))}
        </div>
      </div>
      <style>{`@media (max-width: 860px) { .pricing-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}

const FAQS = [
  { q: 'How does a resident join their society?', a: 'The Society Owner registers first and receives a unique Society ID (e.g. GREENVALLEY-2845). Residents enter this ID during sign-up to verify and join their specific society workspace.' },
  { q: 'Is the Gemini AI classification accurate?', a: 'Gemini 1.5 Flash analyzes uploaded photos with ~90%+ confidence for common issues like potholes, leaks, and lighting. The owner can always manually override the category if needed.' },
  { q: 'Can one person manage multiple societies?', a: 'Currently each Society Owner account manages one society workspace. Our Enterprise plan supports multi-society management for builders and management companies.' },
  { q: 'What happens to data if we stop using the platform?', a: 'You can export all your data (residents, issues, reports) at any time. We never lock you in.' },
  { q: 'Do residents need to download an app?', a: 'No — SocietyHub works fully in the browser on any device. A dedicated mobile app is on our roadmap.' },
];

export function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" style={{ padding: '100px 0', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 760, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{ fontSize: 12.5, color: 'var(--accent2)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>FAQ</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.5vw,36px)', fontWeight: 700 }}>Frequently asked questions</h2>
        </div>
        {FAQS.map((f, i) => (
          <div key={f.q} style={{ borderBottom: '1px solid var(--border)', padding: '20px 0' }}>
            <div onClick={() => setOpen(open === i ? -1 : i)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
              <span style={{ fontSize: 14.5, fontWeight: 600 }}>{f.q}</span>
              <span style={{ fontSize: 18, color: 'var(--muted)', transform: open === i ? 'rotate(45deg)' : 'rotate(0)', transition: 'var(--transition)' }}>+</span>
            </div>
            {open === i && <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.65, marginTop: 14 }}>{f.a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const navigate = useNavigate();
  return (
    <section id="contact" style={{ padding: '100px 0', textAlign: 'center' }}>
      <div style={{ maxWidth: 600, margin: '0 auto', padding: '0 28px' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(28px,3.5vw,40px)', fontWeight: 700, marginBottom: 16 }}>Ready to bring order to your society?</h2>
        <p style={{ color: 'var(--muted)', fontSize: 15.5, marginBottom: 32 }}>Set up your society workspace in under 5 minutes. Free to start.</p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Btn variant="primary" size="lg" onClick={() => navigate('/register-society')}>Register your society →</Btn>
          <Btn variant="outline" size="lg" onClick={() => window.location.href = 'mailto:hello@societyhub.app'}>Contact sales</Btn>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '48px 0 28px' }}>
      <div style={{ maxWidth: 1180, margin: '0 auto', padding: '0 28px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 32, marginBottom: 36 }}>
          <div style={{ maxWidth: 260 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 14 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: 'var(--accent-grad)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>🏘️</div>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700 }}>SocietyHub</span>
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.6 }}>AI-powered society management for modern residential communities across India.</p>
          </div>
          {[
            { title: 'Product', links: ['Features', 'Pricing', 'How it works'] },
            { title: 'Company', links: ['About', 'Contact', 'Careers'] },
            { title: 'Legal', links: ['Privacy', 'Terms', 'Security'] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontSize: 12.5, fontWeight: 600, marginBottom: 14, color: 'var(--text-dim)' }}>{col.title}</div>
              {col.links.map(l => <div key={l} style={{ fontSize: 12.5, color: 'var(--muted)', marginBottom: 10, cursor: 'pointer' }}>{l}</div>)}
            </div>
          ))}
        </div>
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 22, fontSize: 12, color: 'var(--muted2)', textAlign: 'center' }}>
          © 2026 SocietyHub. Built for the Community Hero hackathon challenge.
        </div>
      </div>
    </footer>
  );
}
