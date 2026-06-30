const express = require('express');
const router = express.Router();
const { db } = require('../utils/db');
const { requireAuth } = require('../utils/auth');

// GET /api/notifications
router.get('/', requireAuth, (req, res) => {
  const userId = req.user.role === 'owner' ? req.user.societyId : req.user.id;
  res.json({ success: true, data: db.getNotifications(userId) });
});

module.exports = router;
