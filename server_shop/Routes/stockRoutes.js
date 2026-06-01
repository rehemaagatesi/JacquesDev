const express = require('express');
const router = express.Router();
const {
  getAllProductIn,
  createProductIn,
  getProductIn,
  updateProductIn,
  deleteProductIn,
  getAllProductOut,
  createProductOut,
  getProductOut,
  updateProductOut,
  deleteProductOut,
  getStockReport,
  getDailyWeeklyReport
} = require('../controller/stockController');
const authMiddleware = require('../middleware/auth');

// All stock routes require authentication
router.use(authMiddleware);

// Stock In Routes
router.get('/in', getAllProductIn);
router.post('/in', createProductIn);
router.get('/in/:id', getProductIn);
router.put('/in/:id', updateProductIn);
router.delete('/in/:id', deleteProductIn);

// Stock Out Routes
router.get('/out', getAllProductOut);
router.post('/out', createProductOut);
router.get('/out/:id', getProductOut);
router.put('/out/:id', updateProductOut);
router.delete('/out/:id', deleteProductOut);

// Report Routes
router.get('/report/stock', getStockReport);
router.get('/report/daily-weekly', getDailyWeeklyReport);

module.exports = router;
