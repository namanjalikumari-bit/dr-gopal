const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, trim: true, index: true },
    note: { type: String, trim: true, maxlength: 500, default: '' },
    reportFile: { type: String, required: true },
    appointmentId: { type: String, default: '' },
    status: {
      type: String,
      enum: ['Pending Review', 'Reviewed'],
      default: 'Pending Review',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Report', reportSchema);
