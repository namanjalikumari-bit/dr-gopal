const ContactQuery = require('../models/ContactQuery');
const { clean, validateContact } = require('../middleware/validators');
const { success, fail } = require('../utils/response');

// POST /api/contact  (public)
exports.createQuery = async (req, res, next) => {
  try {
    if (req.body.website) {
      return success(res, { status: 201, message: 'Message sent. We will get back to you soon.' });
    }

    const body = {
      name: clean(req.body.name, 80),
      phone: clean(req.body.phone, 10),
      message: clean(req.body.message, 1000),
    };

    const errors = validateContact(body);
    if (errors.length) {
      return fail(res, { status: 400, message: errors[0], data: { errors } });
    }

    await ContactQuery.create(body);
    return success(res, { status: 201, message: 'Message sent. We will get back to you soon.' });
  } catch (err) {
    next(err);
  }
};

// GET /api/contact  (admin only)
exports.getQueries = async (req, res, next) => {
  try {
    const queries = await ContactQuery.find().sort({ createdAt: -1 }).limit(200);
    return success(res, { message: 'Contact queries fetched successfully.', data: { queries } });
  } catch (err) {
    next(err);
  }
};

// DELETE /api/contact/:id  (admin only)
exports.deleteQuery = async (req, res, next) => {
  try {
    const query = await ContactQuery.findByIdAndDelete(req.params.id);
    if (!query) return fail(res, { status: 404, message: 'Query not found.' });
    return success(res, { message: 'Query deleted successfully.', data: null });
  } catch (err) {
    next(err);
  }
};
