import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { Card, CardHeader, CardBody, Avatar, Tag } from '../../components/common/UI';

const ACHIEVEMENTS = [
  { icon: '🗺️', name: 'First reporter', desc: 'Report your first issue', minReports: 1 },
  { icon: '🔥', name: 'On a streak', desc: 'Report 5 issues', minReports: 5 },
  { icon: '⭐', name: 'Community star', desc: 'Earn 200+ points', minPoints: 200 },
  { icon: '🏆', name: 'Top contributor', desc: 'Report 10+ issues', minReports: 10 },
  { icon: '🤝', name: 'Collaborator', desc: 'Verify 10 issues', minVerifications: 10 },
  { icon: '🚀', name: 'Impact maker', desc: 'Earn 300+ points', minPoints: 300 },
];

export default function ResidentLeaderboard() {
  const { user } = useAuth();
  const { residents } = useData();
  const sorted = [...residents].sort((a, b) => (b.points || 0) - (a.points || 0));

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '28px 32px 60px' }} className="fade-in">
      <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Leaderboard</h1>
      <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 24 }}>Top community heroes this month</p>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 }} className="dash-grid">
        <Card>
          <CardHeader title="Top reporters" icon="🏆" />
          <CardBody style={{ padding: 0 }}>
            {sorted.map((r, i) => (
              <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '13px 20px', borderBottom: i < sorted.length - 1 ? '1px solid var(--border)' : 'none', background: r.id === user?.id ? 'rgba(99,102,241,0.06)' : 'transparent' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, width: 28, color: i < 3 ? 'var(--amber)' : 'var(--muted)' }}>{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</span>
                <Avatar name={r.name} size={36} src={r.photoUrl} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500 }}>{r.name} {r.id === user?.id && <Tag color="var(--accent2)" bg="rgba(99,102,241,0.1)">You</Tag>}</div>
                  <div style={{ fontSize: 11, color: 'var(--muted)' }}>{r.flat} · {r.reports || 0} reports</div>
                </div>
                <div style={{ fontSize: 13, color: 'var(--amber)', fontWeight: 600 }}>{r.points || 0} pts</div>
              </div>
            ))}
          </CardBody>
        </Card>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <Card>
            <CardHeader title="My achievements" icon="🎖️" />
            <CardBody>
              {ACHIEVEMENTS.map(a => {
                const unlocked = (a.minReports && (user?.reports || 0) >= a.minReports) || (a.minPoints && (user?.points || 0) >= a.minPoints) || (a.minVerifications && (user?.verifications || 0) >= a.minVerifications);
                return (
                  <div key={a.name} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 12px', background: 'var(--bg3)', borderRadius: 10, marginBottom: 8, opacity: unlocked ? 1 : 0.35, filter: unlocked ? 'none' : 'grayscale(1)' }}>
                    <div style={{ fontSize: 22, width: 32, textAlign: 'center' }}>{a.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 500 }}>{a.name}</div>
                      <div style={{ fontSize: 10.5, color: 'var(--muted)' }}>{a.desc}</div>
                    </div>
                    {unlocked && <span style={{ color: 'var(--green)' }}>✓</span>}
                  </div>
                );
              })}
            </CardBody>
          </Card>

          <Card>
            <CardHeader title="How points work" icon="📈" />
            <CardBody>
              {[['Report an issue', '+10'], ['Issue verified (3+)', '+15'], ['Upvote a report', '+2'], ['Issue resolved', '+25']].map(([l, p]) => (
                <div key={l} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', fontSize: 12.5, borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>{l}</span><span style={{ color: 'var(--green)', fontWeight: 600 }}>{p} pts</span>
                </div>
              ))}
            </CardBody>
          </Card>
        </div>
      </div>
      <style>{`@media (max-width: 900px) { .dash-grid { grid-template-columns: 1fr !important; } }`}</style>
    </div>
  );
}
