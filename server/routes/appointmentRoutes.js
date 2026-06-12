const router = require('express').Router();
const upload = require('../middleware/upload');
const protect = require('../middleware/auth');
const { formLimiter } = require('../middleware/rateLimiters');
const c = require('../controllers/appointmentController');

// Public — booking must work without payment or login
router.post('/', formLimiter, upload.single('report'), c.createAppointment);

// Admin only — patient data is private
router.get('/', protect, c.getAppointments);
router.get('/:id', protect, c.getAppointmentById);
router.patch('/:id/status', protect, c.updateAppointmentStatus);
router.delete('/:id', protect, c.deleteAppointment);

module.exports = router;
