import React, { createContext, useContext, useState, useCallback } from 'react';
import { getIssues, getStats, getResidents, getNotices, getServices, getEmergencyContacts, getCommunityPosts } from '../utils/api';
import { useAuth } from './AuthContext';

const DataContext = createContext();

export function DataProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [issues, setIssues] = useState([]);
  const [stats, setStats] = useState({});
  const [residents, setResidents] = useState([]);
  const [notices, setNotices] = useState([]);
  const [services, setServices] = useState([]);
  const [emergencyContacts, setEmergencyContacts] = useState([]);
  const [communityPosts, setCommunityPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAll = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    const results = await Promise.allSettled([
      getIssues(), getStats(), getResidents(), getNotices(), getServices(), getEmergencyContacts(), getCommunityPosts()
    ]);
    if (results[0].status === 'fulfilled') setIssues(results[0].value.data.data || []);
    if (results[1].status === 'fulfilled') setStats(results[1].value.data.data || {});
    if (results[2].status === 'fulfilled') setResidents(results[2].value.data.data || []);
    if (results[3].status === 'fulfilled') setNotices(results[3].value.data.data || []);
    if (results[4].status === 'fulfilled') setServices(results[4].value.data.data || []);
    if (results[5].status === 'fulfilled') setEmergencyContacts(results[5].value.data.data || []);
    if (results[6].status === 'fulfilled') setCommunityPosts(results[6].value.data.data || []);
    setLoading(false);
  }, [isAuthenticated]);

  return (
    <DataContext.Provider value={{
      issues, setIssues, stats, setStats, residents, setResidents, notices, setNotices,
      services, setServices, emergencyContacts, setEmergencyContacts, communityPosts, setCommunityPosts,
      loading, fetchAll,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
