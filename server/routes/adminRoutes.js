const router = require('express').Router();
const protect = require('../middleware/auth');
const { loginLimiter } = require('../middleware/rateLimiters');
const c = require('../controllers/adminController');

router.post('/login', loginLimiter, c.login);
router.get('/me', protect, c.getMe);
router.get('/dashboard', protect, c.getDashboard);

module.exports = router;
