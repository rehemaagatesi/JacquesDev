const express = require('express');
const router = express.Router();
const Fee = require('../models/Fee');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, adminOnly, async (req, res) => {
  const fees = await Fee.find().populate({ path: 'student', populate: { path: 'user', select: 'name' } });
  res.json(fees);
});

router.get('/student/:studentId', protect, async (req, res) => {
  const fees = await Fee.find({ student: req.params.studentId });
  res.json(fees);
});

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const fee = await Fee.create(req.body);
    res.status(201).json(fee);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  const fee = await Fee.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(fee);
});

// Mark as paid
router.patch('/:id/pay', protect, adminOnly, async (req, res) => {
  const fee = await Fee.findByIdAndUpdate(req.params.id,
    { status: 'paid', paidAt: new Date() }, { new: true });
  res.json(fee);
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Fee.findByIdAndDelete(req.params.id);
  res.json({ message: 'Fee deleted' });
});

module.exports = router;