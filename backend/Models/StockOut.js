import mongoose from 'mongoose';

const StockOutSchema = new mongoose.Schema({
  stockInId: {
    type: String,
    required: true
  },
  Quantityout: { type: Number, required: true },
  stockoudate: { type: Date, default: Date.now }
});

export default mongoose.model('StockOut', StockOutSchema);