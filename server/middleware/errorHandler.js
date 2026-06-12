const multer = require('multer');

module.exports = function errorHandler(err, req, res, next) {
  if (err instanceof multer.MulterError) {
    const message =
      err.code === 'LIMIT_FILE_SIZE'
        ? 'File is too large. Maximum allowed size is 5 MB.'
        : 'File upload failed. Please try again.';
    return res.status(400).json({ success: false, message, data: null });
  }
  if (err.message && err.message.includes('Only PDF')) {
    return res.status(400).json({ success: false, message: err.message, data: null });
  }
  console.error(err);
  res.status(500).json({ success: false, message: 'Something went wrong. Please try again.', data: null });
};
