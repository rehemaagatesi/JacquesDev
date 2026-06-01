const express = require('express');
const router = express.Router();
const Course = require('../models/Course');
const { protect, adminOnly } = require('../middleware/authMiddleware');

router.get('/', protect, async (req, res) => {
  const courses = await Course.find()
    .populate('teacher', 'staffId')
    .populate('teacher');
  res.json(courses);
});

router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/:id', protect, adminOnly, async (req, res) => {
  const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(course);
});

router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Course.findByIdAndDelete(req.params.id);
  res.json({ message: 'Course deleted' });
});

// Enroll student
router.post('/:id/enroll', protect, async (req, res) => {
  const course = await Course.findById(req.params.id);
  if (!course.students.includes(req.body.studentId)) {
    course.students.push(req.body.studentId);
    await course.save();
  }
  res.json(course);
});

module.exports = router;