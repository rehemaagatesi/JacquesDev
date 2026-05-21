const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String },
  course:      { type: mongoose.Schema.Types.ObjectId, ref: 'Course' },
  dueDate:     { type: Date },
  attachments: [{ type: String }],
  submissions: [{
    student:    { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
    file:       { type: String },
    submittedAt:{ type: Date, default: Date.now },
    grade:      { type: Number },
    feedback:   { type: String },
  }],
}, { timestamps: true });

module.exports = mongoose.model('Assignment', assignmentSchema);