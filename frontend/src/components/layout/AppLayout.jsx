import React, { useState } from 'react';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Avatar } from '../common/UI';

const OWNER_NAV = [
  { label: 'Dashboard', icon: '📊', path: '/owner/dashboard' },
  { label: 'Complaints', icon: '📋', path: '/owner/complaints' },
  { label: 'Live Map', icon: '🗺️', path: '/owner/map' },
  { label: 'Residents', icon: '👥', path: '/owner/residents' },
  { label: 'Notices', icon: '📢', path: '/owner/notices' },
  { label: 'Service Directory', icon: '🛠️', path: '/owner/services' },
  { label: 'Emergency', icon: '🚨', path: '/owner/emergency' },
  { label: 'Community', icon: '💬', path: '/owner/community' },
  { label: 'Analytics', icon: '📈', path: '/owner/analytics' },
];

const RESIDENT_NAV = [
  { label: 'Dashboard', icon: '🏠', path: '/resident/dashboard' },
  { label: 'Report Issue', icon: '📸', path: '/resident/report' },
  { label: 'My Complaints', icon: '📋', path: '/resident/complaints' },
  { label: 'Live Map', icon: '🗺️', path: '/resident/map' },
  { label: 'Notices', icon: '📢', path: '/resident/notices' },
  { label: 'Service Directory', icon: '🛠️', path: '/resident/services' },
  { label: 'Emergency', icon: '🚨', path: '/resident/emergency' },
  { label: 'Community', icon: '💬', path: '/resident/community' },
  { label: 'Leaderboard', icon: '🏆', path: '/resident/leaderboard' },
  { label: 'Profile', icon: '👤', path: '/resident/profile' },
];

export default function AppLayout() {
  const { user, isOwner, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const nav = isOwner ? OWNER_NAV : RESIDENT_NAV;
  const displayName = isOwner ? user?.ownerName : user?.name;

  function handleLogout() {
    logout();
    navigate('/');
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Mobile overlay */}
      {sidebarOpen && <div onClick={() => setSidebarOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 90 }} className="mobile-overlay" />}

      {/* Sidebar */}
      <aside className={`app-sidebar ${sidebarOpen ? 'open' : ''}`} style={{ width: 248, background: 'var(--bg2)', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh', flexShrink: 0, zIndex: 95 }}>
        <div style={{ padding: '20px 18px', borderBottom: '1px solid var(--border)' }}>
          <div onClick={() => navigate('/')} style={{ display: 'flex', alignItems: 'center', gap: 9, cursor: 'pointer' }}>
            <div style={{ width: 30, height: 30, borderRadius: 9, background: 'var(--accent-grad)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15 }}>🏘️</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 16.5, fontWeight: 700 }}>SocietyHub</span>
          </div>
          {isOwner && <div style={{ fontSize: 10.5, color: 'var(--accent2)', marginTop: 8, background: 'rgba(99,102,241,0.1)', padding: '3px 9px', borderRadius: 6, display: 'inline-block' }}>{user?.societyId}</div>}
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '14px 12px' }}>
          {nav.map(item => {
            const active = location.pathname === item.path;
            return (
              <div key={item.path} onClick={() => { navigate(item.path); setSidebarOpen(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: 11, padding: '10px 14px', borderRadius: 10, cursor: 'pointer', marginBottom: 2, fontSize: 13.5, fontWeight: active ? 600 : 500, color: active ? 'var(--accent2)' : 'var(--text-dim)', background: active ? 'rgba(99,102,241,0.1)' : 'transparent', transition: 'var(--transition)' }}
                onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--bg3)'; }}
                onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}>
                <span style={{ fontSize: 15 }}>{item.icon}</span>{item.label}
              </div>
            );
          })}
        </div>

        <div style={{ padding: 14, borderTop: '1px solid var(--border)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 6px', marginBottom: 8 }}>
            <Avatar name={displayName} size={34} src={user?.photoUrl || user?.logoUrl} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 12.5, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{displayName}</div>
              <div style={{ fontSize: 10.5, color: 'var(--muted)', textTransform: 'capitalize' }}>{user?.role}</div>
            </div>
            <button onClick={toggleTheme} style={{ background: 'var(--bg3)', border: '1px solid var(--border)', borderRadius: 8, width: 28, height: 28, cursor: 'pointer', fontSize: 13 }}>{theme === 'dark' ? '☀️' : '🌙'}</button>
          </div>
          <div onClick={handleLogout} style={{ fontSize: 12.5, color: 'var(--red)', cursor: 'pointer', padding: '8px 6px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span>🚪</span> Log out
          </div>
        </div>
      </aside>

      {/* Mobile topbar */}
      <div className="mobile-topbar" style={{ display: 'none', position: 'fixed', top: 0, left: 0, right: 0, height: 56, background: 'var(--bg2)', borderBottom: '1px solid var(--border)', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', zIndex: 80 }}>
        <button onClick={() => setSidebarOpen(true)} style={{ background: 'none', border: 'none', color: 'var(--text)', fontSize: 22, cursor: 'pointer' }}>☰</button>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15 }}>SocietyHub</span>
        <Avatar name={displayName} size={28} src={user?.photoUrl || user?.logoUrl} />
      </div>

      {/* Main content */}
      <main style={{ flex: 1, minWidth: 0, paddingTop: 0 }} className="app-main">
        <Outlet />
      </main>

      <style>{`
        @media (max-width: 900px) {
          .app-sidebar { position: fixed !important; left: -260px; transition: left 0.25s ease; }
          .app-sidebar.open { left: 0 !important; }
          .mobile-topbar { display: flex !important; }
          .app-main { padding-top: 56px !important; }
        }
      `}</style>
    </div>
  );
}
