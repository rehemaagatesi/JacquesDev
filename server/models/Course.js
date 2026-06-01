const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  code:        { type: String, unique: true, required: true },
  description: { type: String },
  teacher:     { type: mongoose.Schema.Types.ObjectId, ref: 'Staff' },
  class:       { type: String },
  schedule:    [{
    day:       { type: String },
    startTime: { type: String },
    endTime:   { type: String },
    room:      { type: String },
  }],
  students:    [{ type: mongoose.Schema.Types.ObjectId, ref: 'Student' }],
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);