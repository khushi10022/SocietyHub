const express = require('express');
const router = express.Router();
const multer = require('multer');
const { classifyIssue, classifyTextOnly } = require('../utils/gemini');
const { requireAuth } = require('../utils/auth');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

router.post('/classify', requireAuth, upload.single('image'), async (req, res, next) => {
  try {
    let result;
    if (req.file) {
      result = await classifyIssue(req.file.buffer.toString('base64'), req.file.mimetype, req.body.description || '');
    } else if (req.body.description) {
      result = await classifyTextOnly(req.body.title || '', req.body.description);
    } else {
      return res.status(400).json({ error: 'Provide image or description' });
    }
    res.json({ success: true, data: result });
  } catch (err) { next(err); }
});

module.exports = router;
