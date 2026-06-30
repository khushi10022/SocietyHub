import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Input, Btn, Spinner } from '../../components/common/UI';
import { verifySociety, registerResident } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

export default function RegisterResident() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  const [step, setStep] = useState(1);
  const [societyId, setSocietyId] = useState('');
  const [society, setSociety] = useState(null);
  const [verifying, setVerifying] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', mobile: '', flat: '', building: '', emergencyContact: '', password: '', confirmPassword: '' });

  const update = (k, v) => setForm(f => ({ ...f, [k]: v }));

  async function handleVerify() {
    if (!societyId.trim()) return toast.error('Enter your Society ID');
    setVerifying(true);
    try {
      const res = await verifySociety(societyId.trim().toUpperCase());
      setSociety(res.data.data);
      setStep(2);
      toast.success(`Found: ${res.data.data.name}`);
    } catch (err) {
      toast.error(err.response?.data?.error || 'Society ID not found. Try GREENVALLEY-2845 for demo.');
    }
    setVerifying(false);
  }

  async function handleSubmit() {
    if (!form.name || !form.email || !form.password) return toast.error('Please fill all required fields');
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters');
    if (form.password !== form.confirmPassword) return toast.error('Passwords do not match');
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => { if (k !== 'confirmPassword') fd.append(k, v); });
      fd.append('societyId', society.societyId);
      if (photo) fd.append('photo', photo);
      const res = await registerResident(fd);
      loginUser({ ...res.data.data, role: 'resident' }, res.data.token);
      toast.success(res.data.message);
      navigate('/resident/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed');
    }
    setSubmitting(false);
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -100, left: '-10%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(45,212,191,0.15) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 480, position: 'relative' }} className="fade-in">
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, marginBottom: 20 }}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: 'var(--accent-grad)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>🏘️</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>SocietyHub</span>
          </Link>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Join your society</h1>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>Verify your Society ID to get started</p>
        </div>

        <div className="glass" style={{ borderRadius: 18, padding: 28, boxShadow: 'var(--shadow)' }}>
          {step === 1 && (
            <div className="fade-in">
              <Input label="Society ID" value={societyId} onChange={e => setSocietyId(e.target.value.toUpperCase())} placeholder="e.g. GREENVALLEY-2845" required />
              <div style={{ fontSize: 11.5, color: 'var(--muted2)', marginBottom: 18, marginTop: -8 }}>Get this from your Society Owner or notice board. Demo ID: <strong style={{ color: 'var(--accent2)' }}>GREENVALLEY-2845</strong></div>
              <Btn variant="primary" fullWidth onClick={handleVerify} disabled={verifying} style={{ justifyContent: 'center' }}>
                {verifying ? <><Spinner size={14} /> Verifying...</> : 'Verify society →'}
              </Btn>
            </div>
          )}

          {step === 2 && society && (
            <div className="fade-in">
              <div style={{ background: 'var(--green-soft)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 12, padding: '14px 16px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 22 }}>✅</span>
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 600 }}>{society.name}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{society.city}, {society.state} · {society.flats} flats</div>
                </div>
              </div>

              <Input label="Full name" value={form.name} onChange={e => update('name', e.target.value)} placeholder="Priya Sharma" required />
              <Input label="Email" type="email" value={form.email} onChange={e => update('email', e.target.value)} placeholder="priya@email.com" required />
              <Input label="Mobile number" value={form.mobile} onChange={e => update('mobile', e.target.value)} placeholder="+91 98765 43210" required />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <Input label="Flat number" value={form.flat} onChange={e => update('flat', e.target.value)} placeholder="A-101" />
                <Input label="Building/Block" value={form.building} onChange={e => update('building', e.target.value)} placeholder="Block A" />
              </div>
              <Input label="Emergency contact (optional)" value={form.emergencyContact} onChange={e => update('emergencyContact', e.target.value)} placeholder="+91 98765 00000" />
              <Input label="Password" type="password" value={form.password} onChange={e => update('password', e.target.value)} placeholder="Min. 6 characters" required />
              <Input label="Confirm password" type="password" value={form.confirmPassword} onChange={e => update('confirmPassword', e.target.value)} placeholder="Re-enter password" required />

              <div style={{ marginBottom: 18 }}>
                <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginBottom: 6, display: 'block' }}>Profile photo (optional)</label>
                <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0])} style={{ fontSize: 12.5, color: 'var(--muted)' }} />
              </div>

              <div style={{ display: 'flex', gap: 10 }}>
                <Btn variant="outline" onClick={() => setStep(1)}>← Back</Btn>
                <Btn variant="primary" fullWidth onClick={handleSubmit} disabled={submitting} style={{ justifyContent: 'center' }}>
                  {submitting ? <><Spinner size={14} /> Joining...</> : 'Join society'}
                </Btn>
              </div>
            </div>
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--muted)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--accent2)', fontWeight: 500 }}>Log in</Link>
          {' · '}
          Registering as owner? <Link to="/register-society" style={{ color: 'var(--accent2)', fontWeight: 500 }}>Register society</Link>
        </div>
      </div>
    </div>
  );
}
