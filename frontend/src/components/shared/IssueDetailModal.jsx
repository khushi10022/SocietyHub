import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Btn, Tag, Spinner, Select } from '../common/UI';
import { updateIssueStatus, draftAiResponse, assignIssue } from '../../utils/api';
import { STATUS_COLOR, SEV_COLOR, CAT_EMOJI, timeAgo } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';

export default function IssueDetailModal({ issue, onClose }) {
  const { isOwner } = useAuth();
  const { fetchAll, residents } = useData();
  const [updating, setUpdating] = useState(false);
  const [drafting, setDrafting] = useState(false);
  const [draft, setDraft] = useState('');
  const [assignTo, setAssignTo] = useState('');

  async function changeStatus(status) {
    setUpdating(true);
    try {
      await updateIssueStatus(issue.id, status, `Status changed to ${status} by owner`);
      toast.success(`Marked as ${status}`);
      fetchAll();
      if (status === 'Resolved') onClose();
    } catch {
      toast.error('Failed to update status');
    }
    setUpdating(false);
  }

  async function getAiDraft() {
    setDrafting(true);
    try {
      const res = await draftAiResponse(issue.id);
      setDraft(res.data.data.draft);
    } catch {
      setDraft(`Thank you for reporting this issue. We have logged it and routed it to ${issue.authority} for resolution.`);
    }
    setDrafting(false);
  }

  async function handleAssign() {
    if (!assignTo) return;
    try {
      await assignIssue(issue.id, assignTo);
      toast.success(`Assigned to ${assignTo}`);
      fetchAll();
    } catch { toast.error('Failed to assign'); }
  }

  const timeline = issue.timeline || [{ status: issue.status, timestamp: issue.createdAt, note: 'Issue reported' }];
  const steps = ['Open', 'Assigned', 'In progress', 'Resolved'];
  const currentStep = steps.indexOf(issue.status);

  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
      <div onClick={e => e.stopPropagation()} className="fade-in-scale" style={{ background: 'var(--card)', border: '1px solid var(--border2)', borderRadius: 18, width: '100%', maxWidth: 580, maxHeight: '88vh', overflowY: 'auto' }}>
        <div style={{ padding: '18px 22px 14px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 600 }}>{issue.title}</span>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--muted)', fontSize: 22, cursor: 'pointer', flexShrink: 0 }}>×</button>
        </div>

        <div style={{ padding: 22 }}>
          {issue.imageUrl ? <img src={issue.imageUrl} alt="" style={{ width: '100%', maxHeight: 220, objectFit: 'cover', borderRadius: 12, marginBottom: 18 }} /> :
            <div style={{ height: 90, background: 'var(--bg3)', borderRadius: 12, marginBottom: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 38 }}>{CAT_EMOJI[issue.category] || '📌'}</div>}

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            <Tag color={STATUS_COLOR[issue.status]} bg={`${STATUS_COLOR[issue.status]}1f`} size="md">{issue.status}</Tag>
            <Tag color="var(--purple)" bg="rgba(167,139,250,0.12)" size="md">{issue.category}</Tag>
            <Tag color={SEV_COLOR[issue.severity]} bg={`${SEV_COLOR[issue.severity]}1f`} size="md">{issue.severity}</Tag>
            <Tag size="md">▲ {issue.upvotes || 0} verified</Tag>
            {issue.sentiment && <Tag color="var(--amber)" bg="rgba(245,158,11,0.1)" size="md">😟 {issue.sentiment}</Tag>}
          </div>

          <p style={{ fontSize: 13.5, color: 'var(--text-dim)', marginBottom: 16, lineHeight: 1.6 }}>{issue.description || 'No description provided.'}</p>

          <div style={{ display: 'flex', gap: 16, fontSize: 12, color: 'var(--muted)', marginBottom: 18, flexWrap: 'wrap' }}>
            <span>📍 {issue.lat?.toFixed(4)}, {issue.lng?.toFixed(4)}</span>
            <span>👤 {issue.reporter}</span>
            <span>🏢 {issue.authority}</span>
          </div>

          {issue.duplicateInfo?.isDuplicate && (
            <div style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 10, padding: '10px 14px', marginBottom: 16, fontSize: 12.5, color: 'var(--amber)' }}>
              ⚠️ {issue.duplicateInfo.suggestion}
            </div>
          )}

          {issue.aiClassification && (
            <div style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.18)', borderRadius: 12, padding: '12px 16px', marginBottom: 18 }}>
              <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--accent2)', marginBottom: 9, display: 'flex', alignItems: 'center', gap: 5 }}>✦ Gemini AI Analysis</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5px 16px', fontSize: 12.5 }}>
                <span style={{ color: 'var(--muted)' }}>Confidence</span><span style={{ color: 'var(--green)' }}>{issue.aiClassification.confidence}%</span>
                <span style={{ color: 'var(--muted)' }}>Urgency</span><span>{issue.aiClassification.urgencyScore}/10</span>
                {issue.aiClassification.estimatedAffectedPeople && <><span style={{ color: 'var(--muted)' }}>Affected</span><span>~{issue.aiClassification.estimatedAffectedPeople}</span></>}
              </div>
            </div>
          )}

          {/* Timeline */}
          <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, marginBottom: 18 }}>
            <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 14 }}>Resolution timeline</div>
            {steps.map((step, i) => {
              const entry = timeline.find(t => t.status === step);
              const done = i <= currentStep;
              return (
                <div key={step} style={{ display: 'flex', gap: 12, paddingBottom: i < steps.length - 1 ? 16 : 0, position: 'relative' }}>
                  {i < steps.length - 1 && <div style={{ position: 'absolute', left: 9, top: 20, width: 2, bottom: 0, background: done ? 'rgba(34,197,94,0.3)' : 'var(--border)' }} />}
                  <div style={{ width: 20, height: 20, borderRadius: '50%', flexShrink: 0, background: done ? 'var(--green)' : 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, marginTop: 2, color: '#fff' }}>{done ? '✓' : ''}</div>
                  <div>
                    <div style={{ fontSize: 13, color: done ? 'var(--text)' : 'var(--muted)' }}>{step}</div>
                    {entry && <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{entry.note} · {timeAgo(entry.timestamp)}</div>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Owner controls */}
          {isOwner && issue.status !== 'Resolved' && (
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16 }}>
              <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>Owner controls</div>

              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                {['Assigned', 'In progress', 'Resolved'].map(s => (
                  <Btn key={s} size="sm" variant={issue.status === s ? 'solid' : 'outline'} onClick={() => changeStatus(s)} disabled={updating}>{s}</Btn>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
                <select value={assignTo} onChange={e => setAssignTo(e.target.value)} style={{ flex: 1, background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, color: 'var(--text)', fontSize: 12.5, padding: '8px 10px' }}>
                  <option value="">Assign to staff...</option>
                  <option value="Maintenance Team">Maintenance Team</option>
                  <option value="Security Team">Security Team</option>
                  <option value="External Contractor">External Contractor</option>
                </select>
                <Btn size="sm" variant="outline" onClick={handleAssign}>Assign</Btn>
              </div>

              <Btn size="sm" variant="outline" onClick={getAiDraft} disabled={drafting} fullWidth style={{ justifyContent: 'center', marginBottom: draft ? 10 : 0 }}>
                {drafting ? <><Spinner size={12} /> Drafting...</> : '✦ AI: Draft response to resident'}
              </Btn>
              {draft && <div style={{ background: 'var(--bg3)', borderRadius: 10, padding: 12, fontSize: 12.5, color: 'var(--text-dim)', lineHeight: 1.6 }}>{draft}</div>}
            </div>
          )}

          {issue.status === 'Resolved' && (
            <div style={{ padding: 12, background: 'var(--green-soft)', borderRadius: 10, textAlign: 'center', fontSize: 13, color: 'var(--green)' }}>✓ This issue has been resolved</div>
          )}
        </div>
      </div>
    </div>
  );
}
