const mongoose = require('mongoose');

const studentRequestSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true, index: true },
    password: { type: String, required: true },
    dob: { type: Date },
    gender: { type: String, enum: ['Male', 'Female'] },
    parentName: { type: String, required: true, trim: true },
    parentContact: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    mobile: { type: String, trim: true },
    address: { type: String, required: true, trim: true },
    previousSchool: { type: String, trim: true },
    program: { type: String, required: true, trim: true },
    year: { type: Number, required: true },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
      index: true,
    },
    adminReply: { type: String, default: '' },
    reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    reviewedAt: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model('StudentRequest', studentRequestSchema);
