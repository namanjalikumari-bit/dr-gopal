const Appointment = require('../models/Appointment');
const Patient = require('../models/Patient');
const { storeUploadedFile } = require('../middleware/upload');
const { clean, validateAppointment } = require('../middleware/validators');
const generateAppointmentId = require('../utils/generateAppointmentId');
const { success, fail } = require('../utils/response');

// POST /api/appointments  (public, multipart/form-data, optional "report" file)
exports.createAppointment = async (req, res, next) => {
  try {
    // Honeypot — bots fill it, humans never see it.
    if (req.body.website) {
      return success(res, {
        status: 201,
        message: "Your appointment request has been submitted. Dr. Gopal's team will contact you shortly.",
        data: { appointmentId: generateAppointmentId() },
      });
    }

    const body = {
      patientName: clean(req.body.patientName, 80),
      age: req.body.age,
      gender: clean(req.body.gender, 10),
      phone: clean(req.body.phone, 10),
      email: clean(req.body.email, 100).toLowerCase(),
      symptoms: clean(req.body.symptoms, 1000),
      appointmentType: clean(req.body.appointmentType, 30),
      preferredDate: clean(req.body.preferredDate, 10),
      preferredTime: clean(req.body.preferredTime, 20),
      paymentOption: clean(req.body.paymentOption, 30) || 'Book Without Payment',
    };

    const errors = validateAppointment(body);
    if (errors.length) {
      return fail(res, { status: 400, message: errors[0], data: { errors } });
    }

    const reportFile = await storeUploadedFile(req.file);
    const paymentStatus = body.paymentOption === 'Pay ₹100 via UPI' ? 'optional-paid' : 'not-required';

    const appointment = await Appointment.create({
      ...body,
      age: Number(body.age),
      appointmentId: generateAppointmentId(),
      paymentStatus,
      reportFile,
    });

    await Patient.findOneAndUpdate(
      { phone: body.phone },
      {
        $set: { name: body.patientName, age: Number(body.age), gender: body.gender, email: body.email },
        $inc: { totalAppointments: 1 },
      },
      { upsert: true }
    );

    return success(res, {
      status: 201,
      message: "Your appointment request has been submitted. Dr. Gopal's team will contact you shortly.",
      data: { appointmentId: appointment.appointmentId },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/appointments  (admin only)
// Supports: search (patientName/phone), status, appointmentType, preferredDate, page, limit
exports.getAppointments = async (req, res, next) => {
  try {
    const { search = '', status = '', appointmentType = '', preferredDate = '' } = req.query;
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 20));

    const filter = {};
    if (status) filter.status = status;
    if (appointmentType) filter.appointmentType = appointmentType;
    if (preferredDate) filter.preferredDate = preferredDate;
    if (search) {
      const safe = String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { patientName: { $regex: safe, $options: 'i' } },
        { phone: { $regex: safe } },
      ];
    }

    const [appointments, total] = await Promise.all([
      Appointment.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit),
      Appointment.countDocuments(filter),
    ]);

    return success(res, {
      message: 'Appointments fetched successfully.',
      data: {
        appointments,
        pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
      },
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/appointments/:id  (admin only)
exports.getAppointmentById = async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return fail(res, { status: 404, message: 'Appointment not found.' });
    return success(res, { message: 'Appointment fetched successfully.', data: { appointment } });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/appointments/:id/status  (admin only)
// Confirming a slot that already has a Confirmed appointment for the same
// preferredDate + preferredTime returns 409 unless override=true is sent.
exports.updateAppointmentStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const override = req.body.override === true || req.body.override === 'true' || req.query.override === 'true';

    if (!['Pending', 'Confirmed', 'Completed', 'Cancelled'].includes(status)) {
      return fail(res, { status: 400, message: 'Invalid status.' });
    }

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) return fail(res, { status: 404, message: 'Appointment not found.' });

    if (status === 'Confirmed' && !override) {
      const conflict = await Appointment.findOne({
        _id: { $ne: appointment._id },
        preferredDate: appointment.preferredDate,
        preferredTime: appointment.preferredTime,
        status: 'Confirmed',
      });
      if (conflict) {
        return fail(res, {
          status: 409,
          message: `Slot already confirmed for ${conflict.patientName} (${conflict.appointmentId}) on ${appointment.preferredDate} at ${appointment.preferredTime}.`,
          data: {
            conflict: true,
            conflictingAppointmentId: conflict.appointmentId,
            conflictingPatientName: conflict.patientName,
          },
        });
      }
    }

    appointment.status = status;
    await appointment.save();
    return success(res, { message: 'Appointment status updated.', data: { appointment } });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/appointments/:id  (admin only)
exports.deleteAppointment = async (req, res, next) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) return fail(res, { status: 404, message: 'Appointment not found.' });
    return success(res, { message: 'Appointment deleted successfully.', data: null });
  } catch (err) {
    next(err);
  }
};
