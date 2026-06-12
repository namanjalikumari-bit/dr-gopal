const Report = require('../models/Report');
const { storeUploadedFile } = require('../middleware/upload');
const { clean, validateReport } = require('../middleware/validators');
const { success, fail } = require('../utils/response');

// POST /api/reports  (public, multipart/form-data, required "report" file)
exports.uploadReport = async (req, res, next) => {
  try {
    if (req.body.website) {
      return success(res, { status: 201, message: 'Report uploaded successfully. Dr. Gopal will review it and contact you.' });
    }

    const body = {
      patientName: clean(req.body.patientName, 80),
      phone: clean(req.body.phone, 10),
      note: clean(req.body.note, 500),
      appointmentId: clean(req.body.appointmentId, 30),
    };

    const errors = validateReport(body);
    if (!req.file) errors.push('Please attach a report file (PDF/JPG/PNG, max 5 MB).');
    if (errors.length) {
      return fail(res, { status: 400, message: errors[0], data: { errors } });
    }

    const reportFile = await storeUploadedFile(req.file);
    await Report.create({ ...body, reportFile });

    return success(res, {
      status: 201,
      message: 'Report uploaded successfully. Dr. Gopal will review it and contact you.',
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/reports  (admin only)
exports.getReports = async (req, res, next) => {
  try {
    const reports = await Report.find().sort({ createdAt: -1 }).limit(200);
    return success(res, { message: 'Reports fetched successfully.', data: { reports } });
  } catch (err) {
    next(err);
  }
};

// PATCH /api/reports/:id/status  (admin only)
exports.updateReportStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!['Pending Review', 'Reviewed'].includes(status)) {
      return fail(res, { status: 400, message: 'Invalid status.' });
    }
    const report = await Report.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!report) return fail(res, { status: 404, message: 'Report not found.' });
    return success(res, { message: 'Report status updated.', data: { report } });
  } catch (err) {
    next(err);
  }
};
