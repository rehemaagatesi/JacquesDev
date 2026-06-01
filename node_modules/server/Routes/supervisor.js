import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { registerSupervisor, getAllSupervisors, getSupervisorById, updateSupervisor, deleteSupervisor } from '../Controller/Supervisor.js';

const route = express.Router();

// Multer configuration for supervisor image uploads
const uploadDir = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-zA-Z0-9._-]/g, '_');
    cb(null, `${Date.now()}_${safeName}`);
  }
});

const fileFilter = (req, file, cb) => {
  if (file.mimetype && file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Only image files are allowed'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }
});

route.post('/supervisor', upload.single('SupervisorImage'), registerSupervisor);
route.get('/supervisor', getAllSupervisors);
route.get('/supervisor/:id', getSupervisorById);
route.put('/supervisor/:id', upload.single('SupervisorImage'), updateSupervisor);
route.delete('/supervisor/:id', deleteSupervisor);

export default route;