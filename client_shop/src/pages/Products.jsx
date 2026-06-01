import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiPlus, FiArrowLeft, FiEdit2, FiTrash2, FiPrinter } from 'react-icons/fi';
import { productAPI } from '../api/endpoints';

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    productName: '',
    category: 'Shoes'
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll();
      setProducts(response.data.products);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch products');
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
    
    if (!formData.productName) {
      toast.error('Product name is required');
      return;
    }

    try {
      if (editingId) {
        await productAPI.update(editingId, formData);
        toast.success('Product updated successfully!');
      } else {
        await productAPI.create(formData);
        toast.success('Product created successfully!');
      }
      
      await fetchProducts();
      setFormData({ productName: '', category: 'Shoes' });
      setEditingId(null);
      setShowForm(false);
      setError('');
    } catch (err) {
      const message = err.response?.data?.message || 'Operation failed';
      toast.error(message);
      setError(message);
    }
  };

  const handleEdit = (product) => {
    setFormData({productName: product.productName,category: product.category});
    setEditingId(product._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(id);
        await fetchProducts();
        toast.success('Product deleted successfully!');
      } catch (err) {
        const message = err.response?.data?.message || 'Failed to delete product';
        toast.error(message);
        setError(message);
      }
    }
  };

  const handleCancel = () => {
    setFormData({ productName: '', category: 'Shoes' });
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
            <h1 className="text-3xl font-bold text-white">Products Management</h1>
          </div>
          <button onClick={() => setShowForm(true)} className="bg-white text-indigo-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-100 transition flex items-center gap-2">
            <FiPlus size={20} /> Add Product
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
            <h2 className="text-2xl font-bold text-gray-800 mb-6">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-6">
                <label htmlFor="productName" className="block text-gray-700 font-semibold mb-2">Product Name *</label>
                <input
                  type="text"
                  id="productName"
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  placeholder="e.g., Nike Air Max"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="mb-6">
                <label htmlFor="category" className="block text-gray-700 font-semibold mb-2">Category *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="Shoes">Shoes</option>
                  <option value="Clothes">Clothes</option>
                </select>
              </div>

              <div className="flex gap-4">
                <button type="submit" className="flex-1 bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition">
                  {editingId ? 'Update Product' : 'Add Product'}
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
            <p className="text-gray-600 text-lg">Loading products...</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            {products.length === 0 ? (
              <p className="p-8 text-center text-gray-600">No products found. Add one to get started!</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-gray-800 font-semibold">Product ID</th>
                      <th className="px-6 py-4 text-left text-gray-800 font-semibold">Product Name</th>
                      <th className="px-6 py-4 text-left text-gray-800 font-semibold">Category</th>
                      <th className="px-6 py-4 text-left text-gray-800 font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product, index) => (
                      <tr key={product._id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                        <td className="px-6 py-4 text-gray-700">{product._id.substring(0, 8)}...</td>
                        <td className="px-6 py-4 text-gray-700 font-medium">{product.productName}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-white font-semibold text-sm ${product.category === 'Shoes' ? 'bg-blue-500' : 'bg-purple-500'}`}>
                            {product.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 flex gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition font-semibold flex items-center gap-2"
                          >
                            <FiEdit2 size={18} /> Edit
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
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

export default Products;
