const dotenv = require('dotenv');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

dotenv.config();

async function run() {
  const name = process.env.ADMIN_NAME || 'System Admin';
  const email = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD || '';

  if (!email || !password) {
    console.error('Missing ADMIN_EMAIL or ADMIN_PASSWORD in environment.');
    process.exit(1);
  }

  await mongoose.connect(process.env.MONGO_URI);

  const existing = await User.findOne({ email });
  if (existing) {
    console.log(`Admin/user already exists for email: ${email}`);
    process.exit(0);
  }

  const hashed = await bcrypt.hash(password, 10);
  const now = new Date();

  await User.collection.insertOne({
    name,
    email,
    password: hashed,
    role: 'admin',
    avatar: '',
    createdAt: now,
    updatedAt: now,
  });

  console.log(`Admin created: ${email}`);
  process.exit(0);
}

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
