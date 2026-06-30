import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider, useData } from './context/DataContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import AppLayout from './components/layout/AppLayout';

import LandingPage from './pages/public/LandingPage';
import RegisterSociety from './pages/auth/RegisterSociety';
import RegisterResident from './pages/auth/RegisterResident';
import Login from './pages/auth/Login';

import OwnerDashboard from './pages/owner/OwnerDashboard';
import OwnerComplaints from './pages/owner/OwnerComplaints';
import OwnerMap from './pages/owner/OwnerMap';
import OwnerResidents from './pages/owner/OwnerResidents';
import OwnerNotices from './pages/owner/OwnerNotices';
import OwnerServices from './pages/owner/OwnerServices';
import OwnerEmergency from './pages/owner/OwnerEmergency';
import OwnerCommunity from './pages/owner/OwnerCommunity';
import OwnerAnalytics from './pages/owner/OwnerAnalytics';

import ResidentDashboard from './pages/resident/ResidentDashboard';
import ResidentReport from './pages/resident/ResidentReport';
import ResidentComplaints from './pages/resident/ResidentComplaints';
import ResidentMap from './pages/resident/ResidentMap';
import ResidentNotices from './pages/resident/ResidentNotices';
import ResidentServices from './pages/resident/ResidentServices';
import ResidentEmergency from './pages/resident/ResidentEmergency';
import ResidentCommunity from './pages/resident/ResidentCommunity';
import ResidentLeaderboard from './pages/resident/ResidentLeaderboard';
import ResidentProfile from './pages/resident/ResidentProfile';

import './index.css';

function DataLoader({ children }) {
  const { fetchAll } = useData();
  const { isAuthenticated } = useAuth();
  useEffect(() => { if (isAuthenticated) fetchAll(); }, [isAuthenticated, fetchAll]);
  return children;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/register-society" element={<RegisterSociety />} />
      <Route path="/register-resident" element={<RegisterResident />} />
      <Route path="/login" element={<Login />} />

      {/* Owner */}
      <Route path="/owner" element={<ProtectedRoute role="owner"><AppLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<OwnerDashboard />} />
        <Route path="complaints" element={<OwnerComplaints />} />
        <Route path="map" element={<OwnerMap />} />
        <Route path="residents" element={<OwnerResidents />} />
        <Route path="notices" element={<OwnerNotices />} />
        <Route path="services" element={<OwnerServices />} />
        <Route path="emergency" element={<OwnerEmergency />} />
        <Route path="community" element={<OwnerCommunity />} />
        <Route path="analytics" element={<OwnerAnalytics />} />
      </Route>

      {/* Resident */}
      <Route path="/resident" element={<ProtectedRoute role="resident"><AppLayout /></ProtectedRoute>}>
        <Route path="dashboard" element={<ResidentDashboard />} />
        <Route path="report" element={<ResidentReport />} />
        <Route path="complaints" element={<ResidentComplaints />} />
        <Route path="map" element={<ResidentMap />} />
        <Route path="notices" element={<ResidentNotices />} />
        <Route path="services" element={<ResidentServices />} />
        <Route path="emergency" element={<ResidentEmergency />} />
        <Route path="community" element={<ResidentCommunity />} />
        <Route path="leaderboard" element={<ResidentLeaderboard />} />
        <Route path="profile" element={<ResidentProfile />} />
      </Route>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <BrowserRouter>
            <DataLoader>
              <AppRoutes />
            </DataLoader>
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: { background: 'var(--card)', color: 'var(--text)', border: '1px solid var(--border2)', borderRadius: '12px', fontSize: '13px' },
                success: { iconTheme: { primary: '#22c55e', secondary: '#141c2e' } },
                error: { iconTheme: { primary: '#ef4444', secondary: '#141c2e' } },
              }}
            />
          </BrowserRouter>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
