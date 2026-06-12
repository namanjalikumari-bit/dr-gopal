const router = require('express').Router();
const protect = require('../middleware/auth');
const { formLimiter } = require('../middleware/rateLimiters');
const c = require('../controllers/contactController');

// Public
router.post('/', formLimiter, c.createQuery);

// Admin only
router.get('/', protect, c.getQueries);
router.delete('/:id', protect, c.deleteQuery);

module.exports = router;
