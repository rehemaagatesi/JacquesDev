import StockIn from '../Models/StockIn.js';

const requiredFields = ['userId', 'stockInId', 'itemname', 'Quantityin', 'supliername'];

const pickUpdatableFields = (body) => {
  const fields = [
    'itemname',
    'description',
    'Quantityin',
    'supliername',
    'stockinDate',
  ];

  return fields.reduce((acc, key) => {
    if (Object.prototype.hasOwnProperty.call(body, key)) acc[key] = body[key];
    return acc;
  }, {});
};

export const createStockIn = async (req, res) => {
  try {
    const payload = req.body || {};

    for (const f of requiredFields) {
      if (payload[f] === undefined || payload[f] === null || payload[f] === '') {
        return res.status(400).json({ message: `Missing required field: ${f}` });
      }
    }

    const created = await StockIn.create(payload);
    return res.status(201).json({ status: true, data: created });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getAllStockIns = async (req, res) => {
  try {
    const { userId } = req.query;

    const query = {};
    if (userId) query.userId = userId;

    const items = await StockIn.find(query).sort({ stockinDate: -1 });
    return res.status(200).json({ status: true, data: items });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const getStockInById = async (req, res) => {
  try {
    const { id } = req.params;
    const item = await StockIn.findById(id);

    if (!item) return res.status(404).json({ message: 'StockIn not found' });

    return res.status(200).json({ status: true, data: item });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const updateStockIn = async (req, res) => {
  try {
    const { id } = req.params;

    const update = pickUpdatableFields(req.body || {});
    if (Object.keys(update).length === 0) {
      return res.status(400).json({ message: 'No valid fields to update' });
    }

    const updated = await StockIn.findByIdAndUpdate(id, { $set: update }, { new: true });

    if (!updated) return res.status(404).json({ message: 'StockIn not found' });

    return res.status(200).json({ status: true, data: updated });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export const deleteStockIn = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await StockIn.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'StockIn not found' });

    return res.status(200).json({ status: true, message: 'StockIn deleted successfully' });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

