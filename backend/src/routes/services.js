const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const { db } = require('../utils/db');
const { requireAuth, requireOwner } = require('../utils/auth');

// GET /api/services
router.get('/', requireAuth, (req, res) => {
  const { profession } = req.query;
  let services = db.getServices(req.user.societyId);
  if (profession) services = services.filter(s => s.profession === profession);
  res.json({ success: true, data: services });
});

// POST /api/services — owner only
router.post('/', requireAuth, requireOwner, (req, res) => {
  const { name, profession, phone, whatsapp, availability, rating, timings } = req.body;
  if (!name || !profession || !phone) return res.status(400).json({ error: 'name, profession, phone required' });
  const service = { id: uuidv4(), societyId: req.user.societyId, name, profession, phone, whatsapp: whatsapp || phone, availability: availability || 'On call', rating: parseFloat(rating) || 4.0, timings: timings || '9AM-6PM', verified: true, createdAt: Date.now() };
  db.createService(service);
  res.status(201).json({ success: true, data: service });
});

// PATCH /api/services/:id — owner only
router.patch('/:id', requireAuth, requireOwner, (req, res) => {
  const updated = db.updateService(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Service not found' });
  res.json({ success: true, data: updated });
});

// DELETE /api/services/:id — owner only
router.delete('/:id', requireAuth, requireOwner, (req, res) => {
  db.deleteService(req.params.id);
  res.json({ success: true });
});

module.exports = router;
