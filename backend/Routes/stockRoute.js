import express from 'express';

import {
  createStockIn,
  getAllStockIns,
  getStockInById,
  updateStockIn,
  deleteStockIn,
} from '../Controller/stockInController.js';

import {
  createStockOut,
  getAllStockOuts,
  getStockOutById,
  updateStockOut,
  deleteStockOut,
} from '../Controller/stockOutController.js';

const router = express.Router();

// STOCK IN
router.post('/stockin', createStockIn);
router.get('/stockins', getAllStockIns);
router.get('/stockin/:id', getStockInById);
router.put('/stockin/update/:id', updateStockIn);
router.delete('/stockin/:id', deleteStockIn);

// STOCK OUT
router.post('/stockout', createStockOut);
router.get('/stockouts', getAllStockOuts);
router.get('/stockout/:id', getStockOutById);
router.put('/stockout/update/:id', updateStockOut);
router.delete('/stockout/delete/:id', deleteStockOut);

export default router;

