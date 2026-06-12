const router = require('express').Router();
const upload = require('../middleware/upload');
const protect = require('../middleware/auth');
const { formLimiter } = require('../middleware/rateLimiters');
const c = require('../controllers/reportController');

// Public
router.post('/', formLimiter, upload.single('report'), c.uploadReport);

// Admin only
router.get('/', protect, c.getReports);
router.patch('/:id/status', protect, c.updateReportStatus);

module.exports = router;
