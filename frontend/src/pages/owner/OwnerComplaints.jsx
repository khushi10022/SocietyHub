import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Card, CardHeader, CardBody, EmptyState } from '../../components/common/UI';
import IssueCard from '../../components/shared/IssueCard';

export default function OwnerComplaints() {
  const { issues } = useData();
  const [statusFilter, setStatusFilter] = useState('all');
  const [catFilter, setCatFilter] = useState('all');
  const [search, setSearch] = useState('');

  const categories = [...new Set(issues.map(i => i.category))];

  const filtered = issues.filter(i => {
    if (statusFilter !== 'all' && i.status !== statusFilter) return false;
    if (catFilter !== 'all' && i.category !== catFilter) return false;
    if (search && !i.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  }).sort((a, b) => b.createdAt - a.createdAt);

  const selectStyle = { background: 'var(--bg3)', border: '1px solid var(--border2)', borderRadius: 8, color: 'var(--text)', fontSize: 12.5, padding: '7px 12px', outline: 'none' };

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Complaints</h1>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 24 }}>{filtered.length} of {issues.length} complaints</p>

      <Card>
        <CardHeader title="All complaints" icon="📋" right={
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search..." style={{ ...selectStyle, width: 140 }} />
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={selectStyle}>
              <option value="all">All status</option>
              <option value="Open">Open</option>
              <option value="Assigned">Assigned</option>
              <option value="In progress">In progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            <select value={catFilter} onChange={e => setCatFilter(e.target.value)} style={selectStyle}>
              <option value="all">All categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        } />
        <CardBody>
          {filtered.length === 0 ? <EmptyState icon="📭" title="No complaints match your filters" /> :
            filtered.map(issue => <IssueCard key={issue.id} issue={issue} />)}
        </CardBody>
      </Card>
    </div>
  );
}
