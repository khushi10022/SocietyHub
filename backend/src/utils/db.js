const { v4: uuidv4 } = require('uuid');

// ── In-memory store ────────────────────────────────────────
const store = {
  societies: [],
  residents: [],
  issues: [],
  notices: [],
  services: [],
  community: [],
  notifications: [],
  emergencyContacts: [],
};

// ── Seed demo data ─────────────────────────────────────────
function seedData() {
  // Demo society
  const societyId = 'GREENVALLEY-2845';
  store.societies.push({
    id: societyId,
    societyId,
    name: 'Green Valley Residency',
    address: '42 Park Street, Sector 15',
    city: 'Patna',
    state: 'Bihar',
    pinCode: '800001',
    buildings: 4,
    flats: 120,
    residents: 340,
    email: 'admin@greenvalley.com',
    phone: '+91 9876543210',
    ownerName: 'Rajesh Kumar',
    ownerEmail: 'rajesh@greenvalley.com',
    ownerMobile: '+91 9876543210',
    passwordHash: '$2a$10$demo.hash.owner',
    role: 'owner',
    logoUrl: null,
    bannerUrl: null,
    createdAt: Date.now() - 86400000 * 30,
    stats: { totalIssues: 0, resolved: 0, open: 0, residents: 0 }
  });

  // Demo residents
  const demoResidents = [
    { name: 'Priya Sharma', email: 'priya@demo.com', flat: 'A-101', building: 'Block A', points: 285, badge: 'Community Star', reports: 18, avatar: 'PS' },
    { name: 'Amit Kumar', email: 'amit@demo.com', flat: 'B-203', building: 'Block B', points: 240, badge: 'Civic Champion', reports: 14, avatar: 'AK' },
    { name: 'Sunita Devi', email: 'sunita@demo.com', flat: 'C-305', building: 'Block C', points: 195, badge: 'Local Hero', reports: 12, avatar: 'SD' },
    { name: 'Vikram Rao', email: 'vikram@demo.com', flat: 'D-402', building: 'Block D', points: 130, badge: 'Rookie', reports: 8, avatar: 'VR' },
  ];
  demoResidents.forEach(r => {
    store.residents.push({
      id: uuidv4(), societyId,
      ...r, role: 'resident',
      passwordHash: '$2a$10$demo.hash',
      phone: '+91 9876500000',
      emergencyContact: '',
      verified: true,
      approved: true,
      createdAt: Date.now() - 86400000 * Math.floor(Math.random() * 20),
    });
  });

  // Demo issues
  const demoIssues = [
    { title: 'Large pothole near main gate', description: 'Deep pothole causing accidents near main entrance.', category: 'Road damage', severity: 'High', status: 'In progress', lat: 25.5941, lng: 85.1376, reporter: 'Priya Sharma', upvotes: 12, authority: 'Roads Department' },
    { title: 'Water pipeline burst — Block B', description: 'Major water leakage for 3 days. Road flooded.', category: 'Water leakage', severity: 'Critical', status: 'Assigned', lat: 25.609, lng: 85.124, reporter: 'Amit Kumar', upvotes: 27, authority: 'Water Board' },
    { title: 'Broken streetlight — Parking area', description: 'Three consecutive lights out. Safety risk.', category: 'Street lighting', severity: 'Medium', status: 'Open', lat: 25.58, lng: 85.15, reporter: 'Sunita Devi', upvotes: 8, authority: 'Electricity Board' },
    { title: 'Garbage pile — Block C dustbin', description: 'Uncollected garbage for 5 days. Health hazard.', category: 'Garbage', severity: 'High', status: 'Resolved', lat: 25.57, lng: 85.16, reporter: 'Vikram Rao', upvotes: 19, authority: 'Municipal Corporation' },
    { title: 'Drain overflow near Block D', description: 'Sewer overflow. Foul smell and mosquito breeding.', category: 'Drainage', severity: 'High', status: 'Open', lat: 25.615, lng: 85.11, reporter: 'Priya Sharma', upvotes: 14, authority: 'Municipal Corporation' },
  ];
  demoIssues.forEach(i => {
    store.issues.push({
      id: uuidv4(), societyId,
      ...i, upvotedBy: [], imageUrl: null,
      aiClassification: null, anonymous: false,
      timeline: [{ status: i.status, timestamp: Date.now() - 86400000 * 2, note: 'Issue reported' }],
      createdAt: Date.now() - 86400000 * Math.floor(Math.random() * 7),
    });
  });

  // Demo notices
  store.notices.push(
    { id: uuidv4(), societyId, title: 'Water supply shutdown — Sunday 10AM-2PM', content: 'Due to pipeline maintenance, water supply will be suspended on Sunday from 10AM to 2PM. Please store water accordingly.', type: 'Water shutdown', priority: 'High', author: 'Rajesh Kumar', imageUrl: null, pdfUrl: null, createdAt: Date.now() - 86400000 * 1 },
    { id: uuidv4(), societyId, title: 'Diwali Celebration — Oct 28th', content: 'Society Diwali celebration on October 28th at 7PM in the common area. All residents are invited.', type: 'Event', priority: 'Normal', author: 'Rajesh Kumar', imageUrl: null, pdfUrl: null, createdAt: Date.now() - 86400000 * 3 },
    { id: uuidv4(), societyId, title: 'Monthly Maintenance Due', content: 'Monthly maintenance fee of ₹2500 is due by 5th of this month. Please pay to avoid late charges.', type: 'Maintenance', priority: 'Normal', author: 'Rajesh Kumar', imageUrl: null, pdfUrl: null, createdAt: Date.now() - 86400000 * 5 }
  );

  // Demo services
  const services = [
    { name: 'Ramesh Plumber', profession: 'Plumber', phone: '+91 9876541111', whatsapp: '9876541111', availability: '24/7', rating: 4.8, timings: '8AM-8PM', verified: true },
    { name: 'Suresh Electrician', profession: 'Electrician', phone: '+91 9876542222', whatsapp: '9876542222', availability: 'On call', rating: 4.6, timings: '9AM-9PM', verified: true },
    { name: 'Manoj Carpenter', profession: 'Carpenter', phone: '+91 9876543333', whatsapp: '9876543333', availability: 'Weekdays', rating: 4.5, timings: '9AM-6PM', verified: true },
    { name: 'City Hospital', profession: 'Hospital', phone: '+91 6123456789', whatsapp: '6123456789', availability: '24/7', rating: 4.7, timings: '24 hours', verified: true },
    { name: 'AC Cool Services', profession: 'AC Technician', phone: '+91 9876544444', whatsapp: '9876544444', availability: 'Weekdays', rating: 4.4, timings: '10AM-6PM', verified: true },
    { name: 'CleanPro Services', profession: 'Cleaner', phone: '+91 9876545555', whatsapp: '9876545555', availability: 'Daily', rating: 4.3, timings: '7AM-5PM', verified: true },
    { name: 'Green Thumb Garden', profession: 'Gardener', phone: '+91 9876546666', whatsapp: '9876546666', availability: 'Weekdays', rating: 4.2, timings: '7AM-12PM', verified: true },
    { name: 'QuickPaint Pro', profession: 'Painter', phone: '+91 9876547777', whatsapp: '9876547777', availability: 'Flexible', rating: 4.5, timings: '9AM-5PM', verified: true },
  ];
  services.forEach(s => store.services.push({ id: uuidv4(), societyId, ...s, createdAt: Date.now() }));

  // Emergency contacts
  store.emergencyContacts.push(
    { id: uuidv4(), societyId, name: 'Police Station', type: 'Police', phone: '100', icon: '🚔', color: '#3b82f6' },
    { id: uuidv4(), societyId, name: 'Ambulance', type: 'Ambulance', phone: '108', icon: '🚑', color: '#ef4444' },
    { id: uuidv4(), societyId, name: 'Fire Brigade', type: 'Fire', phone: '101', icon: '🚒', color: '#f97316' },
    { id: uuidv4(), societyId, name: 'City Hospital', type: 'Hospital', phone: '+91 6123456789', icon: '🏥', color: '#22c55e' },
    { id: uuidv4(), societyId, name: 'Society Security', type: 'Security', phone: '+91 9876500001', icon: '💂', color: '#8b5cf6' },
    { id: uuidv4(), societyId, name: 'Maintenance Office', type: 'Maintenance', phone: '+91 9876500002', icon: '🔧', color: '#f59e0b' }
  );

  console.log('✅ Demo data seeded — Society ID: GREENVALLEY-2845');
}

seedData();

// ── CRUD helpers ───────────────────────────────────────────
const db = {
  // Societies
  getSociety: (id) => store.societies.find(s => s.societyId === id || s.id === id),
  getSocietyByEmail: (email) => store.societies.find(s => s.ownerEmail === email),
  createSociety: (data) => { store.societies.push(data); return data; },
  updateSociety: (id, updates) => {
    const idx = store.societies.findIndex(s => s.societyId === id || s.id === id);
    if (idx === -1) return null;
    store.societies[idx] = { ...store.societies[idx], ...updates, updatedAt: Date.now() };
    return store.societies[idx];
  },

  // Residents
  getResidents: (societyId) => store.residents.filter(r => r.societyId === societyId),
  getResident: (id) => store.residents.find(r => r.id === id),
  getResidentByEmail: (email) => store.residents.find(r => r.email === email),
  createResident: (data) => { store.residents.push(data); return data; },
  updateResident: (id, updates) => {
    const idx = store.residents.findIndex(r => r.id === id);
    if (idx === -1) return null;
    store.residents[idx] = { ...store.residents[idx], ...updates, updatedAt: Date.now() };
    return store.residents[idx];
  },
  deleteResident: (id) => { store.residents = store.residents.filter(r => r.id !== id); },

  // Issues
  getIssues: (societyId, filters = {}) => {
    let result = store.issues.filter(i => i.societyId === societyId);
    if (filters.status) result = result.filter(i => i.status === filters.status);
    if (filters.category) result = result.filter(i => i.category === filters.category);
    return result.sort((a, b) => b.createdAt - a.createdAt);
  },
  getIssue: (id) => store.issues.find(i => i.id === id),
  createIssue: (data) => { store.issues.push(data); return data; },
  updateIssue: (id, updates) => {
    const idx = store.issues.findIndex(i => i.id === id);
    if (idx === -1) return null;
    store.issues[idx] = { ...store.issues[idx], ...updates, updatedAt: Date.now() };
    return store.issues[idx];
  },
  deleteIssue: (id) => { store.issues = store.issues.filter(i => i.id !== id); },

  // Notices
  getNotices: (societyId) => store.notices.filter(n => n.societyId === societyId).sort((a, b) => b.createdAt - a.createdAt),
  getNotice: (id) => store.notices.find(n => n.id === id),
  createNotice: (data) => { store.notices.push(data); return data; },
  updateNotice: (id, updates) => {
    const idx = store.notices.findIndex(n => n.id === id);
    if (idx === -1) return null;
    store.notices[idx] = { ...store.notices[idx], ...updates };
    return store.notices[idx];
  },
  deleteNotice: (id) => { store.notices = store.notices.filter(n => n.id !== id); },

  // Services
  getServices: (societyId) => store.services.filter(s => s.societyId === societyId),
  getService: (id) => store.services.find(s => s.id === id),
  createService: (data) => { store.services.push(data); return data; },
  updateService: (id, updates) => {
    const idx = store.services.findIndex(s => s.id === id);
    if (idx === -1) return null;
    store.services[idx] = { ...store.services[idx], ...updates };
    return store.services[idx];
  },
  deleteService: (id) => { store.services = store.services.filter(s => s.id !== id); },

  // Emergency contacts
  getEmergencyContacts: (societyId) => store.emergencyContacts.filter(e => e.societyId === societyId),
  createEmergencyContact: (data) => { store.emergencyContacts.push(data); return data; },
  deleteEmergencyContact: (id) => { store.emergencyContacts = store.emergencyContacts.filter(e => e.id !== id); },

  // Community posts
  getCommunityPosts: (societyId) => store.community.filter(p => p.societyId === societyId).sort((a, b) => b.createdAt - a.createdAt),
  createCommunityPost: (data) => { store.community.push(data); return data; },
  updateCommunityPost: (id, updates) => {
    const idx = store.community.findIndex(p => p.id === id);
    if (idx === -1) return null;
    store.community[idx] = { ...store.community[idx], ...updates };
    return store.community[idx];
  },
  deleteCommunityPost: (id) => { store.community = store.community.filter(p => p.id !== id); },

  // Notifications
  getNotifications: (userId) => store.notifications.filter(n => n.userId === userId || n.societyId === userId).sort((a, b) => b.createdAt - a.createdAt).slice(0, 50),
  createNotification: (data) => { store.notifications.push({ id: uuidv4(), ...data, read: false, createdAt: Date.now() }); },

  // Stats
  getStats: (societyId) => {
    const issues = store.issues.filter(i => i.societyId === societyId);
    const residents = store.residents.filter(r => r.societyId === societyId);
    const total = issues.length;
    const resolved = issues.filter(i => i.status === 'Resolved').length;
    const open = issues.filter(i => i.status === 'Open').length;
    const inProgress = issues.filter(i => ['In progress', 'Assigned'].includes(i.status)).length;
    const cats = {};
    issues.forEach(i => { cats[i.category] = (cats[i.category] || 0) + 1; });
    const monthly = {};
    issues.forEach(i => {
      const month = new Date(i.createdAt).toLocaleString('default', { month: 'short' });
      monthly[month] = (monthly[month] || 0) + 1;
    });
    return { total, resolved, open, inProgress, resolutionRate: total ? Math.round(resolved / total * 100) : 0, avgResolutionDays: 3.2, totalResidents: residents.length, categories: cats, monthly, emergency: 2, activeUsers: Math.floor(residents.length * 0.7) };
  },
};

module.exports = { db, store };
