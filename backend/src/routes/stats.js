const express = require('express');
const router = express.Router();
const { db } = require('../utils/db');
const { requireAuth } = require('../utils/auth');
const { generatePredictiveInsights } = require('../utils/gemini');

// GET /api/stats
router.get('/', requireAuth, (req, res) => {
  res.json({ success: true, data: db.getStats(req.user.societyId) });
});

// GET /api/stats/heatmap
router.get('/heatmap', requireAuth, (req, res) => {
  const issues = db.getIssues(req.user.societyId);
  res.json({ success: true, data: issues.map(i => ({ lat: i.lat, lng: i.lng, weight: i.upvotes || 1, status: i.status, category: i.category })) });
});

// GET /api/stats/insights — AI predictive insights
router.get('/insights', requireAuth, async (req, res, next) => {
  try {
    const issues = db.getIssues(req.user.societyId);
    const insights = await generatePredictiveInsights(issues);
    res.json({ success: true, data: insights });
  } catch (err) { next(err); }
});

module.exports = router;
