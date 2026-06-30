import React from 'react';

export function Card({ children, style, hover, onClick, className }) {
  return (
    <div
      onClick={onClick}
      className={className}
      style={{
        background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r)',
        overflow: 'hidden', transition: 'var(--transition)', cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
      onMouseEnter={hover ? (e) => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow)'; } : undefined}
      onMouseLeave={hover ? (e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; } : undefined}
    >
      {children}
    </div>
  );
}

export function CardHeader({ title, icon, right, sub }) {
  return (
    <div style={{ padding: '16px 20px 14px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
          {icon && <span>{icon}</span>}{title}
        </div>
        {sub && <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 3 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

export function CardBody({ children, style }) {
  return <div style={{ padding: '16px 20px', ...style }}>{children}</div>;
}

export function Tag({ children, color, bg, size = 'sm' }) {
  const sizes = { sm: { fontSize: 10, padding: '2px 8px' }, md: { fontSize: 11, padding: '3px 10px' } };
  return <span style={{ borderRadius: 20, fontWeight: 500, background: bg || 'var(--bg3)', color: color || 'var(--muted)', whiteSpace: 'nowrap', display: 'inline-block', ...sizes[size] }}>{children}</span>;
}

export function Btn({ children, onClick, variant = 'outline', size = 'md', disabled, style, type, fullWidth }) {
  const base = { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 7, borderRadius: 10, fontFamily: 'var(--font-body)', fontWeight: 500, cursor: disabled ? 'not-allowed' : 'pointer', transition: 'var(--transition)', border: 'none', opacity: disabled ? 0.5 : 1, width: fullWidth ? '100%' : 'auto' };
  const sizes = { xs: { padding: '4px 10px', fontSize: 11 }, sm: { padding: '6px 14px', fontSize: 12.5 }, md: { padding: '9px 20px', fontSize: 13.5 }, lg: { padding: '12px 28px', fontSize: 15 } };
  const variants = {
    primary: { background: 'var(--accent-grad)', color: '#fff', boxShadow: '0 4px 14px rgba(99,102,241,0.35)' },
    solid: { background: 'var(--accent)', color: '#fff' },
    outline: { background: 'transparent', color: 'var(--text)', border: '1px solid var(--border2)' },
    green: { background: 'var(--green)', color: '#fff', fontWeight: 600 },
    danger: { background: 'var(--red-soft)', color: 'var(--red)', border: '1px solid rgba(239,68,68,0.25)' },
    ghost: { background: 'transparent', color: 'var(--muted)' },
    glass: { background: 'rgba(255,255,255,0.08)', color: '#fff', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.15)' },
  };
  return (
    <button type={type || 'button'} onClick={onClick} disabled={disabled}
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}
      onMouseEnter={e => { if (!disabled) e.currentTarget.style.transform = 'translateY(-1px)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; }}
    >{children}</button>
  );
}

export function Spinner({ size = 18, color }) {
  return <div style={{ width: size, height: size, border: `2px solid ${color ? color + '33' : 'rgba(255,255,255,0.1)'}`, borderTopColor: color || 'var(--accent)', borderRadius: '50%', animation: 'spin 0.7s linear infinite', display: 'inline-block', flexShrink: 0 }} />;
}

export function StatCard({ label, value, sub, color, icon, trend }) {
  return (
    <Card hover style={{ padding: '18px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
        <div style={{ fontSize: 11.5, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{label}</div>
        {icon && <span style={{ fontSize: 16, opacity: 0.7 }}>{icon}</span>}
      </div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, color: color || 'var(--text)' }}>{value}</div>
      {sub && <div style={{ fontSize: 11.5, color: 'var(--muted)', marginTop: 4 }}>{sub}</div>}
    </Card>
  );
}

export function Input({ label, value, onChange, placeholder, type = 'text', required, icon, name, style }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginBottom: 6, display: 'block' }}>{label}{required && <span style={{ color: 'var(--red)' }}> *</span>}</label>}
      <div style={{ position: 'relative' }}>
        {icon && <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', fontSize: 14, color: 'var(--muted)' }}>{icon}</span>}
        <input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} required={required}
          style={{ width: '100%', background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 10, color: 'var(--text)', fontSize: 13.5, padding: icon ? '11px 12px 11px 36px' : '11px 14px', outline: 'none', transition: 'var(--transition)', fontFamily: 'inherit', ...style }}
          onFocus={e => e.target.style.borderColor = 'var(--accent)'}
          onBlur={e => e.target.style.borderColor = 'var(--border2)'}
        />
      </div>
    </div>
  );
}

export function Select({ label, value, onChange, options, required, name }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginBottom: 6, display: 'block' }}>{label}{required && <span style={{ color: 'var(--red)' }}> *</span>}</label>}
      <select name={name} value={value} onChange={onChange} required={required}
        style={{ width: '100%', background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 10, color: value ? 'var(--text)' : 'var(--muted)', fontSize: 13.5, padding: '11px 14px', outline: 'none', fontFamily: 'inherit' }}>
        <option value="">Select...</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

export function Textarea({ label, value, onChange, placeholder, required, rows = 4 }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ fontSize: 12, fontWeight: 500, color: 'var(--muted)', marginBottom: 6, display: 'block' }}>{label}{required && <span style={{ color: 'var(--red)' }}> *</span>}</label>}
      <textarea value={value} onChange={onChange} placeholder={placeholder} required={required} rows={rows}
        style={{ width: '100%', background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 10, color: 'var(--text)', fontSize: 13.5, padding: '11px 14px', outline: 'none', resize: 'vertical', fontFamily: 'inherit' }} />
    </div>
  );
}

export function Avatar({ name, size = 36, src, color }) {
  const colors = ['#6366f1', '#22c55e', '#f59e0b', '#ec4899', '#06b6d4', '#a78bfa'];
  const c = color || colors[(name?.charCodeAt(0) || 0) % colors.length];
  return src ? (
    <img src={src} alt={name} style={{ width: size, height: size, borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }} />
  ) : (
    <div style={{ width: size, height: size, borderRadius: '50%', background: `${c}22`, color: c, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: size * 0.38, fontWeight: 700, flexShrink: 0 }}>
      {name?.slice(0, 2).toUpperCase() || '??'}
    </div>
  );
}

export function Skeleton({ width = '100%', height = 16, style }) {
  return <div className="skeleton" style={{ width, height, ...style }} />;
}

export function Badge({ children, color }) {
  return <span style={{ fontSize: 11, padding: '3px 10px', borderRadius: 20, background: `${color || 'var(--accent)'}1a`, color: color || 'var(--accent)', fontWeight: 600 }}>{children}</span>;
}

export function EmptyState({ icon, title, sub, action }) {
  return (
    <div style={{ textAlign: 'center', padding: '48px 20px', color: 'var(--muted)' }}>
      <div style={{ fontSize: 40, marginBottom: 14 }}>{icon}</div>
      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-dim)', marginBottom: 4 }}>{title}</div>
      {sub && <div style={{ fontSize: 12.5 }}>{sub}</div>}
      {action && <div style={{ marginTop: 16 }}>{action}</div>}
    </div>
  );
}
