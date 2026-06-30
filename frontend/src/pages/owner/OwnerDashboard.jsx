import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, CartesianGrid } from 'recharts';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { StatCard, Card, CardHeader, CardBody, Btn, Tag } from '../../components/common/UI';
import { STATUS_COLOR, timeAgo } from '../../utils/helpers';

const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ec4899', '#06b6d4', '#a78bfa'];

export default function OwnerDashboard() {
  const { user } = useAuth();
  const { issues, stats, residents, notices } = useData();
  const navigate = useNavigate();

  const catData = Object.entries(stats.categories || {}).map(([name, value]) => ({ name, value }));
  const monthlyData = Object.entries(stats.monthly || {}).map(([name, value]) => ({ name, value }));
  const recentIssues = [...issues].sort((a, b) => b.createdAt - a.createdAt).slice(0, 5);
  const recentNotices = notices.slice(0, 3);

  return (
    <div style={{ maxWidth: 1300, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, marginBottom: 4 }}>Welcome back, {user?.ownerName?.split(' ')[0]} 👋</h1>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>{user?.name} · {user?.societyId}</p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Btn variant="outline" size="sm" onClick={() => window.print()}>📄 Export report</Btn>
          <Btn variant="primary" size="sm" onClick={() => navigate('/owner/notices')}>+ New announcement</Btn>
        </div>
      </div>

      {/* Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(170px,1fr))', gap: 14, marginBottom: 26 }}>
        <StatCard label="Total residents" value={stats.totalResidents || residents.length} sub="Verified accounts" color="#6366f1" icon="👥" />
        <StatCard label="Total complaints" value={stats.total || 0} sub="This month" color="var(--text)" icon="📋" />
        <StatCard label="Open complaints" value={stats.open || 0} sub="Awaiting action" color="#ef4444" icon="⚠️" />
        <StatCard label="Resolved" value={stats.resolved || 0} sub={`${stats.resolutionRate || 0}% rate`} color="#22c55e" icon="✅" />
        <StatCard label="Emergency requests" value={stats.emergency || 0} sub="Last 30 days" color="#f59e0b" icon="🚨" />
        <StatCard label="Active users" value={stats.activeUsers || 0} sub="This week" color="#a78bfa" icon="⚡" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20, marginBottom: 20 }} className="dash-grid">

        {/* Complaint trends */}
        <Card>
          <CardHeader title="Complaint trends" icon="📈" sub="Monthly report" />
          <CardBody>
            {monthlyData.length === 0 ? <div style={{ textAlign: 'center', padding: 30, color: 'var(--muted)', fontSize: 13 }}>No data yet</div> : (
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--muted)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} />
                  <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
                  <Line type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2.5} dot={{ fill: '#6366f1', r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardBody>
        </Card>

        {/* Category breakdown */}
        <Card>
          <CardHeader title="Category breakdown" icon="🗂️" />
          <CardBody style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {catData.length === 0 ? <div style={{ textAlign: 'center', padding: 30, color: 'var(--muted)', fontSize: 13, width: '100%' }}>No data yet</div> : (
              <>
                <ResponsiveContainer width={120} height={120}>
                  <PieChart>
                    <Pie data={catData} cx={55} cy={55} innerRadius={32} outerRadius={55} dataKey="value" strokeWidth={0}>
                      {catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div style={{ fontSize: 11.5, display: 'flex', flexDirection: 'column', gap: 7, flex: 1 }}>
                  {catData.map((c, i) => (
                    <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                      <div style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS[i % COLORS.length] }} />
                      <span style={{ color: 'var(--muted)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</span>
                      <span style={{ fontWeight: 600 }}>{c.value}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardBody>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }} className="dash-grid">

        {/* Recent complaints */}
        <Card>
          <CardHeader title="Recent complaints" icon="📋" right={<Btn size="sm" variant="outline" onClick={() => navigate('/owner/complaints')}>View all</Btn>} />
          <CardBody>
            {recentIssues.length === 0 ? <div style={{ textAlign: 'center', color: 'var(--muted)', padding: 24, fontSize: 13 }}>No complaints yet</div> :
              recentIssues.map(issue => (
                <div key={issue.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{issue.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--muted)' }}>{issue.reporter} · {timeAgo(issue.createdAt)}</div>
                  </div>
                  <Tag color={STATUS_COLOR[issue.status]} bg={`${STATUS_COLOR[issue.status]}1f`}>{issue.status}</Tag>
                </div>
              ))
            }
          </CardBody>
        </Card>

        {/* Recent announcements */}
        <Card>
          <CardHeader title="Recent announcements" icon="📢" right={<Btn size="sm" variant="outline" onClick={() => navigate('/owner/notices')}>Manage</Btn>} />
          <CardBody>
            {recentNotices.length === 0 ? <div style={{ textAlign: 'center', color: 'var(--muted)', padding: 24, fontSize: 13 }}>No notices yet</div> :
              recentNotices.map(n => (
                <div key={n.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 3 }}>{n.title}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{n.type} · {timeAgo(n.createdAt)}</div>
                </div>
              ))
            }
          </CardBody>
        </Card>
      </div>
      <style>{`@media (max-width: 900px) { .dash-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
