const Shopkeeper = require('../models/Shopkeeper');
const jwt = require('jsonwebtoken');

const generateToken = (shopkeeperId) => {
  return jwt.sign({ shopkeeperId: shopkeeperId.toString() }, process.env.JWT_SECRET || 'your_jwt_secret_key', {
    expiresIn: '7d'
  });
};

exports.register = async (req, res) => {
  try {
    const { userName, password, confirmPassword } = req.body;

    // Validation
    if (!userName || !password || !confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Username, password, and confirmation are required'
      });
    }

    if (password !== confirmPassword) {
      return res.status(400).json({
        success: false,
        message: 'Passwords do not match'
      });
    }

    // Check if username already exists
    const existingShopkeeper = await Shopkeeper.findOne({ userName });

    if (existingShopkeeper) {
      return res.status(409).json({
        success: false,
        message: 'Username already exists'
      });
    }

    // Create new shopkeeper
    const shopkeeper = await Shopkeeper.create({
      userName,
      password
    });

    const token = generateToken(shopkeeper._id);

    res.status(201).json({
      success: true,
      message: 'Shopkeeper registered successfully',
      token,
      shopkeeper: {
        _id: shopkeeper._id,
        userName: shopkeeper.userName
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { userName, password } = req.body;

    // Validation
    if (!userName || !password) {
      return res.status(400).json({
        success: false,
        message: 'Username and password are required'
      });
    }

    // Find shopkeeper and include password
    const shopkeeper = await Shopkeeper.findOne({ userName }).select('+password');

    if (!shopkeeper) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // Check password
    const isPasswordValid = await shopkeeper.matchPassword(password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    const token = generateToken(shopkeeper._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      shopkeeper: {
        shopkeeperId: shopkeeper.shopkeeperId,
        userName: shopkeeper.userName
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const shopkeeper = await Shopkeeper.findById(req.shopkeeperId);

    if (!shopkeeper) {
      return res.status(404).json({
        success: false,
        message: 'Shopkeeper not found'
      });
    }

    res.status(200).json({
      success: true,
      shopkeeper: {
        shopkeeperId: shopkeeper.shopkeeperId,
        userName: shopkeeper.userName
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
