const express = require('express');
const router = express.Router();
const { db } = require('../utils/db');
const { requireAuth, requireOwner } = require('../utils/auth');

// GET /api/residents — leaderboard / list (any authenticated user in society)
router.get('/', requireAuth, (req, res) => {
  const residents = db.getResidents(req.user.societyId).sort((a, b) => (b.points || 0) - (a.points || 0));
  const safe = residents.map(({ passwordHash, ...r }) => r);
  res.json({ success: true, data: safe });
});

// GET /api/residents/:id
router.get('/:id', requireAuth, (req, res) => {
  const resident = db.getResident(req.params.id);
  if (!resident) return res.status(404).json({ error: 'Resident not found' });
  const { passwordHash, ...safe } = resident;
  res.json({ success: true, data: safe });
});

// PATCH /api/residents/:id/approve — owner only
router.patch('/:id/approve', requireAuth, requireOwner, (req, res) => {
  const updated = db.updateResident(req.params.id, { approved: true });
  if (!updated) return res.status(404).json({ error: 'Resident not found' });
  res.json({ success: true, data: updated });
});

// PATCH /api/residents/:id/suspend — owner only
router.patch('/:id/suspend', requireAuth, requireOwner, (req, res) => {
  const updated = db.updateResident(req.params.id, { approved: false, suspended: true });
  if (!updated) return res.status(404).json({ error: 'Resident not found' });
  res.json({ success: true, data: updated });
});

// DELETE /api/residents/:id — owner only
router.delete('/:id', requireAuth, requireOwner, (req, res) => {
  db.deleteResident(req.params.id);
  res.json({ success: true });
});

module.exports = router;
