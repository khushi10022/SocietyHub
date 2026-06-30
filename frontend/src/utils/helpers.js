export function timeAgo(ts) {
  if (!ts) return '';
  const diff = Date.now() - ts;
  if (diff < 60000) return 'just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return `${Math.floor(diff / 86400000)}d ago`;
}

export function formatDate(ts) {
  return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const CAT_EMOJI = {
  'Road damage': '🛣️', 'Water leakage': '💧', 'Street lighting': '💡', 'Garbage': '🗑️',
  'Drainage': '🚰', 'Encroachment': '⚠️', 'Noise pollution': '🔊', 'Security': '🔒',
  'Maintenance': '🔧', 'Other': '📌',
};

export const STATUS_COLOR = { 'Open': '#ef4444', 'Assigned': '#f59e0b', 'In progress': '#6366f1', 'Resolved': '#22c55e', 'Rejected': '#6b7280' };
export const SEV_COLOR = { 'Low': '#22c55e', 'Medium': '#f59e0b', 'High': '#ef4444', 'Critical': '#ef4444' };

export function computeBadge(points) {
  if (points >= 500) return 'Legendary Hero';
  if (points >= 200) return 'Community Star';
  if (points >= 100) return 'Civic Champion';
  if (points >= 50) return 'Local Hero';
  return 'Rookie';
}

export const CATEGORIES = ['Road damage', 'Water leakage', 'Street lighting', 'Garbage', 'Drainage', 'Encroachment', 'Noise pollution', 'Security', 'Maintenance', 'Other'];
export const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];
export const SERVICE_PROFESSIONS = ['Plumber', 'Electrician', 'Carpenter', 'Painter', 'Mechanic', 'Cleaner', 'Gardener', 'AC Technician', 'Water Supplier', 'Gas Service', 'Internet Provider', 'Security', 'Hospital', 'Ambulance', 'Police', 'Fire Station'];

export const PROFESSION_EMOJI = {
  Plumber: '🔧', Electrician: '⚡', Carpenter: '🪚', Painter: '🎨', Mechanic: '🔩',
  Cleaner: '🧹', Gardener: '🌱', 'AC Technician': '❄️', 'Water Supplier': '💧',
  'Gas Service': '🔥', 'Internet Provider': '📶', Security: '🔒', Hospital: '🏥',
  Ambulance: '🚑', Police: '🚔', 'Fire Station': '🚒',
};

// Seed data for offline/demo fallback
export const SEED_SOCIETY = {
  societyId: 'GREENVALLEY-2845', name: 'Green Valley Residency', city: 'Patna', state: 'Bihar',
  buildings: 4, flats: 120, residents: 340, ownerName: 'Rajesh Kumar',
};
