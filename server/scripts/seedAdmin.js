// Creates/updates the admin user from .env with a bcrypt-hashed password.
// Run once: npm run seed:admin
require('dotenv').config();
const dns = require('dns');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Admin = require('../models/Admin');

(async () => {
  try {
    const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!MONGO_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error('Set MONGO_URI, ADMIN_EMAIL and ADMIN_PASSWORD in .env first.');
    }
    if (MONGO_URI.startsWith('mongodb+srv://')) {
      dns.setServers(['8.8.8.8', '1.1.1.1', ...dns.getServers()]);
    }
    await mongoose.connect(MONGO_URI);
    const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 12);
    await Admin.findOneAndUpdate(
      { email: ADMIN_EMAIL.toLowerCase() },
      { email: ADMIN_EMAIL.toLowerCase(), passwordHash },
      { upsert: true }
    );
    console.log(`Admin user ready: ${ADMIN_EMAIL}`);
    console.log('You can now log in at /admin/login');
    process.exit(0);
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
})();
