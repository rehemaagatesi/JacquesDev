const express = require('express');
const router = express.Router();
const Staff = require('../models/Staff');
const User = require('../models/User');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, adminOnly, async (req, res) => {
  const staff = await Staff.find().populate('user', 'name email');
  res.json(staff);
});

router.post('/', protect, adminOnly, async (req, res) => {
  const { name, email, password, staffId, department, subject, phone, qualification, joinDate } = req.body;
  try {
    const user = await User.create({ name, email, password, role: 'staff' });
    const staff = await Staff.create({ user: user._id, staffId, department, subject, phone, qualification, joinDate });
    res.status(201).json(staff);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  const staff = await Staff.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(staff);
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  const staff = await Staff.findById(req.params.id);
  await User.findByIdAndDelete(staff.user);
  await Staff.findByIdAndDelete(req.params.id);
  res.json({ message: 'Staff deleted' });
});

module.exports = router;