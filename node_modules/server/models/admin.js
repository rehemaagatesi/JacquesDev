import mongoose from 'mongoose';

const AdminSchema = new mongoose.Schema({
  AdminId: String,
  AdminName: {
    type: String,
    required: true,
    unique: true,
  },
  Password: {
    type: String,
    required: true,
  },
});

export default mongoose.model('Admin', AdminSchema);
