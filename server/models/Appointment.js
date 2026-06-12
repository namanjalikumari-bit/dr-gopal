const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema(
  {
    appointmentId: { type: String, required: true, unique: true, index: true },
    patientName: { type: String, required: true, trim: true, maxlength: 80 },
    age: { type: Number, required: true, min: 0, max: 120 },
    gender: { type: String, required: true, enum: ['Male', 'Female', 'Other'] },
    phone: { type: String, required: true, trim: true, index: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    symptoms: { type: String, required: true, trim: true, maxlength: 1000 },
    appointmentType: {
      type: String,
      required: true,
      enum: ['Clinic Visit', 'Phone Call', 'Report Review'],
    },
    preferredDate: { type: String, required: true, index: true }, // YYYY-MM-DD
    preferredTime: { type: String, required: true },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Completed', 'Cancelled'],
      default: 'Pending',
      index: true,
    },
    paymentOption: {
      type: String,
      enum: ['Book Without Payment', 'Pay ₹100 via UPI'],
      default: 'Book Without Payment',
    },
    paymentStatus: {
      type: String,
      enum: ['unpaid', 'optional-paid', 'not-required'],
      default: 'not-required',
    },
    reportFile: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Appointment', appointmentSchema);
