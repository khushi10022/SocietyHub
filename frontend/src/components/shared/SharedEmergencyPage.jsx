import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Card, CardBody, Btn, Input, EmptyState, Spinner } from '../common/UI';
import { createEmergencyContact, deleteEmergencyContact } from '../../utils/api';

export default function SharedEmergencyPage() {
  const { isOwner } = useAuth();
  const { emergencyContacts, fetchAll } = useData();
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: '', type: 'Other', phone: '', icon: '📞' });

  async function handleSubmit() {
    if (!form.name || !form.phone) return toast.error('Fill name and phone');
    setSubmitting(true);
    try {
      await createEmergencyContact(form);
      toast.success('Emergency contact added');
      setForm({ name: '', type: 'Other', phone: '', icon: '📞' });
      setShowForm(false);
      fetchAll();
    } catch { toast.error('Failed'); }
    setSubmitting(false);
  }

  async function handleDelete(id) {
    if (!window.confirm('Remove this contact?')) return;
    try { await deleteEmergencyContact(id); toast.success('Removed'); fetchAll(); } catch { toast.error('Failed'); }
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>🚨 Emergency contacts</h1>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>Always accessible, one tap away</p>
        </div>
        {isOwner && <Btn variant="primary" onClick={() => setShowForm(s => !s)}>{showForm ? 'Cancel' : '+ Add contact'}</Btn>}
      </div>

      {showForm && isOwner && (
        <Card style={{ marginBottom: 20 }} className="fade-in">
          <CardBody>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Input label="Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Local Police Station" required />
              <Input label="Phone" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="100" required />
            </div>
            <Input label="Icon emoji" value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))} placeholder="🚔" />
            <Btn variant="primary" onClick={handleSubmit} disabled={submitting} fullWidth style={{ justifyContent: 'center', marginTop: 4 }}>
              {submitting ? <><Spinner size={14} /> Adding...</> : 'Add contact'}
            </Btn>
          </CardBody>
        </Card>
      )}

      {emergencyContacts.length === 0 ? <EmptyState icon="🚨" title="No emergency contacts configured" /> : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(220px,1fr))', gap: 16 }}>
          {emergencyContacts.map(c => (
            <a key={c.id} href={`tel:${c.phone}`} style={{ display: 'block' }}>
              <Card hover style={{ padding: 20, textAlign: 'center', position: 'relative' }}>
                {isOwner && <button onClick={e => { e.preventDefault(); handleDelete(c.id); }} style={{ position: 'absolute', top: 10, right: 10, background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 16 }}>×</button>}
                <div style={{ width: 56, height: 56, borderRadius: 16, background: `${c.color}1f`, color: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, margin: '0 auto 14px' }}>{c.icon}</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>{c.name}</div>
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: c.color }}>{c.phone}</div>
              </Card>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
