import mongoose from 'mongoose';

const supervisorSchema = new mongoose.Schema({
  SupervisorId: {
    type: String,
    required: true,
    unique: true,
  },
  SupervisorName: {
    type: String,
    required: true,
  },
  Email: {
    type: String,
    required: true,
    unique: true,
  },
  Phone: {
    type: String,
    required: true,
  },
  supervisorTitle: {
    type: String,
    required: true,
  },
  Address: {
    type: String,
    required: true,
  },
  SupervisorImage: {
    type: String,
    default: '',
  },
  CandidateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Candidate',
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model('Supervisor', supervisorSchema);