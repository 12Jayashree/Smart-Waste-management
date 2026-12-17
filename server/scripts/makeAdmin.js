
require('dotenv').config();

const mongoose = require('mongoose');
const User = require('../models/User');

async function makeAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = 'testuser@gmail.com';

    const user = await User.findOne({ email });

    if (!user) {
      console.log('User account not found:', email);
      return;
    }

    await User.updateOne(
      { _id: user._id },
      { $set: { role: 'Admin' } }
    );

    console.log('Admin role assigned successfully!');
    console.log('Email:', email);
    console.log('Role: Admin');

  } catch (error) {
    console.error('Error:', error.message);
  } finally {
    await mongoose.disconnect();
  }
}

makeAdmin();
