import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { stockOutAPI, productAPI } from '../api/endpoints';

const StockOut = () => {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    productId: '',
    quantity: '',
    uniquePrice: '',
    notes: ''
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [stockResponse, productResponse] = await Promise.all([
        stockOutAPI.getAll(),
        productAPI.getAll()
      ]);
      setRecords(stockResponse.data.productsOut);
      setProducts(productResponse.data.products);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.productId || !formData.quantity || !formData.uniquePrice) {
      toast.error('Product, quantity, and price are required');
      return;
    }

    try {
      if (editingId) {
        await stockOutAPI.update(editingId, {
          quantity: parseFloat(formData.quantity),
          uniquePrice: parseFloat(formData.uniquePrice),
          notes: formData.notes
        });
        toast.success('Stock out record updated successfully!');
      } else {
        await stockOutAPI.create({
          productId: formData.productId,
          quantity: parseFloat(formData.quantity),
          uniquePrice: parseFloat(formData.uniquePrice),
          notes: formData.notes
        });
        toast.success('Stock out record created successfully!');
      }
      
      await fetchData();
      setFormData({ productId: '', quantity: '', uniquePrice: '', notes: '' });
      setEditingId(null);
      setShowForm(false);
      setError('');
    } catch (err) {
      const message = err.response?.data?.message || 'Operation failed';
      toast.error(message);
      setError(message);
    }
  };

  const handleEdit = (record) => {
    setFormData({
      productId: record.productId,
      quantity: record.quantity,
      uniquePrice: record.uniquePrice,
      notes: record.notes
    });
    setEditingId(record._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await stockOutAPI.delete(id);
        await fetchData();
        toast.success('Stock out record deleted successfully!');
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to delete record';
        toast.error(message);
        setError(message);
      }
    }
  };

  const handleCancel = () => {
    setFormData({ productId: '', quantity: '', uniquePrice: '', notes: '' });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/dashboard')} className="bg-white text-indigo-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition flex items-center gap-2">
              <FiArrowLeft size={20} /> Dashboard
            </button>
            <h1 className="text-3xl font-bold text-white">Stock Out Management</h1>
          </div>
          <button onClick={() => setShowForm(true)} className="bg-white text-indigo-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-100 transition flex items-center gap-2">
            ➕ Add Record
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{editingId ? 'Edit Stock Out Record' : 'Add Stock Out Record'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="productId" className="block text-gray-700 font-semibold mb-2">Product *</label>
                  <select
                    id="productId"
                    name="productId"
                    value={formData.productId}
                    onChange={handleChange}
                    disabled={!!editingId}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-gray-100"
                  >
                    <option value="">Select a product</option>
                    {products.map((product) => (
                      <option key={product._id} value={product._id}>
                        {product.productName}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="quantity" className="block text-gray-700 font-semibold mb-2">Quantity *</label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="Enter quantity"
                    min="1"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label htmlFor="uniquePrice" className="block text-gray-700 font-semibold mb-2">Unit Price *</label>
                  <input
                    type="number"
                    id="uniquePrice"
                    name="uniquePrice"
                    value={formData.uniquePrice}
                    onChange={handleChange}
                    placeholder="Enter unit price"
                    step="0.01"
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="mb-6">
                <label htmlFor="notes" className="block text-gray-700 font-semibold mb-2">Notes</label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Enter notes (optional)"
                  rows="3"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                ></textarea>
              </div>

              <div className="flex gap-4">
                <button type="submit" className="flex-1 bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition">
                  {editingId ? 'Update Record' : 'Add Record'}
                </button>
                <button type="button" onClick={handleCancel} className="flex-1 bg-gray-400 text-white font-semibold py-3 rounded-lg hover:bg-gray-500 transition">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <p className="text-gray-600 text-lg">Loading records...</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {records.length === 0 ? (
              <p className="p-8 text-center text-gray-600">No stock out records found. Add one to get started!</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-gray-800 font-semibold">Product Name</th>
                      <th className="px-6 py-4 text-left text-gray-800 font-semibold">Quantity</th>
                      <th className="px-6 py-4 text-left text-gray-800 font-semibold">Unit Price</th>
                      <th className="px-6 py-4 text-left text-gray-800 font-semibold">Total Price</th>
                      <th className="px-6 py-4 text-left text-gray-800 font-semibold">Date</th>
                      <th className="px-6 py-4 text-left text-gray-800 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((record, index) => (
                      <tr key={record._id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-6 py-4 text-gray-700 font-medium">{products.find(p => p._id === record.productId)?.productName || 'N/A'}</td>
                        <td className="px-6 py-4 text-gray-700">{record.quantity}</td>
                        <td className="px-6 py-4 text-gray-700">Rs. {parseFloat(record.uniquePrice).toFixed(2)}</td>
                        <td className="px-6 py-4 text-gray-700 font-semibold">Rs. {parseFloat(record.totalPrice).toFixed(2)}</td>
                        <td className="px-6 py-4 text-gray-700">{new Date(record.date).toLocaleDateString()}</td>
                        <td className="px-6 py-4 flex gap-2">
                          <button
                            onClick={() => handleEdit(record)}
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition font-semibold flex items-center gap-2"
                          >
                            <FiEdit2 size={18} /> Edit
                          </button>
                          <button
                            onClick={() => handleDelete(record._id)}
                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition font-semibold flex items-center gap-2"
                          >
                            <FiTrash2 size={18} /> Delete
                          </button>
                        </td>
                          
                           </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default StockOut;
