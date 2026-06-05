import mongoose from 'mongoose';

const StockInSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },
  stockInId:{
    type: String,
    required: true,
    unique: true,
  },
  itemname: { type: String, required: true },
  description: { type: String },
  Quantityin: { type: Number, required: true },
  supliername: { type: String, required: true },
  stockinDate: { type: Date, default: Date.now }
});

export default mongoose.model('StockIn', StockInSchema);