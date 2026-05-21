const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user:          { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  studentId:     { type: String, unique: true, required: true },
  class:         { type: String, required: true },
  stream:        { type: String },
  dateOfBirth:   { type: Date },
  gender:        { type: String, enum: ['Male', 'Female'] },
  parentName:    { type: String },
  parentContact: { type: String },
  phone:         { type: String },
  mobile:        { type: String },
  address:       { type: String },
  enrollmentYear:{ type: Number },
  status:        { type: String, enum: ['active', 'inactive', 'graduated'], default: 'active' },
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);