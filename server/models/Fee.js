const mongoose = require('mongoose');

const feeSchema = new mongoose.Schema({
  student:     { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  amount:      { type: Number, required: true },
  type:        { type: String, enum: ['tuition', 'exam', 'library', 'other'] },
  term:        { type: String },
  year:        { type: Number },
  status:      { type: String, enum: ['paid', 'unpaid', 'partial'], default: 'unpaid' },
  paidAt:      { type: Date },
  receipt:     { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Fee', feeSchema);