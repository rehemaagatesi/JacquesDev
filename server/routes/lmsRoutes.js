const express = require('express');
const router = express.Router();
const Assignment = require('../models/Assignment');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// Get all assignments
router.get('/assignments', protect, async (req, res) => {
  const assignments = await Assignment.find().populate('course', 'name code');
  res.json(assignments);
});

// Create assignment
router.post('/assignments', protect, async (req, res) => {
  try {
    const assignment = await Assignment.create(req.body);
    res.status(201).json(assignment);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Submit assignment (student)
router.post('/assignments/:id/submit', protect, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    assignment.submissions.push({
      student: req.body.studentId,
      file: req.body.file,
      submittedAt: new Date(),
    });
    await assignment.save();
    res.json(assignment);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// Grade submission
router.patch('/assignments/:id/grade/:studentId', protect, async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    const sub = assignment.submissions.find(s => s.student.toString() === req.params.studentId);
    if (sub) { sub.grade = req.body.grade; sub.feedback = req.body.feedback; }
    await assignment.save();
    res.json(assignment);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.delete('/assignments/:id', protect, adminOnly, async (req, res) => {
  await Assignment.findByIdAndDelete(req.params.id);
  res.json({ message: 'Assignment deleted' });
});

module.exports = router;