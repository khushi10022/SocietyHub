const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const multer = require('multer');
const { db } = require('../utils/db');
const { requireAuth } = require('../utils/auth');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 8 * 1024 * 1024 } });

// GET /api/community
router.get('/', requireAuth, (req, res) => {
  res.json({ success: true, data: db.getCommunityPosts(req.user.societyId) });
});

// POST /api/community — create post
router.post('/', requireAuth, upload.single('image'), (req, res) => {
  const { content, type } = req.body;
  if (!content) return res.status(400).json({ error: 'content required' });
  const post = {
    id: uuidv4(), societyId: req.user.societyId,
    author: req.user.name, authorId: req.user.id,
    content, type: type || 'Update',
    imageUrl: req.file ? `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}` : null,
    likes: 0, likedBy: [], comments: [],
    createdAt: Date.now(),
  };
  db.createCommunityPost(post);
  res.status(201).json({ success: true, data: post });
});

// POST /api/community/:id/like
router.post('/:id/like', requireAuth, (req, res) => {
  const posts = db.getCommunityPosts(req.user.societyId);
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const likedBy = post.likedBy || [];
  if (likedBy.includes(req.user.id)) {
    db.updateCommunityPost(post.id, { likes: Math.max(0, post.likes - 1), likedBy: likedBy.filter(id => id !== req.user.id) });
    return res.json({ success: true, liked: false });
  }
  db.updateCommunityPost(post.id, { likes: post.likes + 1, likedBy: [...likedBy, req.user.id] });
  res.json({ success: true, liked: true });
});

// POST /api/community/:id/comment
router.post('/:id/comment', requireAuth, (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'text required' });
  const posts = db.getCommunityPosts(req.user.societyId);
  const post = posts.find(p => p.id === req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });
  const comment = { id: uuidv4(), author: req.user.name, text, createdAt: Date.now() };
  const comments = [...(post.comments || []), comment];
  db.updateCommunityPost(post.id, { comments });
  res.status(201).json({ success: true, data: comment });
});

module.exports = router;
