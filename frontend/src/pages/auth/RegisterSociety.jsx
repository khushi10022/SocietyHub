import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Input, Select, Btn, Spinner } from '../../components/common/UI';
import { registerSociety } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

const INDIAN_STATES = ['Bihar', 'Uttar Pradesh', 'Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Gujarat', 'Rajasthan', 'Telangana', 'Other'];

export default function RegisterSociety() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [logo, setLogo] = useState(null);
  const [banner, setBanner] = useState(null);
  const [form, setForm] = useState({
    name: '', address: '', city: '', state: '', pinCode: '', buildings: '', flats: '', residents: '',
    email: '', phone: '', ownerName: '', ownerEmail: '', ownerMobile: '', password: '', confirmPassword: '',
  });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  function validateStep1() {
    if (!form.name || !form.address || !form.city || !form.state || !form.pinCode) { toast.error('Please fill all society details'); return false; }
    return true;
  }
  function validateStep2() {
    if (!form.buildings || !form.flats || !form.residents || !form.email || !form.phone) { toast.error('Please fill all society stats'); return false; }
    return true;
  }
  function validateStep3() {
    if (!form.ownerName || !form.ownerEmail || !form.ownerMobile || !form.password) { toast.error('Please fill owner details'); return false; }
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return false; }
    if (form.password !== form.confirmPassword) { toast.error('Passwords do not match'); return false; }
    return true;
  }

  function nextStep() {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep(s => s + 1);
  }

  async function handleSubmit() {
    if (!validateStep3()) return;
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (k !== 'confirmPassword') fd.append(k, v); });
      if (logo) fd.append('logo', logo);
      if (banner) fd.append('banner', banner);
      const res = await registerSociety(fd);
      loginUser({ ...res.data.data, role: 'owner' }, res.data.token);
      toast.success(res.data.message, { duration: 6000 });
      navigate('/owner/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed. Backend may be offline — try demo mode.');
    }
    setSubmitting(false);
  }

  const steps = ['Society details', 'Society stats', 'Owner account'];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -100, right: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 560, position: 'relative' }} className="fade-in">
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, marginBottom: 20 }}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: 'var(--accent-grad)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>🏘️</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>SocietyHub</span>
          </Link>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Register your society</h1>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>Get a unique Society ID and start managing in minutes</p>
        </div>

        {/* Step indicator */}
        <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ flex: 1 }}>
              <div style={{ height: 4, borderRadius: 4, background: i + 1 <= step ? 'var(--accent)' : 'var(--bg3)', transition: 'var(--transition)' }} />
              <div style={{ fontSize: 10.5, color: i + 1 === step ? 'var(--accent2)' : 'var(--muted)', marginTop: 6, fontWeight: i + 1 === step ? 600 : 400 }}>{s}</div>
            </div>
          ))}
        </div>

        <div className="glass" style={{ borderRadius: 18, padding: 28, boxShadow: 'var(--shadow)' }}>
          {step === 1 && (
            <div className="fade-in">
              <Input label="Society name" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Green Valley Residency" required />
              <Input label="Society address" value={form.address} onChange={e => update('address', e.target.value)} placeholder="42 Park Street, Sector 15" required />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Input label="City" value={form.city} onChange={e => update('city', e.target.value)} placeholder="Patna" required />
                <Select label="State" value={form.state} onChange={e => update('state', e.target.value)} options={INDIAN_STATES} required />
              </div>
              <Input label="PIN code" value={form.pinCode} onChange={e => update('pinCode', e.target.value)} placeholder="800001" required />
              <Btn variant="primary" fullWidth onClick={nextStep} style={{ justifyContent: 'center', marginTop: 8 }}>Continue →</Btn>
            </div>
          )}

          {step === 2 && (
            <div className="fade-in">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Input label="No. of buildings" type="number" value={form.buildings} onChange={e => update('buildings', e.target.value)} placeholder="4" required />
                <Input label="No. of flats" type="number" value={form.flats} onChange={e => update('flats', e.target.value)} placeholder="120" required />
              </div>
              <Input label="Approx. residents" type="number" value={form.residents} onChange={e => update('residents', e.target.value)} placeholder="340" required />
              <Input label="Society email" type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="admin@society.com" required />
              <Input label="Society contact number" value={form.phone} onChange={e => update('phone', e.target.value)} placeholder="+91 98765 43210" required />

              <div style={{ marginBottom: 14 }}>
                <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginBottom: 6, display: 'block' }}>Society logo (optional)</label>
                <input type="file" accept="image/*" onChange={e => setLogo(e.target.files[0])} style={{ fontSize: 12.5, color: 'var(--muted)' }} />
              </div>
              <div style={{ marginBottom: 18 }}>
                <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginBottom: 6, display: 'block' }}>Society banner (optional)</label>
                <input type="file" accept="image/*" onChange={e => setBanner(e.target.files[0])} style={{ fontSize: 12.5, color: 'var(--muted)' }} />
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <Btn variant="outline" onClick={() => setStep(1)}>← Back</Btn>
                <Btn variant="primary" fullWidth onClick={nextStep} style={{ justifyContent: 'center' }}>Continue →</Btn>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="fade-in">
              <Input label="Owner full name" value={form.ownerName} onChange={e => update('ownerName', e.target.value)} placeholder="Rajesh Kumar" required />
              <Input label="Owner email" type="email" value={form.ownerEmail} onChange={e => update('ownerEmail', e.target.value)} placeholder="rajesh@email.com" required />
              <Input label="Owner mobile" value={form.ownerMobile} onChange={e => update('ownerMobile', e.target.value)} placeholder="+91 98765 43210" required />
              <Input label="Password" type="password" value={form.password} onChange={e => update('password', e.target.value)} placeholder="Min. 6 characters" required />
              <Input label="Confirm password" type="password" value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} placeholder="Re-enter password" required />

              <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                <Btn variant="outline" onClick={() => setStep(2)}>← Back</Btn>
                <Btn variant="primary" fullWidth onClick={handleSubmit} disabled={submitting} style={{ justifyContent: 'center' }}>
                  {submitting ? <><Spinner size={14} /> Creating...</> : 'Create society workspace'}
                </Btn>
              </div>
            </div>
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--muted)' }}>
          Already registered? <Link to="/login" style={{ color: 'var(--accent2)', fontWeight: 500 }}>Log in</Link>
          {' · '}
          Joining as a resident? <Link to="/register-resident" style={{ color: 'var(--accent2)', fontWeight: 500 }}>Register here</Link>
        </div>
      </div>
    </div>
  );
}
