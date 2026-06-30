const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');
const multer = require('multer');
const { db } = require('../utils/db');
const { generateToken, hashPassword, comparePassword } = require('../utils/auth');

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

function generateSocietyId(name) {
  const clean = name.replace(/[^a-zA-Z]/g, '').toUpperCase().slice(0, 10) || 'SOCIETY';
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${clean}-${num}`;
}

// ── POST /api/auth/register-society ────────────────────────
router.post('/register-society', upload.fields([{ name: 'logo', maxCount: 1 }, { name: 'banner', maxCount: 1 }]), async (req, res, next) => {
  try {
    const { name, address, city, state, pinCode, buildings, flats, residents, email, phone, ownerName, ownerEmail, ownerMobile, password } = req.body;

    if (!name || !ownerEmail || !password) return res.status(400).json({ error: 'Society name, owner email, and password are required' });
    if (password.length < 8 || password.length > 128) return res.status(400).json({ error: 'Password must be between 8 and 128 characters' });
    if (db.getSocietyByEmail(ownerEmail)) return res.status(409).json({ error: 'A society is already registered with this owner email' });

    let societyId;
    do { societyId = generateSocietyId(name); } while (db.getSociety(societyId));

    const passwordHash = await hashPassword(password);

    const society = {
      id: uuidv4(),
      societyId,
      name, address, city, state, pinCode,
      buildings: parseInt(buildings) || 0,
      flats: parseInt(flats) || 0,
      residents: parseInt(residents) || 0,
      email, phone,
      ownerName, ownerEmail, ownerMobile,
      passwordHash,
      role: 'owner',
      logoUrl: req.files?.logo ? `data:${req.files.logo[0].mimetype};base64,${req.files.logo[0].buffer.toString('base64')}` : null,
      bannerUrl: req.files?.banner ? `data:${req.files.banner[0].mimetype};base64,${req.files.banner[0].buffer.toString('base64')}` : null,
      createdAt: Date.now(),
    };
    db.createSociety(society);

    const token = generateToken({ id: society.id, societyId, role: 'owner', name: ownerName, email: ownerEmail });
    const { passwordHash: _, ...safeSociety } = society;

    res.status(201).json({ success: true, data: safeSociety, token, message: `Society registered! Your Society ID is ${societyId}` });
  } catch (err) { next(err); }
});

// ── POST /api/auth/register-resident ───────────────────────
router.post('/register-resident', upload.single('photo'), async (req, res, next) => {
  try {
    const { name, email, mobile, flat, building, password, societyId, emergencyContact } = req.body;
    if (!name || !email || !password || !societyId) return res.status(400).json({ error: 'Name, email, password, and Society ID are required' });
    if (password.length < 8 || password.length > 128) return res.status(400).json({ error: 'Password must be between 8 and 128 characters' });

    const society = db.getSociety(societyId.toUpperCase());
    if (!society) return res.status(404).json({ error: 'Invalid Society ID. Please check and try again.' });
    if (db.getResidentByEmail(email)) return res.status(409).json({ error: 'An account already exists with this email' });

    const passwordHash = await hashPassword(password);
    const resident = {
      id: uuidv4(),
      societyId: society.societyId,
      name, email, phone: mobile, flat, building,
      passwordHash, role: 'resident',
      emergencyContact: emergencyContact || '',
      avatar: name.slice(0, 2).toUpperCase(),
      photoUrl: req.file ? `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}` : null,
      points: 0, reports: 0, verifications: 0, badge: 'Rookie',
      verified: true, approved: true,
      createdAt: Date.now(),
    };
    db.createResident(resident);

    const token = generateToken({ id: resident.id, societyId: society.societyId, role: 'resident', name, email });
    const { passwordHash: _, ...safeResident } = resident;

    res.status(201).json({ success: true, data: safeResident, token, message: `Welcome to ${society.name}!` });
  } catch (err) { next(err); }
});

// ── POST /api/auth/verify-society ──────────────────────────
router.post('/verify-society', (req, res) => {
  const { societyId } = req.body;
  const society = db.getSociety((societyId || '').toUpperCase());
  if (!society) return res.status(404).json({ error: 'Society ID not found' });
  const { passwordHash, ...safe } = society;
  res.json({ success: true, data: safe });
});

// ── POST /api/auth/login ───────────────────────────────────
router.post('/login', async (req, res, next) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });
    if (password.length > 128) return res.status(400).json({ error: 'Invalid credentials' });

    let account, accountRole;
    if (role === 'owner') {
      account = db.getSocietyByEmail(email);
      accountRole = 'owner';
    } else {
      account = db.getResidentByEmail(email);
      accountRole = 'resident';
    }

    if (!account) return res.status(404).json({ error: 'Account not found' });
    const valid = await comparePassword(password, account.passwordHash);
    // Demo accounts use a fixed hash, so also allow "demo123" for seed accounts
    const isDemo = account.passwordHash?.startsWith('$2a$10$demo');
    if (!valid && !(isDemo && password === 'demo123')) return res.status(401).json({ error: 'Invalid credentials' });

    const token = generateToken({
      id: account.id,
      societyId: account.societyId,
      role: accountRole,
      name: accountRole === 'owner' ? account.ownerName : account.name,
      email: accountRole === 'owner' ? account.ownerEmail : account.email,
    });
    const { passwordHash, ...safe } = account;
    res.json({ success: true, data: { ...safe, role: accountRole }, token });
  } catch (err) { next(err); }
});

// ── GET /api/auth/me ────────────────────────────────────────
const { requireAuth } = require('../utils/auth');
router.get('/me', requireAuth, (req, res) => {
  let account;
  if (req.user.role === 'owner') {
    account = db.getSociety(req.user.societyId);
  } else {
    account = db.getResident(req.user.id);
  }
  if (!account) return res.status(404).json({ error: 'Account not found' });
  const { passwordHash, ...safe } = account;
  res.json({ success: true, data: { ...safe, role: req.user.role } });
});

module.exports = router;
