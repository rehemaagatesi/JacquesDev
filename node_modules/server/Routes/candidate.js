import express from 'express'
import multer from 'multer'
import path from 'path'
import fs from 'fs'
import { Candidatecreate, getCandidates, updateCandidate, deleteCandidate } from '../Controller/Candidate.js'

const route = express.Router();

const uploadDir = path.join(process.cwd(), 'uploads')
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadDir),
    filename: (req, file, cb) => {
        const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_')
        cb(null, `${Date.now()}_${safeName}`)
    }
})

const fileFilter = (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
        cb(null, true)
    } else {
        cb(new Error('Only image files are allowed'))
    }
}

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }
})

route.post('/candidateInfo', upload.single('CandidateImage'), Candidatecreate)
route.put('/candidate/:id', upload.single('CandidateImage'), updateCandidate)
route.delete('/candidate/:id', deleteCandidate)
route.get('/candidateList', getCandidates)

export default route
