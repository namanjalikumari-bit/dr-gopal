const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, unique: true, index: true },
    age: { type: Number },
    gender: { type: String },
    email: { type: String, trim: true, lowercase: true, default: '' },
    totalAppointments: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Patient', patientSchema);
