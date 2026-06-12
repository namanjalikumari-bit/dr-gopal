// Lightweight manual validators built on top of `validator`.
const validator = require('validator');

const PHONE_RE = /^[6-9]\d{9}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

exports.PHONE_RE = PHONE_RE;

exports.clean = (v, max = 1000) => validator.trim(String(v ?? '')).slice(0, max);

exports.validateAppointment = (b) => {
  const errors = [];
  if (!b.patientName || b.patientName.length < 2) errors.push('Please enter the patient name.');
  const age = Number(b.age);
  if (!Number.isFinite(age) || age < 0 || age > 120) errors.push('Please enter a valid age.');
  if (!['Male', 'Female', 'Other'].includes(b.gender)) errors.push('Please select gender.');
  if (!PHONE_RE.test(b.phone || '')) errors.push('Please enter a valid 10-digit mobile number.');
  if (b.email && !validator.isEmail(b.email)) errors.push('Please enter a valid email or leave it blank.');
  if (!b.symptoms || b.symptoms.length < 3) errors.push('Please describe the problem briefly.');
  if (!['Clinic Visit', 'Phone Call', 'Report Review'].includes(b.appointmentType)) errors.push('Please select appointment type.');
  if (!DATE_RE.test(b.preferredDate || '')) errors.push('Please choose a preferred date.');
  if (!b.preferredTime) errors.push('Please choose a preferred time.');
  if (!['Book Without Payment', 'Pay ₹100 via UPI'].includes(b.paymentOption)) errors.push('Please select a payment option.');
  return errors;
};

exports.validateContact = (b) => {
  const errors = [];
  if (!b.name || b.name.length < 2) errors.push('Please enter your name.');
  if (!PHONE_RE.test(b.phone || '')) errors.push('Please enter a valid 10-digit mobile number.');
  if (!b.message || b.message.length < 5) errors.push('Please write your message.');
  return errors;
};

exports.validateReport = (b) => {
  const errors = [];
  if (!b.patientName || b.patientName.length < 2) errors.push('Please enter the patient name.');
  if (!PHONE_RE.test(b.phone || '')) errors.push('Please enter a valid 10-digit mobile number.');
  return errors;
};
