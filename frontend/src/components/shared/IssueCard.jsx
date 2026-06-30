import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Tag, Avatar } from '../common/UI';
import { upvoteIssue } from '../../utils/api';
import { timeAgo, CAT_EMOJI, STATUS_COLOR, SEV_COLOR } from '../../utils/helpers';
import { useData } from '../../context/DataContext';
import IssueDetailModal from './IssueDetailModal';

export default function IssueCard({ issue }) {
  const { fetchAll } = useData();
  const [voting, setVoting] = useState(false);
  const [showDetail, setShowDetail] = useState(false);

  async function handleUpvote(e) {
    e.stopPropagation();
    setVoting(true);
    try {
      const res = await upvoteIssue(issue.id);
      toast.success(`Verified! ${res.data.upvotes} confirmations${res.data.verified ? ' — priority raised' : ''}`);
      fetchAll();
    } catch (err) {
      toast.error(err.response?.data?.error || 'Already verified');
    }
    setVoting(false);
  }

  const emoji = CAT_EMOJI[issue.category] || '📌';
  const statusColor = STATUS_COLOR[issue.status] || 'var(--muted)';
  const sevColor = SEV_COLOR[issue.severity] || 'var(--muted)';

  return (
    <>
      <div onClick={() => setShowDetail(true)} style={{ padding: '14px 0', borderBottom: '1px solid var(--border)', display: 'flex', gap: 12, alignItems: 'flex-start', cursor: 'pointer' }}>
        <div style={{ width: 52, height: 52, borderRadius: 10, background: 'var(--bg3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0, overflow: 'hidden' }}>
          {issue.imageUrl ? <img src={issue.imageUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : emoji}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 13.5, fontWeight: 500, marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{issue.title}</div>
          <div style={{ fontSize: 11.5, color: 'var(--muted)', marginBottom: 7 }}>
            👤 {issue.reporter} · {timeAgo(issue.createdAt)} · {issue.authority || 'Pending routing'}
          </div>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            <Tag color={statusColor} bg={`${statusColor}1f`}>{issue.status}</Tag>
            <Tag color="var(--purple)" bg="rgba(167,139,250,0.12)">{issue.category}</Tag>
            <Tag color={sevColor} bg={`${sevColor}1f`}>{issue.severity}</Tag>
            {issue.duplicateInfo?.isDuplicate && <Tag color="var(--amber)" bg="rgba(245,158,11,0.12)">Possible duplicate</Tag>}
          </div>
        </div>
        <button onClick={handleUpvote} disabled={voting}
          style={{ background: 'transparent', border: '1px solid var(--border2)', borderRadius: 8, color: 'var(--muted)', padding: '5px 11px', fontSize: 11.5, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4, fontFamily: 'inherit', flexShrink: 0 }}>
          ▲ {issue.upvotes || 0}
        </button>
      </div>
      {showDetail && <IssueDetailModal issue={issue} onClose={() => setShowDetail(false)} />}
    </>
  );
}
