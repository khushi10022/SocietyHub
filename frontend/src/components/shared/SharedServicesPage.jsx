import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Card, CardHeader, CardBody, Btn, Input, Select, EmptyState, Spinner } from '../common/UI';
import { createService, deleteService } from '../../utils/api';
import { SERVICE_PROFESSIONS, PROFESSION_EMOJI } from '../../utils/helpers';

export default function SharedServicesPage() {
  const { isOwner } = useAuth();
  const { services, fetchAll } = useData();
  const [filter, setFilter] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', profession: '', phone: '', whatsapp: '', availability: '24/7', rating: '4.5', timings: '9AM-6PM' });

  const filtered = filter === 'all' ? services : services.filter(s => s.profession === filter);
  const professions = [...new Set(services.map(s => s.profession))];

  async function handleSubmit() {
    if (!form.name || !form.profession || !form.phone) return toast.error('Fill name, profession, phone');
    setSubmitting(true);
    try {
      await createService(form);
      toast.success('Service provider added');
      setForm({ name: '', profession: '', phone: '', whatsapp: '', availability: '24/7', rating: '4.5', timings: '9AM-6PM' });
      setShowForm(false);
      fetchAll();
    } catch { toast.error('Failed to add'); }
    setSubmitting(false);
  }

  async function handleDelete(id) {
    if (!window.confirm('Remove this provider?')) return;
    try { await deleteService(id); toast.success('Removed'); fetchAll(); } catch { toast.error('Failed'); }
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Service directory</h1>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>Verified service providers — one tap to call or message</p>
        </div>
        {isOwner && <Btn variant="primary" onClick={() => setShowForm(s => !s)}>{showForm ? 'Cancel' : '+ Add provider'}</Btn>}
      </div>

      {showForm && isOwner && (
        <Card style={{ marginBottom: 20 }} className="fade-in">
          <CardHeader title="Add service provider" icon="🛠️" />
          <CardBody>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Input label="Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Ramesh Plumber" required />
              <Select label="Profession" value={form.profession} onChange={e => setForm(f => ({ ...f, profession: e.target.value }))} options={SERVICE_PROFESSIONS} required />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Input label="Phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+91 98765 43210" required />
              <Input label="WhatsApp (optional)" value={form.whatsapp} onChange={e => setForm(f => ({ ...f, whatsapp: e.target.value }))} placeholder="Same as phone if blank" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Input label="Availability" value={form.availability} onChange={e => setForm(f => ({ ...f, availability: e.target.value }))} placeholder="24/7" />
              <Input label="Timings" value={form.timings} onChange={e => setForm(f => ({ ...f, timings: e.target.value }))} placeholder="9AM-6PM" />
            </div>
            <Btn variant="primary" onClick={handleSubmit} disabled={submitting} fullWidth style={{ justifyContent: 'center', marginTop: 4 }}>
              {submitting ? <><Spinner size={14} /> Adding...</> : 'Add to directory'}
            </Btn>
          </CardBody>
        </Card>
      )}

      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        <button onClick={() => setFilter('all')} style={{ padding: '6px 14px', borderRadius: 20, border: '1px solid var(--border2)', background: filter === 'all' ? 'var(--accent)' : 'var(--bg3)', color: filter === 'all' ? '#fff' : 'var(--muted)', fontSize: 12, cursor: 'pointer', fontWeight: 500 }}>All</button>
        {professions.map(p => (
          <button key={p} onClick={() => setFilter(p)} style={{ padding: '6px 14px', borderRadius: 20, border: '1px solid var(--border2)', background: filter === p ? 'var(--accent)' : 'var(--bg3)', color: filter === p ? '#fff' : 'var(--muted)', fontSize: 12, cursor: 'pointer', fontWeight: 500 }}>{PROFESSION_EMOJI[p]} {p}</button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState icon="🛠️" title="No service providers yet" />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 16 }}>
          {filtered.map(s => (
            <Card key={s.id} hover>
              <CardBody>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 10 }}>
                  <div style={{ display: 'flex', gap: 10 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{PROFESSION_EMOJI[s.profession] || '🛠️'}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{s.name}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--muted)' }}>{s.profession}</div>
                    </div>
                  </div>
                  {isOwner && <button onClick={() => handleDelete(s.id)} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 16 }}>×</button>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 11.5, color: 'var(--muted)', marginBottom: 14 }}>
                  <span>⭐ {s.rating}</span><span>·</span><span>{s.availability}</span><span>·</span><span>{s.timings}</span>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <a href={`tel:${s.phone}`} style={{ flex: 1 }}><Btn variant="solid" size="sm" fullWidth style={{ justifyContent: 'center' }}>📞 Call</Btn></a>
                  <a href={`https://wa.me/${(s.whatsapp || s.phone).replace(/\D/g, '')}`} target="_blank" rel="noreferrer" style={{ flex: 1 }}>
                    <Btn variant="green" size="sm" fullWidth style={{ justifyContent: 'center' }}>💬 WhatsApp</Btn>
                  </a>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
