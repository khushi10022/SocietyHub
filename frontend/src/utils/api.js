import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
});

API.interceptors.request.use(config => {
  const token = localStorage.getItem('sh_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('sh_token');
      localStorage.removeItem('sh_user');
    }
    return Promise.reject(err);
  }
);

// ── Auth ───────────────────────────────────────────────────
export const registerSociety = (formData) => API.post('/auth/register-society', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const registerResident = (formData) => API.post('/auth/register-resident', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const verifySociety = (societyId) => API.post('/auth/verify-society', { societyId });
export const login = (email, password, role) => API.post('/auth/login', { email, password, role });
export const getMe = () => API.get('/auth/me');

// ── Issues ─────────────────────────────────────────────────
export const getIssues = (params = {}) => API.get('/issues', { params });
export const getIssue = (id) => API.get(`/issues/${id}`);
export const createIssue = (formData) => API.post('/issues', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const classifyIssue = (formData) => API.post('/ai/classify', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const updateIssueStatus = (id, status, note) => API.patch(`/issues/${id}/status`, { status, note });
export const upvoteIssue = (id) => API.post(`/issues/${id}/upvote`);
export const assignIssue = (id, assignedTo) => API.patch(`/issues/${id}/assign`, { assignedTo });
export const draftAiResponse = (id) => API.post(`/issues/${id}/draft-response`);
export const deleteIssue = (id) => API.delete(`/issues/${id}`);

// ── Residents ──────────────────────────────────────────────
export const getResidents = () => API.get('/residents');
export const getResident = (id) => API.get(`/residents/${id}`);
export const approveResident = (id) => API.patch(`/residents/${id}/approve`);
export const suspendResident = (id) => API.patch(`/residents/${id}/suspend`);
export const removeResident = (id) => API.delete(`/residents/${id}`);

// ── Notices ────────────────────────────────────────────────
export const getNotices = () => API.get('/notices');
export const createNotice = (formData) => API.post('/notices', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteNotice = (id) => API.delete(`/notices/${id}`);

// ── Services ───────────────────────────────────────────────
export const getServices = (profession) => API.get('/services', { params: { profession } });
export const createService = (data) => API.post('/services', data);
export const updateService = (id, data) => API.patch(`/services/${id}`, data);
export const deleteService = (id) => API.delete(`/services/${id}`);

// ── Emergency ──────────────────────────────────────────────
export const getEmergencyContacts = () => API.get('/emergency');
export const createEmergencyContact = (data) => API.post('/emergency', data);
export const deleteEmergencyContact = (id) => API.delete(`/emergency/${id}`);

// ── Community ──────────────────────────────────────────────
export const getCommunityPosts = () => API.get('/community');
export const createCommunityPost = (formData) => API.post('/community', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const likePost = (id) => API.post(`/community/${id}/like`);
export const commentOnPost = (id, text) => API.post(`/community/${id}/comment`, { text });

// ── Stats / Notifications / AI ────────────────────────────
export const getStats = () => API.get('/stats');
export const getHeatmap = () => API.get('/stats/heatmap');
export const getInsights = () => API.get('/stats/insights');
export const getNotifications = () => API.get('/notifications');
export const classifyImage = (formData) => API.post('/ai/classify', formData, { headers: { 'Content-Type': 'multipart/form-data' } });

export default API;
