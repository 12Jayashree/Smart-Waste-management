require('dotenv').config();
const User = require('../models/User');
const { connectDB, disconnectDB } = require('../config/db');

async function seedAdmin() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error('Set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD before running the seed command');
  }
  if (ADMIN_PASSWORD.length < 12 || Buffer.byteLength(ADMIN_PASSWORD, 'utf8') > 72) {
    throw new Error('ADMIN_PASSWORD must be at least 12 characters and no more than 72 UTF-8 bytes');
  }

  await connectDB();
  const email = ADMIN_EMAIL.trim().toLowerCase();
  let admin = await User.findOne({ email }).select('+password');
  if (admin && admin.role !== 'Admin') {
    throw new Error('The configured admin email already belongs to a User account');
  }
  if (!admin) {
    admin = new User({ name: ADMIN_NAME, email, password: ADMIN_PASSWORD, role: 'Admin' });
  } else {
    admin.name = ADMIN_NAME.trim();
    admin.password = ADMIN_PASSWORD;
  }
  await admin.save();
  console.log('Admin account ready.');
}

seedAdmin()
  .catch((error) => {
    console.error('Unable to seed admin:', error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (require('mongoose').connection.readyState) await disconnectDB();
  });
