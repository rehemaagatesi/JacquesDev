import mongoose from 'mongoose';
import express from  'express';
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import candidateRoutes from './Routes/candidate.js'
import gradeRoutes from './Routes/grade.js'
import adminRoutes from './Routes/admin.js'
import supervisor from './Routes/supervisor.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 7000
const MONGOURL = process.env.MONGOURL || 'mongodb://localhost:27017/RDL'

app.use(express.json())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}))
app.use(express.urlencoded({ extended: true }))

// Database connection
mongoose.connect(MONGOURL)
  .then(() => {
    console.log('✓ MongoDB connected successfully')
  })
  .catch((error) => {
    console.error('✗ MongoDB connection failed:', error.message)
    process.exit(1)
  })

const db = mongoose.connection
db.on('error', (error) => {
  console.error('Database error:', error)
})
db.on('disconnected', () => {
  console.warn('MongoDB disconnected')
})

// Routes
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')))
app.use('/api', adminRoutes)
app.use('/api', candidateRoutes)
app.use('/api', gradeRoutes)
app.use('/api', supervisor)

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'Server is running' })
})

// Start Server
app.listen(PORT, () => {
  console.log(`✓ Server running on http://localhost:${PORT}`)
})
