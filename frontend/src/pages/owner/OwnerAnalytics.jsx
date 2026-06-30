import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid } from 'recharts';
import { useData } from '../../context/DataContext';
import { Card, CardHeader, CardBody, StatCard } from '../../components/common/UI';

export default function OwnerAnalytics() {
  const { stats, issues, residents } = useData();

  const catData = Object.entries(stats.categories || {}).map(([name, value]) => ({ name, value }));
  const monthlyData = Object.entries(stats.monthly || {}).map(([name, value]) => ({ name, value }));

  const resolutionTimes = issues.filter(i => i.status === 'Resolved' && i.resolvedAt).map(i => Math.round((i.resolvedAt - i.createdAt) / 86400000));
  const avgRes = resolutionTimes.length ? (resolutionTimes.reduce((a, b) => a + b, 0) / resolutionTimes.length).toFixed(1) : stats.avgResolutionDays || 3.2;

  const topReporters = [...residents].sort((a, b) => (b.reports || 0) - (a.reports || 0)).slice(0, 5);

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Analytics</h1>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 24 }}>Deep insights into society performance</p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 14, marginBottom: 24 }}>
        <StatCard label="Resolution rate" value={`${stats.resolutionRate || 0}%`} color="var(--green)" icon="✅" />
        <StatCard label="Avg resolution time" value={`${avgRes}d`} color="var(--accent2)" icon="⏱️" />
        <StatCard label="Total residents" value={residents.length} color="var(--purple)" icon="👥" />
        <StatCard label="Engagement rate" value={`${residents.length ? Math.round(residents.filter(r => r.reports > 0).length / residents.length * 100) : 0}%`} color="var(--amber)" icon="⚡" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }} className="dash-grid">
        <Card>
          <CardHeader title="Monthly report" icon="📊" sub="Issues reported per month" />
          <CardBody>
            {monthlyData.length === 0 ? <div style={{ textAlign: 'center', padding: 30, color: 'var(--muted)', fontSize: 13 }}>No data yet</div> : (
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'var(--muted)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--muted)' }} />
                  <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
                  <Area type="monotone" dataKey="value" stroke="#6366f1" fill="url(#colorVal)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Category-wise issues" icon="🗂️" />
          <CardBody>
            {catData.length === 0 ? <div style={{ textAlign: 'center', padding: 30, color: 'var(--muted)', fontSize: 13 }}>No data yet</div> : (
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={catData} layout="vertical" margin={{ left: 20 }}>
                  <XAxis type="number" tick={{ fontSize: 11, fill: 'var(--muted)' }} />
                  <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: 'var(--muted)' }} width={100} />
                  <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 10, fontSize: 12 }} />
                  <Bar dataKey="value" fill="#22c55e" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardBody>
        </Card>
      </div>

      <Card>
        <CardHeader title="Most active residents" icon="🏆" sub="By number of issues reported" />
        <CardBody style={{ padding: 0 }}>
          {topReporters.map((r, i) => (
            <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 20px', borderBottom: i < topReporters.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, width: 20, color: i === 0 ? 'var(--amber)' : 'var(--muted)' }}>{i + 1}</span>
              <span style={{ flex: 1, fontSize: 13 }}>{r.name}</span>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>{r.reports || 0} reports · {r.points || 0} pts</span>
            </div>
          ))}
        </CardBody>
      </Card>
      <style>{`@media (max-width: 900px) { .dash-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
