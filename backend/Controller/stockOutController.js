import StockOut from '../Models/StockOut.js';
import StockIn from '../Models/StockIn.js';

const requiredFields = [ 'stockInId', 'Quantityout', 'stockoudate' ];

const pickUpdatableFields = (body) => {
  const fields = ['Quantityout', 'stockoudate'];

  return fields.reduce((acc, key) => {
    if (Object.prototype.hasOwnProperty.call(body, key)) acc[key] = body[key];
    return acc;
  }, {});
};

export const createStockOut = async (req, res) => {
  try {
    const payload = req.body || {};

    for (const f of requiredFields) {
      if (payload[f] === undefined || payload[f] === null || payload[f] === '') {
        return res.status(400).json({ message: `Missing required field: ${f}` });
      }
    }

    // Quantity validation
    if (Number(payload.Quantityout) <= 0) {
      return res.status(400).json({ message: 'Quantityout must be greater than 0' });
    }

    const qtyOut = Number(payload.Quantityout);

    // Find referenced StockIn by stockInId (StockIn.stockInId is a String, not Mongo _id)
    const stockIn = await StockIn.findOne({ stockInId: payload.stockInId });
    if (!stockIn) {
      return res.status(400).json({ message: 'Invalid stockInId: referenced StockIn not found' });
    }

    // Insufficient stock check
    if (qtyOut > Number(stockIn.Quantityin)) {
      return res.status(400).json({ message: 'Insufficient stock quantity' });
    }

    // Deduct stock from inventory
    stockIn.Quantityin = Number(stockIn.Quantityin) - qtyOut;
    await stockIn.save();

    // Create ledger record
    const created = await StockOut.create(payload);
    return res.status(201).json({ status: true, data: created, updatedQuantityin: stockIn.Quantityin });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAllStockOuts = async (req, res) => {
  try {
    const { userId, stockInId } = req.query;

    const query = {};
    if (userId) query.userId = userId;
    if (stockInId) query.stockInId = stockInId;

    const items = await StockOut.find(query)
      .populate({
        path: 'stockInId',
        select: 'itemname supliername',
      })
      .sort({ stockoudate: -1 });


    return res.status(200).json({ status: true, data: items });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getStockOutById = async (req, res) => {
  try {
    const { id } = req.params;

    const item = await StockOut.findById(id).populate('stockInId', 'itemname supliername');
    if (!item) return res.status(404).json({ message: 'StockOut not found' });

    return res.status(200).json({ status: true, data: item });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateStockOut = async (req, res) => {
  try {
    const { id } = req.params;

    const update = pickUpdatableFields(req.body || {});
    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: 'No valid fields to update' });
    }

    const updated = await StockOut.findByIdAndUpdate(id, { $set: update }, { new: true });
    if (!updated) return res.status(404).json({ message: 'StockOut not found' });

    return res.status(200).json({ status: true, data: updated });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteStockOut = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await StockOut.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'StockOut not found' });

    return res.status(200).json({ status: true, message: 'StockOut deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

