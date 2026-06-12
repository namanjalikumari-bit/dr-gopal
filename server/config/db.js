const dns = require('dns');
const mongoose = require('mongoose');

// Some local/corporate DNS resolvers can't answer the SRV lookup that
// mongodb+srv:// URIs need, which fails with "querySrv ECONNREFUSED".
// Falling back to public resolvers fixes this without affecting hosts
// (e.g. Render) where the default resolver already works.
if (process.env.MONGO_URI?.startsWith('mongodb+srv://')) {
  dns.setServers(['8.8.8.8', '1.1.1.1', ...dns.getServers()]);
}

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
