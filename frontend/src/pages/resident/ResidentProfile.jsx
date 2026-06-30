import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Card, CardHeader, CardBody, Avatar, StatCard, Tag } from '../../components/common/UI';
import { computeBadge, timeAgo } from '../../utils/helpers';
import IssueCard from '../../components/shared/IssueCard';

export default function ResidentProfile() {
  const { user } = useAuth();
  const { issues } = useData();
  const myIssues = issues.filter(i => i.reporterId === user?.id);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 24 }}>My profile</h1>

      <Card style={{ marginBottom: 20 }}>
        <CardBody style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
          <Avatar name={user?.name} size={72} src={user?.photoUrl} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 700 }}>{user?.name}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{user?.email}</div>
            <div style={{ display: 'flex', gap: 8, marginTop: 10, flexWrap: 'wrap' }}>
              <Tag color="var(--accent2)" bg="rgba(99,102,241,0.1)">{user?.flat || 'No flat set'}</Tag>
              {user?.building && <Tag>{user.building}</Tag>}
              <Tag color="var(--amber)" bg="rgba(245,158,11,0.1)">{computeBadge(user?.points || 0)}</Tag>
            </div>
          </div>
        </CardBody>
      </Card>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(150px,1fr))', gap: 14, marginBottom: 20 }}>
        <StatCard label="Total points" value={user?.points || 0} color="var(--amber)" icon="🏆" />
        <StatCard label="Reports filed" value={user?.reports || 0} color="var(--accent2)" icon="📋" />
        <StatCard label="Verifications" value={user?.verifications || 0} color="var(--purple)" icon="✅" />
        <StatCard label="Member since" value={user?.createdAt ? timeAgo(user.createdAt) : '—'} color="var(--text)" icon="📅" />
      </div>

      <Card style={{ marginBottom: 20 }}>
        <CardHeader title="Contact details" icon="📞" />
        <CardBody>
          {[['Phone', user?.phone || '—'], ['Emergency contact', user?.emergencyContact || 'Not set'], ['Flat', user?.flat || '—'], ['Building', user?.building || '—']].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '9px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
              <span style={{ color: 'var(--muted)' }}>{k}</span><span>{v}</span>
            </div>
          ))}
        </CardBody>
      </Card>

      <Card>
        <CardHeader title="Complaint history" icon="📜" />
        <CardBody>
          {myIssues.length === 0 ? <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 13, padding: 20 }}>No complaints filed yet</div> :
            myIssues.map(issue => <IssueCard key={issue.id} issue={issue} />)}
        </CardBody>
      </Card>
    </div>
  );
}
