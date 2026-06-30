import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Card, CardHeader, CardBody, Btn, Tag, Input, Select, Textarea, EmptyState, Spinner } from '../common/UI';
import { createNotice, deleteNotice } from '../../utils/api';
import { timeAgo } from '../../utils/helpers';

const TYPES = ['General', 'Water shutdown', 'Electricity notice', 'Maintenance', 'Event', 'Festival', 'Security alert'];
const TYPE_ICON = { 'General': '📋', 'Water shutdown': '💧', 'Electricity notice': '⚡', 'Maintenance': '🔧', 'Event': '🎉', 'Festival': '🎊', 'Security alert': '🚨' };

export default function SharedNoticesPage() {
  const { isOwner } = useAuth();
  const { notices, fetchAll } = useData();
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ title: '', content: '', type: 'General', priority: 'Normal' });

  async function handleSubmit() {
    if (!form.title || !form.content) return toast.error('Please fill title and content');
    setSubmitting(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      await createNotice(fd);
      toast.success('Notice published to all residents');
      setForm({ title: '', content: '', type: 'General', priority: 'Normal' });
      setShowForm(false);
      fetchAll();
    } catch { toast.error('Failed to publish'); }
    setSubmitting(false);
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this notice?')) return;
    try { await deleteNotice(id); toast.success('Notice deleted'); fetchAll(); } catch { toast.error('Failed'); }
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Notice board</h1>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>{notices.length} active notices</p>
        </div>
        {isOwner && <Btn variant="primary" onClick={() => setShowForm(s => !s)}>{showForm ? 'Cancel' : '+ New notice'}</Btn>}
      </div>

      {showForm && isOwner && (
        <Card style={{ marginBottom: 20 }} className="fade-in">
          <CardHeader title="Publish new notice" icon="📢" />
          <CardBody>
            <Input label="Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Water supply shutdown — Sunday 10AM-2PM" required />
            <Textarea label="Content" value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} placeholder="Provide full details..." required />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <Select label="Type" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} options={TYPES} />
              <Select label="Priority" value={form.priority} onChange={e => setForm(f => ({ ...f, priority: e.target.value }))} options={['Normal', 'High', 'Urgent']} />
            </div>
            <Btn variant="primary" onClick={handleSubmit} disabled={submitting} fullWidth style={{ justifyContent: 'center', marginTop: 4 }}>
              {submitting ? <><Spinner size={14} /> Publishing...</> : 'Publish to all residents'}
            </Btn>
          </CardBody>
        </Card>
      )}

      {notices.length === 0 ? (
        <Card><CardBody><EmptyState icon="📭" title="No notices yet" sub="Society announcements will appear here" /></CardBody></Card>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {notices.map(n => (
            <Card key={n.id} hover>
              <CardBody style={{ display: 'flex', gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{TYPE_ICON[n.type] || '📋'}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 600 }}>{n.title}</div>
                    {isOwner && <button onClick={() => handleDelete(n.id)} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer', fontSize: 16, flexShrink: 0 }}>×</button>}
                  </div>
                  <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.6, margin: '6px 0 10px' }}>{n.content}</p>
                  {n.imageUrl && <img src={n.imageUrl} alt="" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', borderRadius: 10, marginBottom: 10 }} />}
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <Tag color="var(--accent2)" bg="rgba(99,102,241,0.1)">{n.type}</Tag>
                    {n.priority !== 'Normal' && <Tag color="var(--red)" bg="rgba(239,68,68,0.1)">{n.priority}</Tag>}
                    <span style={{ fontSize: 11, color: 'var(--muted2)' }}>{n.author} · {timeAgo(n.createdAt)}</span>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
