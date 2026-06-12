const multer = require('multer');
const path = require('path');
const crypto = require('crypto');

const IS_CLOUDINARY = process.env.UPLOAD_MODE === 'cloudinary';

const ALLOWED_MIME = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
const ALLOWED_EXT = ['.pdf', '.jpg', '.jpeg', '.png'];

const fileFilter = (req, file, cb) => {
  const ext = path.extname(file.originalname).toLowerCase();
  if (ALLOWED_MIME.includes(file.mimetype) && ALLOWED_EXT.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF, JPG, JPEG or PNG files are allowed.'));
  }
};

// LOCAL mode: save to server/uploads (testing only — Render's disk is ephemeral).
// CLOUDINARY mode: keep file in memory, controllers stream it to Cloudinary.
const storage = IS_CLOUDINARY
  ? multer.memoryStorage()
  : multer.diskStorage({
      destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
      filename: (req, file, cb) => {
        const safeExt = path.extname(file.originalname).toLowerCase();
        cb(null, `report-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${safeExt}`);
      },
    });

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
});

// Returns the value to store in MongoDB:
// - local mode      -> "/uploads/report-....pdf" (served by this server)
// - cloudinary mode -> full https URL
const storeUploadedFile = async (file) => {
  if (!file) return '';
  if (!IS_CLOUDINARY) return `/uploads/${file.filename}`;

  const cloudinary = require('../config/cloudinary');
  const result = await new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'dr-gopal-reports', resource_type: 'auto' },
      (err, res) => (err ? reject(err) : resolve(res))
    );
    stream.end(file.buffer);
  });
  return result.secure_url;
};

module.exports = upload;
module.exports.storeUploadedFile = storeUploadedFile;
