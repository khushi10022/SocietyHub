import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Card, CardHeader, CardBody, Btn, EmptyState } from '../../components/common/UI';
import IssueCard from '../../components/shared/IssueCard';

export default function ResidentComplaints() {
  const { user } = useAuth();
  const { issues } = useData();
  const navigate = useNavigate();
  const myIssues = issues.filter(i => i.reporterId === user?.id).sort((a, b) => b.createdAt - a.createdAt);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>My complaints</h1>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>{myIssues.length} reports submitted</p>
        </div>
        <Btn variant="primary" onClick={() => navigate('/resident/report')}>+ Report new issue</Btn>
      </div>

      <Card>
        <CardBody>
          {myIssues.length === 0 ? <EmptyState icon="📭" title="No complaints yet" sub="Your reported issues will appear here" action={<Btn variant="outline" onClick={() => navigate('/resident/report')}>Report your first issue</Btn>} /> :
            myIssues.map(issue => <IssueCard key={issue.id} issue={issue} />)}
        </CardBody>
      </Card>
    </div>
  );
}
