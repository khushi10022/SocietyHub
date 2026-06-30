import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Card, CardHeader, CardBody, Btn, StatCard, Tag, Avatar } from '../../components/common/UI';
import { timeAgo, computeBadge } from '../../utils/helpers';
import IssueCard from '../../components/shared/IssueCard';

export default function ResidentDashboard() {
  const { user } = useAuth();
  const { issues, notices, residents } = useData();
  const navigate = useNavigate();

  const myIssues = issues.filter(i => i.reporterId === user?.id);
  const nearbyIssues = issues.filter(i => i.reporterId !== user?.id).slice(0, 4);
  const myRank = [...residents].sort((a, b) => (b.points || 0) - (a.points || 0)).findIndex(r => r.id === user?.id) + 1;
  const recentNotices = notices.slice(0, 3);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 26, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Hi {user?.name?.split(' ')[0]} 👋</h1>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>{user?.flat} {user?.building && `· ${user.building}`}</p>
        </div>
        <Btn variant="primary" onClick={() => navigate('/resident/report')}>📸 Report an issue</Btn>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(160px,1fr))', gap: 14, marginBottom: 26 }}>
        <StatCard label="My points" value={user?.points || 0} sub={computeBadge(user?.points || 0)} color="var(--amber)" icon="🏆" />
        <StatCard label="My rank" value={`#${myRank || '—'}`} sub={`of ${residents.length} residents`} color="var(--accent2)" icon="📊" />
        <StatCard label="My reports" value={myIssues.length} sub={`${myIssues.filter(i => i.status === 'Resolved').length} resolved`} color="var(--green)" icon="📋" />
        <StatCard label="Verifications" value={user?.verifications || 0} sub="Issues you confirmed" color="var(--purple)" icon="✅" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="dash-grid">
        <Card>
          <CardHeader title="My recent complaints" icon="📋" right={<Btn size="sm" variant="outline" onClick={() => navigate('/resident/complaints')}>View all</Btn>} />
          <CardBody>
            {myIssues.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>
                <div style={{ fontSize: 30, marginBottom: 10 }}>📭</div>
                <div style={{ fontSize: 13 }}>No reports yet</div>
                <Btn variant="outline" size="sm" onClick={() => navigate('/resident/report')} style={{ marginTop: 12 }}>Report your first issue</Btn>
              </div>
            ) : myIssues.slice(0, 4).map(issue => <IssueCard key={issue.id} issue={issue} />)}
          </CardBody>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Card>
            <CardHeader title="Society announcements" icon="📢" right={<Btn size="sm" variant="outline" onClick={() => navigate('/resident/notices')}>View all</Btn>} />
            <CardBody>
              {recentNotices.length === 0 ? <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 13, padding: 16 }}>No notices yet</div> :
                recentNotices.map(n => (
                  <div key={n.id} style={{ padding: '9px 0', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{n.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 2 }}>{n.type} · {timeAgo(n.createdAt)}</div>
                  </div>
                ))}
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="Nearby complaints" icon="📍" right={<Btn size="sm" variant="outline" onClick={() => navigate('/resident/map')}>Map</Btn>} />
            <CardBody>
              {nearbyIssues.length === 0 ? <div style={{ textAlign: 'center', color: 'var(--muted)', fontSize: 13, padding: 16 }}>No nearby issues</div> :
                nearbyIssues.map(issue => <IssueCard key={issue.id} issue={issue} />)}
            </CardBody>
          </Card>
        </div>
      </div>
      <style>{`@media (max-width: 900px) { .dash-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
