const ProductIn = require('../models/ProductIn');
const ProductOut = require('../models/ProductOut');
const Product = require('../models/Product');

// ===== PRODUCT IN OPERATIONS =====

// Get all stock in records
exports.getAllProductIn = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let query = {};

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const productsIn = await ProductIn.find(query).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: productsIn.length,
      productsIn
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create stock in record
exports.createProductIn = async (req, res) => {
  try {
    const { productId, date, quantity, uniquePrice, notes } = req.body;

    // Validation
    if (!productId || !quantity || !uniquePrice) {
      return res.status(400).json({
        success: false,
        message: 'Product ID, quantity, and unit price are required'
      });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const productIn = await ProductIn.create({
      productId,
      date: date || new Date(),
      quantity,
      uniquePrice,
      notes
    });

    res.status(201).json({
      success: true,
      message: 'Stock in recorded successfully',
      productIn
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get product in by ID
exports.getProductIn = async (req, res) => {
  try {
    const { id } = req.params;

    const productIn = await ProductIn.findById(id);

    if (!productIn) {
      return res.status(404).json({
        success: false,
        message: 'Stock in record not found'
      });
    }

    res.status(200).json({
      success: true,
      productIn
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update product in
exports.updateProductIn = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, uniquePrice, date, notes } = req.body;

    let productIn = await ProductIn.findById(id);

    if (!productIn) {
      return res.status(404).json({
        success: false,
        message: 'Stock in record not found'
      });
    }

    if (quantity) productIn.quantity = quantity;
    if (uniquePrice) productIn.uniquePrice = uniquePrice;
    if (date) productIn.date = date;
    if (notes !== undefined) productIn.notes = notes;

    await productIn.save();

    res.status(200).json({
      success: true,
      message: 'Stock in record updated successfully',
      productIn
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete product in
exports.deleteProductIn = async (req, res) => {
  try {
    const { id } = req.params;

    const productIn = await ProductIn.findByIdAndDelete(id);

    if (!productIn) {
      return res.status(404).json({
        success: false,
        message: 'Stock in record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Stock in record deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ===== PRODUCT OUT OPERATIONS =====

// Get all stock out records
exports.getAllProductOut = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    let query = {};

    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const productsOut = await ProductOut.find(query).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: productsOut.length,
      productsOut
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Create stock out record
exports.createProductOut = async (req, res) => {
  try {
    const { productId, date, quantity, uniquePrice, notes } = req.body;

    // Validation
    if (!productId || !quantity || !uniquePrice) {
      return res.status(400).json({
        success: false,
        message: 'Product ID, quantity, and unit price are required'
      });
    }

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }

    const productOut = await ProductOut.create({
      productId,
      date: date || new Date(),
      quantity,
      uniquePrice,
      notes
    });

    res.status(201).json({
      success: true,
      message: 'Stock out recorded successfully',
      productOut
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get product out by ID
exports.getProductOut = async (req, res) => {
  try {
    const { id } = req.params;

    const productOut = await ProductOut.findById(id);

    if (!productOut) {
      return res.status(404).json({
        success: false,
        message: 'Stock out record not found'
      });
    }

    res.status(200).json({
      success: true,
      productOut
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Update product out
exports.updateProductOut = async (req, res) => {
  try {
    const { id } = req.params;
    const { quantity, uniquePrice, date, notes } = req.body;

    let productOut = await ProductOut.findById(id);

    if (!productOut) {
      return res.status(404).json({
        success: false,
        message: 'Stock out record not found'
      });
    }

    if (quantity) productOut.quantity = quantity;
    if (uniquePrice) productOut.uniquePrice = uniquePrice;
    if (date) productOut.date = date;
    if (notes !== undefined) productOut.notes = notes;

    await productOut.save();

    res.status(200).json({
      success: true,
      message: 'Stock out record updated successfully',
      productOut
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Delete product out
exports.deleteProductOut = async (req, res) => {
  try {
    const { id } = req.params;

    const productOut = await ProductOut.findByIdAndDelete(id);

    if (!productOut) {
      return res.status(404).json({
        success: false,
        message: 'Stock out record not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Stock out record deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// ===== REPORTING =====

// Get stock report for a product
exports.getStockReport = async (req, res) => {
  try {
    const { productCode, startDate, endDate } = req.query;

    let matchStage = {};
    if (productCode) matchStage.productCode = productCode;

    let dateMatch = {};
    if (startDate && endDate) {
      dateMatch = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    // Get stock in
    let inQuery = ProductIn.find();
    if (productCode) inQuery = inQuery.where('productCode').equals(productCode);
    if (startDate && endDate) {
      inQuery = inQuery.where('date').gte(new Date(startDate)).lte(new Date(endDate));
    }
    const stockIn = await inQuery.exec();

    // Get stock out
    let outQuery = ProductOut.find();
    if (productCode) outQuery = outQuery.where('productCode').equals(productCode);
    if (startDate && endDate) {
      outQuery = outQuery.where('date').gte(new Date(startDate)).lte(new Date(endDate));
    }
    const stockOut = await outQuery.exec();

    // Calculate totals
    const totalIn = stockIn.reduce((sum, item) => sum + item.quantity, 0);
    const totalOut = stockOut.reduce((sum, item) => sum + item.quantity, 0);
    const totalInValue = stockIn.reduce((sum, item) => sum + item.totalPrice, 0);
    const totalOutValue = stockOut.reduce((sum, item) => sum + item.totalPrice, 0);

    res.status(200).json({
      success: true,
      report: {
        productCode,
        period: { startDate, endDate },
        stockIn: {
          records: stockIn.length,
          totalQuantity: totalIn,
          totalValue: totalInValue
        },
        stockOut: {
          records: stockOut.length,
          totalQuantity: totalOut,
          totalValue: totalOutValue
        },
        currentBalance: {
          quantity: totalIn - totalOut,
          value: totalInValue - totalOutValue
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get daily/weekly report
exports.getDailyWeeklyReport = async (req, res) => {
  try {
    const { type, startDate, endDate } = req.query;

    let dateMatch = {};
    if (startDate && endDate) {
      dateMatch = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    const stockIn = await ProductIn.find(
      dateMatch ? { date: dateMatch } : {}
    ).sort({ date: -1 });

    const stockOut = await ProductOut.find(
      dateMatch ? { date: dateMatch } : {}
    ).sort({ date: -1 });

    res.status(200).json({
      success: true,
      report: {
        type: type || 'custom',
        period: { startDate, endDate },
        stockIn: {
          records: stockIn.length,
          data: stockIn
        },
        stockOut: {
          records: stockOut.length,
          data: stockOut
        }
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
