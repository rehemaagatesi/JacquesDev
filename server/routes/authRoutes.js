const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

// Register
router.post('/register', async (req, res) => {
  const { name, email, password, role, adminKey } = req.body;
  try {
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const exists = await User.findOne({ email: normalizedEmail });
    if (exists) return res.status(409).json({ message: 'User already exists' });

    const allowedRoles = ['admin', 'student', 'parent', 'stakeholder'];
    const requestedRole = allowedRoles.includes(role) ? role : 'student';
    const safeRole = requestedRole;

    // Allow creating the first admin without a key.
    // After an admin exists, admin creation requires ADMIN_CREATION_KEY.
    if (safeRole === 'admin') {
      const adminExists = await User.exists({ role: 'admin' });
      if (adminExists && adminKey !== process.env.ADMIN_CREATION_KEY) {
        return res.status(403).json({ message: 'Invalid admin creation key' });
      }
    }

    // Create user directly in collection to avoid save-hook runtime issues.
    const hashedPassword = await bcrypt.hash(password, 10);
    const now = new Date();
    const result = await User.collection.insertOne({
      name: String(name).trim(),
      email: normalizedEmail,
      password: hashedPassword,
      role: safeRole,
      avatar: '',
      createdAt: now,
      updatedAt: now,
    });

    const user = await User.findById(result.insertedId).lean();
    res.status(201).json({ _id: user._id, name: user.name, email: user.email,
      role: user.role, token: generateToken(user._id) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });
    if (user && await user.matchPassword(password)) {
      res.json({ _id: user._id, name: user.name, email: user.email,
        role: user.role, token: generateToken(user._id) });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
