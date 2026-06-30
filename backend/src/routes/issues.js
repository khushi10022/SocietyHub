const express = require('express');
const router = express.Router();
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const { db } = require('../utils/db');
const { classifyIssue, classifyTextOnly, detectDuplicate, analyzeSentiment, draftResponse, AUTHORITY_MAP } = require('../utils/gemini');
const { requireAuth } = require('../utils/auth');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

function computeBadge(points) {
  if (points >= 500) return 'Legendary Hero';
  if (points >= 200) return 'Community Star';
  if (points >= 100) return 'Civic Champion';
  if (points >= 50) return 'Local Hero';
  return 'Rookie';
}

// GET /api/issues?societyId=...
router.get('/', requireAuth, (req, res) => {
  const { status, category } = req.query;
  const issues = db.getIssues(req.user.societyId, { status, category });
  res.json({ success: true, count: issues.length, data: issues });
});

// GET /api/issues/:id
router.get('/:id', requireAuth, (req, res) => {
  const issue = db.getIssue(req.params.id);
  if (!issue) return res.status(404).json({ error: 'Issue not found' });
  res.json({ success: true, data: issue });
});

// POST /api/issues
router.post('/', requireAuth, upload.single('image'), async (req, res, next) => {
  try {
    const { title, description, category, severity, lat, lng, anonymous, priority } = req.body;
    if (!title || !lat || !lng) return res.status(400).json({ error: 'title, lat, lng required' });

    let imageUrl = null, aiData = null;
    if (req.file) {
      imageUrl = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;
      aiData = await classifyIssue(req.file.buffer.toString('base64'), req.file.mimetype, description);
    } else if (description) {
      aiData = await classifyTextOnly(title, description);
    }

    const finalCategory = category || aiData?.category || 'Other';
    const finalSeverity = priority || severity || aiData?.severity || 'Medium';
    const reporterName = anonymous === 'true' ? 'Anonymous Resident' : req.user.name;

    // Duplicate detection
    const existing = db.getIssues(req.user.societyId);
    const dup = await detectDuplicate({ category: finalCategory, lat: parseFloat(lat), lng: parseFloat(lng) }, existing);

    const sentiment = await analyzeSentiment(description);

    const issueData = {
      id: uuidv4(),
      societyId: req.user.societyId,
      title: title.trim(),
      description: (description || '').trim(),
      category: finalCategory,
      severity: finalSeverity,
      status: 'Open',
      lat: parseFloat(lat), lng: parseFloat(lng),
      reporter: reporterName,
      reporterId: req.user.id,
      anonymous: anonymous === 'true',
      imageUrl,
      upvotes: 0, upvotedBy: [],
      authority: aiData?.authority || AUTHORITY_MAP[finalCategory] || AUTHORITY_MAP['Other'],
      aiClassification: aiData || null,
      duplicateInfo: dup.isDuplicate ? dup : null,
      sentiment: sentiment.sentiment,
      urgent: sentiment.urgent,
      timeline: [{ status: 'Open', timestamp: Date.now(), note: 'Issue reported by resident' }],
      createdAt: Date.now(),
    };
    db.createIssue(issueData);

    // Award points
    if (!issueData.anonymous) {
      const resident = db.getResident(req.user.id);
      if (resident) {
        const newPoints = (resident.points || 0) + 10;
        db.updateResident(resident.id, { points: newPoints, reports: (resident.reports || 0) + 1, badge: computeBadge(newPoints) });
      }
    }

    // Auto-assign after delay
    setTimeout(() => {
      const i = db.getIssue(issueData.id);
      if (i && i.status === 'Open') {
        db.updateIssue(issueData.id, { status: 'Assigned', timeline: [...i.timeline, { status: 'Assigned', timestamp: Date.now(), note: `Routed to ${issueData.authority}` }] });
      }
    }, 5000);

    res.status(201).json({ success: true, data: issueData, pointsEarned: issueData.anonymous ? 0 : 10, duplicateWarning: dup.isDuplicate ? dup.suggestion : null });
  } catch (err) { next(err); }
});

// PATCH /api/issues/:id/status
router.patch('/:id/status', requireAuth, async (req, res, next) => {
  try {
    const { status, note } = req.body;
    const issue = db.getIssue(req.params.id);
    if (!issue) return res.status(404).json({ error: 'Issue not found' });

    const timeline = [...(issue.timeline || []), { status, timestamp: Date.now(), note: note || `Status updated to ${status}` }];
    const updates = { status, timeline, ...(status === 'Resolved' ? { resolvedAt: Date.now() } : {}) };
    const updated = db.updateIssue(req.params.id, updates);

    if (status === 'Resolved' && issue.reporterId) {
      const resident = db.getResident(issue.reporterId);
      if (resident) {
        const newPoints = (resident.points || 0) + 25;
        db.updateResident(resident.id, { points: newPoints, badge: computeBadge(newPoints) });
      }
    }
    res.json({ success: true, data: updated });
  } catch (err) { next(err); }
});

// POST /api/issues/:id/upvote
router.post('/:id/upvote', requireAuth, (req, res) => {
  const issue = db.getIssue(req.params.id);
  if (!issue) return res.status(404).json({ error: 'Issue not found' });
  const upvotedBy = issue.upvotedBy || [];
  if (upvotedBy.includes(req.user.id)) return res.status(409).json({ error: 'Already verified' });

  const newUpvotes = (issue.upvotes || 0) + 1;
  let updates = { upvotes: newUpvotes, upvotedBy: [...upvotedBy, req.user.id] };
  if (newUpvotes >= 10 && issue.severity === 'Medium') updates.severity = 'High';
  db.updateIssue(req.params.id, updates);

  const resident = db.getResident(req.user.id);
  if (resident) {
    const newPoints = (resident.points || 0) + 2;
    db.updateResident(resident.id, { points: newPoints, verifications: (resident.verifications || 0) + 1, badge: computeBadge(newPoints) });
  }
  res.json({ success: true, upvotes: newUpvotes, verified: newUpvotes >= 3 });
});

// POST /api/issues/:id/draft-response — AI auto-draft (owner only)
router.post('/:id/draft-response', requireAuth, async (req, res, next) => {
  try {
    const issue = db.getIssue(req.params.id);
    if (!issue) return res.status(404).json({ error: 'Issue not found' });
    const draft = await draftResponse(issue);
    res.json({ success: true, data: { draft } });
  } catch (err) { next(err); }
});

// PATCH /api/issues/:id/assign — owner assigns staff
router.patch('/:id/assign', requireAuth, (req, res) => {
  const { assignedTo } = req.body;
  const issue = db.getIssue(req.params.id);
  if (!issue) return res.status(404).json({ error: 'Issue not found' });
  const updated = db.updateIssue(req.params.id, { assignedTo, status: 'Assigned', timeline: [...issue.timeline, { status: 'Assigned', timestamp: Date.now(), note: `Assigned to ${assignedTo}` }] });
  res.json({ success: true, data: updated });
});

// DELETE /api/issues/:id
router.delete('/:id', requireAuth, (req, res) => {
  db.deleteIssue(req.params.id);
  res.json({ success: true });
});

module.exports = router;
