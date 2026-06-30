require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const authRoutes = require('./routes/auth');
const issueRoutes = require('./routes/issues');
const residentRoutes = require('./routes/residents');
const noticeRoutes = require('./routes/notices');
const serviceRoutes = require('./routes/services');
const emergencyRoutes = require('./routes/emergency');
const communityRoutes = require('./routes/community');
const statsRoutes = require('./routes/stats');
const notificationRoutes = require('./routes/notifications');
const aiRoutes = require('./routes/ai');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin: [process.env.FRONTEND_URL || 'http://localhost:3000', /\.web\.app$/, /\.firebaseapp\.com$/],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));
app.use(morgan('dev'));
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ extended: true, limit: '15mb' }));

const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false });
app.use('/api/', apiLimiter);

app.use('/api/auth', authRoutes);
app.use('/api/issues', issueRoutes);
app.use('/api/residents', residentRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/emergency', emergencyRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/ai', aiRoutes);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    version: '2.0.0',
    platform: 'Society Management Platform',
    services: { gemini: !!process.env.GEMINI_API_KEY, jwt: !!process.env.JWT_SECRET },
    demoSocietyId: 'GREENVALLEY-2845',
  });
});

app.use((err, req, res, next) => {
  console.error('[ERROR]', err.stack);
  res.status(err.status || 500).json({ error: err.message || 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`\n🏘️  Society Management Platform backend running on port ${PORT}`);
  console.log(`   Health: http://localhost:${PORT}/api/health`);
  console.log(`   Gemini AI: ${process.env.GEMINI_API_KEY ? '✅ configured' : '⚠️  missing GEMINI_API_KEY (demo mode active)'}`);
  console.log(`   Demo Society ID: GREENVALLEY-2845`);
  console.log(`   Demo Owner Login: rajesh@greenvalley.com / demo123`);
  console.log(`   Demo Resident Login: priya@demo.com / demo123\n`);
});

module.exports = app;
