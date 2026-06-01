const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const connectDB = require('./config/db');
const { verifyMailerConnection } = require('./config/mailer');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Handle malformed JSON bodies gracefully
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON payload' });
  }
  return next(err);
});

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/students', require('./routes/studentRoutes'));
app.use('/api/staff', require('./routes/staffRoutes'));
app.use('/api/courses', require('./routes/courseRoutes'));
app.use('/api/fees', require('./routes/feeRoutes'));
app.use('/api/lms', require('./routes/lmsRoutes'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  const mailStatus = await verifyMailerConnection();
  if (mailStatus.enabled && mailStatus.ok) {
    console.log(mailStatus.message);
  } else {
    console.warn(mailStatus.message);
  }
});
