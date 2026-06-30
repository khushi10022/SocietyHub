import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Input, Btn, Spinner } from '../../components/common/UI';
import { login } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  const [role, setRole] = useState('resident');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) return toast.error('Enter email and password');
    setSubmitting(true);
    try {
      const res = await login(email, password, role);
      loginUser(res.data.data, res.data.token);
      toast.success(`Welcome back, ${res.data.data.role === 'owner' ? res.data.data.ownerName : res.data.data.name}!`);
      navigate(res.data.data.role === 'owner' ? '/owner/dashboard' : '/resident/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.error || 'Login failed');
    }
    setSubmitting(false);
  }

  function fillDemo(r) {
    setRole(r);
    if (r === 'owner') { setEmail('rajesh@greenvalley.com'); setPassword('demo123'); }
    else { setEmail('priya@demo.com'); setPassword('demo123'); }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24, position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.13) 0%, transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />

      <div style={{ width: '100%', maxWidth: 420, position: 'relative' }} className="fade-in">
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 9, marginBottom: 20 }}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: 'var(--accent-grad)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>🏘️</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700 }}>SocietyHub</span>
          </Link>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 700, marginBottom: 6 }}>Welcome back</h1>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>Log in to your society workspace</p>
        </div>

        <div className="glass" style={{ borderRadius: 18, padding: 28, boxShadow: 'var(--shadow)' }}>
          {/* Role toggle */}
          <div style={{ display: 'flex', background: 'var(--bg3)', borderRadius: 10, padding: 4, marginBottom: 22 }}>
            {['resident', 'owner'].map(r => (
              <button key={r} onClick={() => setRole(r)} style={{ flex: 1, padding: '8px 0', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: 13, fontWeight: 600, fontFamily: 'inherit', background: role === r ? 'var(--accent)' : 'transparent', color: role === r ? '#fff' : 'var(--muted)', transition: 'var(--transition)', textTransform: 'capitalize' }}>
                {r === 'owner' ? '👑 Owner' : '👤 Resident'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@email.com" required />
            <Input label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" required />
            <Btn type="submit" variant="primary" fullWidth disabled={submitting} style={{ justifyContent: 'center', marginTop: 4 }}>
              {submitting ? <><Spinner size={14} /> Logging in...</> : 'Log in →'}
            </Btn>
          </form>

          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <Btn variant="ghost" size="sm" onClick={() => fillDemo('owner')} style={{ flex: 1, justifyContent: 'center', fontSize: 11 }}>Use demo owner</Btn>
            <Btn variant="ghost" size="sm" onClick={() => fillDemo('resident')} style={{ flex: 1, justifyContent: 'center', fontSize: 11 }}>Use demo resident</Btn>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: 20, fontSize: 13, color: 'var(--muted)' }}>
          New society? <Link to="/register-society" style={{ color: 'var(--accent2)', fontWeight: 500 }}>Register here</Link>
          {' · '}
          New resident? <Link to="/register-resident" style={{ color: 'var(--accent2)', fontWeight: 500 }}>Join here</Link>
        </div>
      </div>
    </div>
  );
}
