const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const Student = require('../models/Student');
const StudentRequest = require('../models/StudentRequest');
const User = require('../models/User');
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  sendAdmissionRequestReceivedEmail,
  sendAdmissionReviewEmail,
  hasValidMailerConfig,
  getMailerConfig,
  notifyAdmissionRequestReceived,
  notifyAdmissionDecision,
} = require('../config/mailer');

// GET all students
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const students = await Student.find().populate('user', 'name email');
    res.json(students);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// POST create student
router.post('/', protect, adminOnly, async (req, res) => {
  const { name, email, password, studentId, class: cls, stream,
          dateOfBirth, gender, parentName, parentContact, phone, mobile, address, enrollmentYear } = req.body;
  try {
    const user = await User.create({ name, email, password, role: 'student', phone, mobile });
    const student = await Student.create({
      user: user._id, studentId, class: cls, stream, dateOfBirth,
      gender, parentName, parentContact, phone, mobile, address, enrollmentYear
    });
    res.status(201).json(student);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// POST public student account request
router.post('/requests', async (req, res) => {
  const {
    fullName,
    email,
    password,
    dob,
    gender,
    parentName,
    parentContact,
    phone,
    mobile,
    address,
    previousSchool,
    program,
    year,
  } = req.body;

  try {
    if (!fullName || !email || !password || !parentName || !parentContact || !address || !program) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) return res.status(409).json({ message: 'Email is already registered' });

    const existingRequest = await StudentRequest.findOne({
      email: normalizedEmail,
      status: { $in: ['pending', 'approved'] },
    });
    if (existingRequest) {
      return res.status(409).json({ message: 'A request already exists for this email' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const request = await StudentRequest.create({
      fullName,
      email: normalizedEmail,
      password: hashedPassword,
      dob: dob || undefined,
      gender,
      parentName,
      parentContact,
      phone,
      mobile,
      address,
      previousSchool,
      program,
      year: Number(year) || new Date().getFullYear(),
      status: 'pending',
    });

    // Send notification via phone or email (with fallback)
    const notificationLog = await notifyAdmissionRequestReceived({
      toEmail: normalizedEmail,
      phone,
      mobile: mobile || parentContact,
      fullName,
    });

    res.status(201).json({
      message: 'Request submitted to Admin. You will be contacted on the number provided.',
      requestId: request._id,
      notification: notificationLog,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET pending/all student account requests (admin)
router.get('/requests', protect, adminOnly, async (req, res) => {
  try {
    const requests = await StudentRequest.find()
      .sort({ createdAt: -1 })
      .select('-password');
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH review a student account request (admin)
router.patch('/requests/:id/review', protect, adminOnly, async (req, res) => {
  const { action, adminReply, studentId, class: cls, stream, enrollmentYear } = req.body;

  try {
    const request = await StudentRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'This request has already been reviewed' });
    }

    if (!['approve', 'reject'].includes(action)) {
      return res.status(400).json({ message: 'Invalid action' });
    }

    request.status = action === 'approve' ? 'approved' : 'rejected';
    request.adminReply = String(adminReply || '').trim();
    request.reviewedBy = req.user._id;
    request.reviewedAt = new Date();

    if (action === 'approve') {
      if (!studentId || !cls) {
        return res.status(400).json({ message: 'studentId and class are required to approve' });
      }

      const existingUser = await User.findOne({ email: request.email });
      if (existingUser) return res.status(409).json({ message: 'Email is already registered' });

      const existingStudent = await Student.findOne({ studentId });
      if (existingStudent) return res.status(409).json({ message: 'Student ID already exists' });

      const now = new Date();
      const createdUser = await User.collection.insertOne({
        name: request.fullName,
        email: request.email,
        password: request.password,
        role: 'student',
        avatar: '',
        phone: request.phone || '',
        mobile: request.mobile || '',
        createdAt: now,
        updatedAt: now,
      });

      await Student.create({
        user: createdUser.insertedId,
        studentId,
        class: cls,
        stream,
        dateOfBirth: request.dob,
        gender: request.gender,
        parentName: request.parentName,
        parentContact: request.parentContact,
        phone: request.phone,
        mobile: request.mobile,
        address: request.address,
        enrollmentYear: Number(enrollmentYear) || Number(request.year) || new Date().getFullYear(),
        status: 'active',
      });
    }

    await request.save();

    // Send notification via phone or email (with fallback)
    const notificationLog = await notifyAdmissionDecision({
      toEmail: request.email,
      phone: request.phone,
      mobile: request.mobile,
      fullName: request.fullName,
      action,
      adminReply: request.adminReply,
    });

    const contactPhone = request.mobile || request.phone || request.parentContact;
    res.json({
      message:
        action === 'approve'
          ? `Request approved. Contact student via ${contactPhone}.`
          : `Request rejected. Contact student via ${contactPhone}.`,
      notification: notificationLog,
      request: {
        _id: request._id,
        fullName: request.fullName,
        email: request.email,
        parentContact: request.parentContact,
        phone: request.phone,
        mobile: request.mobile,
        status: request.status,
        adminReply: request.adminReply,
        reviewedAt: request.reviewedAt,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET single student
router.get('/:id', protect, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id).populate('user', 'name email');
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// PUT update student
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(student);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// DELETE student
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: 'Not found' });
    await User.findByIdAndDelete(student.user);
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: 'Student deleted' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
