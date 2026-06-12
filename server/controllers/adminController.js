const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');
const Appointment = require('../models/Appointment');
const Report = require('../models/Report');
const ContactQuery = require('../models/ContactQuery');
const { success, fail } = require('../utils/response');

// POST /api/admin/login
exports.login = async (req, res, next) => {
  try {
    const email = String(req.body.email || '').toLowerCase().trim();
    const password = String(req.body.password || '');

    if (!email || !password) {
      return fail(res, { status: 400, message: 'Email and password are required.' });
    }

    const admin = await Admin.findOne({ email });
    const ok = admin && (await bcrypt.compare(password, admin.passwordHash));
    if (!ok) {
      return fail(res, { status: 401, message: 'Invalid email or password.' });
    }

    const token = jwt.sign({ id: admin._id, email: admin.email }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    return success(res, {
      message: 'Logged in successfully.',
      data: { token, admin: { id: admin._id, email: admin.email } },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/me  (protected)
exports.getMe = async (req, res, next) => {
  try {
    const admin = await Admin.findById(req.admin.id).select('-passwordHash');
    if (!admin) return fail(res, { status: 404, message: 'Admin not found.' });
    return success(res, { message: 'Admin profile fetched successfully.', data: { admin } });
  } catch (err) {
    next(err);
  }
};

// GET /api/admin/dashboard  (protected)
exports.getDashboard = async (req, res, next) => {
  try {
    const today = new Date().toISOString().slice(0, 10);

    const [
      totalAppointments,
      todayAppointments,
      pendingAppointments,
      confirmedAppointments,
      completedAppointments,
      cancelledAppointments,
      reportReviewRequests,
      totalContactQueries,
    ] = await Promise.all([
      Appointment.countDocuments(),
      Appointment.countDocuments({ preferredDate: today }),
      Appointment.countDocuments({ status: 'Pending' }),
      Appointment.countDocuments({ status: 'Confirmed' }),
      Appointment.countDocuments({ status: 'Completed' }),
      Appointment.countDocuments({ status: 'Cancelled' }),
      Report.countDocuments({ status: 'Pending Review' }),
      ContactQuery.countDocuments(),
    ]);

    return success(res, {
      message: 'Dashboard summary fetched successfully.',
      data: {
        totalAppointments,
        todayAppointments,
        pendingAppointments,
        confirmedAppointments,
        completedAppointments,
        cancelledAppointments,
        reportReviewRequests,
        totalContactQueries,
      },
    });
  } catch (err) {
    next(err);
  }
};
