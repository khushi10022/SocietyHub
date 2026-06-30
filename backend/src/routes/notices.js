const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const multer = require('multer');
const { db } = require('../utils/db');
const { requireAuth, requireOwner } = require('../utils/auth');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024 } });

// GET /api/notices
router.get('/', requireAuth, (req, res) => {
  res.json({ success: true, data: db.getNotices(req.user.societyId) });
});

// POST /api/notices — owner only
router.post('/', requireAuth, requireOwner, upload.fields([{ name: 'image', maxCount: 1 }, { name: 'pdf', maxCount: 1 }]), (req, res) => {
  const { title, content, type, priority } = req.body;
  if (!title || !content) return res.status(400).json({ error: 'title and content required' });
  const notice = {
    id: uuidv4(), societyId: req.user.societyId,
    title, content, type: type || 'General', priority: priority || 'Normal',
    author: req.user.name,
    imageUrl: req.files?.image ? `data:${req.files.image[0].mimetype};base64,${req.files.image[0].buffer.toString('base64')}` : null,
    pdfUrl: req.files?.pdf ? `data:${req.files.pdf[0].mimetype};base64,${req.files.pdf[0].buffer.toString('base64')}` : null,
    createdAt: Date.now(),
  };
  db.createNotice(notice);

  // Notify all residents
  const residents = db.getResidents(req.user.societyId);
  residents.forEach(r => db.createNotification({ userId: r.id, societyId: req.user.societyId, type: 'announcement', title: 'New Announcement', message: title, link: '/resident/notices' }));

  res.status(201).json({ success: true, data: notice });
});

// PATCH /api/notices/:id — owner only
router.patch('/:id', requireAuth, requireOwner, (req, res) => {
  const updated = db.updateNotice(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Notice not found' });
  res.json({ success: true, data: updated });
});

// DELETE /api/notices/:id — owner only
router.delete('/:id', requireAuth, requireOwner, (req, res) => {
  db.deleteNotice(req.params.id);
  res.json({ success: true });
});

module.exports = router;
