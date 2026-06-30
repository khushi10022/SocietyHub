import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useData } from '../../context/DataContext';
import { Card, CardHeader, CardBody, Btn, Tag, Avatar, EmptyState } from '../../components/common/UI';
import { approveResident, suspendResident, removeResident } from '../../utils/api';
import { timeAgo } from '../../utils/helpers';

export default function OwnerResidents() {
  const { residents, fetchAll } = useData();
  const [search, setSearch] = useState('');

  const filtered = residents.filter(r => !search || r.name?.toLowerCase().includes(search.toLowerCase()) || r.flat?.toLowerCase().includes(search.toLowerCase()));

  async function handleApprove(id) {
    try { await approveResident(id); toast.success('Resident approved'); fetchAll(); } catch { toast.error('Failed'); }
  }
  async function handleSuspend(id) {
    try { await suspendResident(id); toast.success('Resident suspended'); fetchAll(); } catch { toast.error('Failed'); }
  }
  async function handleRemove(id, name) {
    if (!window.confirm(`Remove ${name} from the society?`)) return;
    try { await removeResident(id); toast.success('Resident removed'); fetchAll(); } catch { toast.error('Failed'); }
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Residents</h1>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>{residents.length} registered residents</p>
        </div>
        <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by name or flat..." style={{ background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 10, color: 'var(--text)', fontSize: 13, padding: '9px 14px', width: 220 }} />
      </div>

      <Card>
        <CardBody style={{ padding: 0 }}>
          {filtered.length === 0 ? <EmptyState icon="👥" title="No residents found" /> : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)' }}>
                    {['Resident', 'Flat', 'Contact', 'Points', 'Joined', 'Status', 'Actions'].map(h => (
                      <th key={h} style={{ textAlign: 'left', padding: '12px 16px', fontSize: 11, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map(r => (
                    <tr key={r.id} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <Avatar name={r.name} size={32} src={r.photoUrl} />
                          <div>
                            <div style={{ fontWeight: 500 }}>{r.name}</div>
                            <div style={{ fontSize: 11, color: 'var(--muted)' }}>{r.email}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', color: 'var(--muted)' }}>{r.flat || '—'} {r.building && `· ${r.building}`}</td>
                      <td style={{ padding: '12px 16px', color: 'var(--muted)' }}>{r.phone || '—'}</td>
                      <td style={{ padding: '12px 16px' }}><Tag color="var(--amber)" bg="rgba(245,158,11,0.1)">{r.points || 0} pts</Tag></td>
                      <td style={{ padding: '12px 16px', color: 'var(--muted)' }}>{timeAgo(r.createdAt)}</td>
                      <td style={{ padding: '12px 16px' }}>
                        {r.suspended ? <Tag color="var(--red)" bg="rgba(239,68,68,0.1)">Suspended</Tag> :
                          r.approved ? <Tag color="var(--green)" bg="rgba(34,197,94,0.1)">Active</Tag> :
                          <Tag color="var(--amber)" bg="rgba(245,158,11,0.1)">Pending</Tag>}
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', gap: 6 }}>
                          {!r.approved && <Btn size="xs" variant="green" onClick={() => handleApprove(r.id)}>Approve</Btn>}
                          {r.approved && !r.suspended && <Btn size="xs" variant="outline" onClick={() => handleSuspend(r.id)}>Suspend</Btn>}
                          <Btn size="xs" variant="danger" onClick={() => handleRemove(r.id, r.name)}>Remove</Btn>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
