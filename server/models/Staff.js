const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  user:       { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  staffId:    { type: String, unique: true },
  department: { type: String },
  subject:    { type: String },
  phone:      { type: String },
  qualification: { type: String },
  joinDate:   { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Staff', staffSchema);