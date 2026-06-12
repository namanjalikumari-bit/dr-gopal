const crypto = require('crypto');

// e.g. APT-20260612-A1B2
module.exports = function generateAppointmentId() {
  const ymd = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  return `APT-${ymd}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
};
