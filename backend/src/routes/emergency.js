const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { db } = require('../utils/db');
const { requireAuth, requireOwner } = require('../utils/auth');

// GET /api/emergency
router.get('/', requireAuth, (req, res) => {
  res.json({ success: true, data: db.getEmergencyContacts(req.user.societyId) });
});

// POST /api/emergency — owner only
router.post('/', requireAuth, requireOwner, (req, res) => {
  const { name, type, phone, icon, color } = req.body;
  if (!name || !phone) return res.status(400).json({ error: 'name and phone required' });
  const contact = { id: uuidv4(), societyId: req.user.societyId, name, type: type || 'Other', phone, icon: icon || '📞', color: color || '#3b82f6' };
  db.createEmergencyContact(contact);
  res.status(201).json({ success: true, data: contact });
});

// DELETE /api/emergency/:id — owner only
router.delete('/:id', requireAuth, requireOwner, (req, res) => {
  db.deleteEmergencyContact(req.params.id);
  res.json({ success: true });
});

module.exports = router;
