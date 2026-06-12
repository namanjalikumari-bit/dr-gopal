const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoSanitize = require('express-mongo-sanitize');
const { apiLimiter } = require('./middleware/rateLimiters');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.set('trust proxy', 1); // required behind Render/Vercel proxies for rate limiting

// --- Security & logging middleware ---
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '20kb' }));
app.use(mongoSanitize());
app.use('/api', apiLimiter);

// Uploaded reports (local dev only — use Cloudinary + signed URLs in production)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- Routes ---
app.use('/api/appointments', require('./routes/appointmentRoutes'));
app.use('/api/reports', require('./routes/reportRoutes'));
app.use('/api/contact', require('./routes/contactRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

app.get('/', (req, res) => res.json({ success: true, message: 'Dr. Gopal API server is running', data: null }));

app.get('/api/health', (req, res) => res.json({ success: true, message: 'API running', data: null }));

app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found', data: null }));
app.use(errorHandler);

module.exports = app;
