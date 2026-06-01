import express from 'express';
import mysql from 'mysql';
import cors from 'cors';
import bcrypt from 'bcrypt';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import nodemailer from 'nodemailer';
import crypto from 'crypto';

const app = express();

// Database connection (add this if missing)
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // change if needed
    password: '', // change if needed
    database: 'exam2025' // change to your DB name
});

db.connect((err) => {
    if (err) {
        console.error('Database connection error:', err);
        process.exit(1);
    }
    console.log('Connected to MySQL database');
});

// CORS: allow frontend port 5174 (Vite)
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
    credentials: true
}));

app.use(express.json());
app.use('/uploads', express.static(path.join(process.cwd(), 'public/uploads')));

// Configure Multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'public/uploads/';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const filetypes = /jpeg|jpg|png|gif/;
        const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
        const mimetype = filetypes.test(file.mimetype);
        
        if (extname && mimetype) {
            return cb(null, true);
        } else {
            cb(new Error('Error: Images only!'));
        }
    }
});

const validateImage = (req, res, next) => {
    if (!req.file) {
        return res.status(400).json({ error: 'No image uploaded' });
    }
    
    // Check file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(req.file.mimetype)) {
        try {
            fs.unlinkSync(req.file.path);
        } catch (e) {
            console.error('Error deleting file:', e);
        }
        return res.status(400).json({ error: 'Only JPEG, PNG, and GIF images are allowed' });
    }
    
    // Check file size (e.g., 2MB max)
    if (req.file.size > 2 * 1024 * 1024) {
        try {
            fs.unlinkSync(req.file.path);
        } catch (e) {
            console.error('Error deleting file:', e);
        }
        return res.status(400).json({ error: 'Image size must be less than 2MB' });
    }
    
    next();
};

// Helper function to safely delete files
const deleteFile = (filePath) => {
    try {
        if (filePath && fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    } catch (e) {
        console.error('Error deleting file:', e);
    }
};

// Updated Signup Endpoint
app.post("/signup", upload.single('profileImage'), validateImage, async (req, res) => {
    try {
        const { UserName, Email, Password } = req.body;
        
        // Validate input
        if (!UserName || !Email || !Password) {
            deleteFile(req.file?.path);
            return res.status(400).json({ error: 'Username, email, and password are required' });
        }

        if (!req.file) {
            return res.status(400).json({ error: 'Profile image is required' });
        }

        // Validate password strength
        if (Password.length < 6) {
            deleteFile(req.file.path);
            return res.status(400).json({ error: 'Password must be at least 6 characters' });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(Email)) {
            deleteFile(req.file.path);
            return res.status(400).json({ error: 'Invalid email format' });
        }

        const hashedPassword = await bcrypt.hash(Password, 10);
        const profileImage = req.file.filename;

        const checkUserSql = "SELECT * FROM login WHERE Email = ? OR UserName = ?";
        db.query(checkUserSql, [Email, UserName], (err, result) => {
            if (err) {
                deleteFile(req.file.path);
                console.error('Database error:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            
            if (result.length > 0) {
                deleteFile(req.file.path);
                return res.status(409).json({ error: 'Email or username already exists' });
            }

            const insertSql = "INSERT INTO login (UserName, Email, Password, profile_image) VALUES (?, ?, ?, ?)";
            db.query(insertSql, [UserName, Email, hashedPassword, profileImage], (err) => {
                if (err) {
                    deleteFile(req.file.path);
                    console.error('Registration error:', err);
                    return res.status(500).json({ error: 'Registration failed' });
                }
                
                return res.status(201).json({ 
                    success: true, 
                    message: 'Registration successful',
                    user: {
                        UserName,
                        Email,
                        profile_image: profileImage
                    }
                });
            });
        });
    } catch (error) {
        console.error('Signup error:', error);
        deleteFile(req.file?.path);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// LOGIN ENDPOINT
app.post("/login", (req, res) => {
    const { UserName, Password } = req.body;
    if (!UserName || !Password) {
        return res.status(400).json({ error: 'Username and password are required' });
    }
    const sql = "SELECT * FROM login WHERE UserName = ?";
    db.query(sql, [UserName], async (err, result) => {
        if (err) return res.status(500).json({ error: 'Database error' });
        if (result.length === 0) return res.status(401).json({ error: 'Invalid credentials' });

        const user = result[0];
        const match = await bcrypt.compare(Password, user.Password);
        if (!match) return res.status(401).json({ error: 'Invalid credentials' });

        // You can generate a token here if needed
        res.json({
            Login: true,
            user: {
                UserName: user.UserName,
                Email: user.Email,
                profile_image: user.profile_image
            },
            token: "dummy-token" // Replace with JWT if needed
        });
    });
});

// Configure email transporter (add this after database connection)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'your-email@gmail.com', // <-- must be your real Gmail
        pass: 'your-app-password'     // <-- must be an app password if 2FA is on
    }
});

// Password Reset Request Endpoint
app.post("/forgot-password", (req, res) => {
    const { Email } = req.body;
    
    if (!Email) {
        return res.status(400).json({ error: 'Email is required' });
    }

    const checkUserSql = "SELECT * FROM login WHERE Email = ?";
    db.query(checkUserSql, [Email], (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        
        if (result.length === 0) {
            return res.status(404).json({ error: 'Email not found' });
        }

        // Generate reset token
        const token = crypto.randomBytes(20).toString('hex');
        const expires = Date.now() + 3600000; // 1 hour from now

        // Store token in database
        const updateSql = "UPDATE login SET reset_token = ?, reset_token_expires = ? WHERE Email = ?";
        db.query(updateSql, [token, expires, Email], (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to generate reset token' });
            }

            // Send email with reset link
            const resetLink = `http://localhost:3000/reset-password?token=${token}`;
            
            const mailOptions = {
                to: Email,
                subject: 'Password Reset Request',
                html: `
                    <p>You requested a password reset. Click the link below to reset your password:</p>
                    <a href="${resetLink}">${resetLink}</a>
                    <p>This link will expire in 1 hour.</p>
                `
            };

            transporter.sendMail(mailOptions, (error) => {
                if (error) {
                    console.error('Email send error:', error); // <--- add this line
                    return res.status(500).json({ error: 'Failed to send reset email' });
                }
                res.json({ success: true, message: 'Reset link sent to email' });
            });
        });
    });
});

// Password Reset Endpoint
app.post("/reset-password", (req, res) => {
    const { token, Password } = req.body;
    
    if (!token || !Password) {
        return res.status(400).json({ error: 'Token and new password are required' });
    }

    // Check if token is valid and not expired
    const checkTokenSql = "SELECT * FROM login WHERE reset_token = ? AND reset_token_expires > ?";
    db.query(checkTokenSql, [token, Date.now()], async (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Database error' });
        }
        
        if (result.length === 0) {
            return res.status(400).json({ error: 'Invalid or expired token' });
        }

        const hashedPassword = await bcrypt.hash(Password, 10);
        
        // Update password and clear reset token
        const updateSql = "UPDATE login SET Password = ?, reset_token = NULL, reset_token_expires = NULL WHERE reset_token = ?";
        db.query(updateSql, [hashedPassword, token], (err) => {
            if (err) {
                return res.status(500).json({ error: 'Failed to reset password' });
            }
            res.json({ success: true, message: 'Password reset successful' });
        });
    });
});

app.listen(8071, () => {
    console.log("Server is running on port 8071");
});