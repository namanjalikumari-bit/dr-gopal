// Shared helpers for the { success, message, data } response shape.
exports.success = (res, { status = 200, message = '', data = null } = {}) =>
  res.status(status).json({ success: true, message, data });

exports.fail = (res, { status = 400, message = 'Something went wrong.', data = null } = {}) =>
  res.status(status).json({ success: false, message, data });
