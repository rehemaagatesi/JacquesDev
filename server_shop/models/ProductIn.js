const mongoose = require('mongoose');

const productInSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: [true, 'Please provide a product ID']
  },
  date: {
    type: Date,
    required: [true, 'Please provide a date'],
    default: Date.now
  },
  quantity: {
    type: Number,
    required: [true, 'Please provide quantity'],
    min: 1
  },
  uniquePrice: {
    type: Number,
    required: [true, 'Please provide unit price']
  },
  totalPrice: {
    type: Number,
    default: 0
  },
  notes: {
    type: String,
    default: ''
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Auto-calculate totalPrice before saving
productInSchema.pre('save', function(next) {
  if (this.quantity && this.uniquePrice) {
    this.totalPrice = this.quantity * this.uniquePrice;
  }
  next();
});

module.exports = mongoose.model('ProductIn', productInSchema);
