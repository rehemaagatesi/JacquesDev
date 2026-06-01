import Admin from '../models/admin.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export const registerAdmin = async (req, res) => {
  try {
    const { AdminId, AdminName, Password } = req.body;

    if (!AdminName || !Password) {
      return res.status(400).json({ message: 'AdminName and Password are required' });
    }

    const existingAdmin = await Admin.findOne({ AdminName });
    if (existingAdmin) {
      return res.status(409).json({ message: 'Admin already exists' });
    }

    const hashedPassword = await bcrypt.hash(Password, 10);

    const newAdmin = new Admin({
      AdminId: AdminId || new Date().getTime().toString(),
      AdminName,
      Password: hashedPassword,
    });

    await newAdmin.save();

    res.status(201).json({ message: 'Admin registered successfully' });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Registration failed', error: error.message });
  }
};

export const loginAdmin = async (req, res) => {
  try {
    const { AdminName, Password } = req.body;

    if (!AdminName || !Password) {
      return res.status(400).json({ message: 'AdminName and Password are required' });
    }

    const admin = await Admin.findOne({ AdminName });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isPasswordValid = await bcrypt.compare(Password, admin.Password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { adminId: admin._id, adminName: admin.AdminName },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, admin: { AdminId: admin.AdminId, AdminName: admin.AdminName } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

export const verifyAdminToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      return res.status(401).json({ message: 'No token provided' });
    }

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
      if (err) {
        return res.status(401).json({ message: 'Invalid token' });
      }
      req.admin = decoded;
      next();
    });
  } catch (error) {
    res.status(500).json({ message: 'Token verification failed' });
  }
};

export const getAdminMe = async (req, res) => {
  try {
    const admin = await Admin.findById(req.admin.adminId).select('-Password');
    res.json({ loggedIn: true, admin });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get admin info' });
  }
};
