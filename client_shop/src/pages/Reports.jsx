import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiPrinter } from 'react-icons/fi';
import { reportAPI, productAPI } from '../api/endpoints';

const Reports = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [reportData, setReportData] = useState(null);
  const [filterType, setFilterType] = useState('stock');
  const [filters, setFilters] = useState({
    productCode: '',
    startDate: '',
    endDate: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productAPI.getAll();
      setProducts(response.data.products);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch products');
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGenerateReport = async (e) => {
    e.preventDefault();

    if (!filters.startDate || !filters.endDate) {
      setError('Please select both start and end dates');
      return;
    }

    try {
      setLoading(true);
      setError('');
      let response;

      if (filterType === 'stock') {
        response = await reportAPI.getStockReport(
          filters.productCode,
          filters.startDate,
          filters.endDate
        );
      } else {
        response = await reportAPI.getDailyWeeklyReport(
          filterType,
          filters.startDate,
          filters.endDate
        );
      }

      setReportData(response.data.report);
      toast.success('Report generated successfully!');
    } catch (err) {
      const message = err.response?.data?.message || 'Failed to generate report';
      toast.error(message);
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gradient-to-r from-indigo-600 to-purple-600 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate('/dashboard')} className="bg-white text-indigo-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition flex items-center gap-2">
              <FiArrowLeft size={20} /> Dashboard
            </button>
            <h1 className="text-3xl font-bold text-white">Reports & Analytics</h1>
          </div>
          <button onClick={handlePrint} disabled={!reportData} className="bg-white text-indigo-600 font-semibold px-6 py-2 rounded-lg hover:bg-gray-100 transition disabled:bg-gray-300 flex items-center gap-2">
            <FiPrinter size={20} /> Print
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Generate Report</h2>
          <form onSubmit={handleGenerateReport}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div>
                <label htmlFor="filterType" className="block text-gray-700 font-semibold mb-2">Report Type *</label>
                <select
                  id="filterType"
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="stock">Stock Report</option>
                  <option value="daily">Daily Report</option>
                  <option value="weekly">Weekly Report</option>
                </select>
              </div>

              {filterType === 'stock' && (
                <div>
                  <label htmlFor="productId" className="block text-gray-700 font-semibold mb-2">Product (Optional)</label>
                  <select
                    id="productId"
                    name="productCode"
                    value={filters.productCode}
                    onChange={handleFilterChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="">All Products</option>
                    {products.map((product) => (
                      <option key={product._id} value={product._id}>
                        {product.productName}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div>
                <label htmlFor="startDate" className="block text-gray-700 font-semibold mb-2">Start Date *</label>
                <input
                  type="date"
                  id="startDate"
                  name="startDate"
                  value={filters.startDate}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label htmlFor="endDate" className="block text-gray-700 font-semibold mb-2">End Date *</label>
                <input
                  type="date"
                  id="endDate"
                  name="endDate"
                  value={filters.endDate}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-lg hover:bg-indigo-700 transition disabled:bg-gray-400">
              {loading ? 'Generating...' : 'Generate Report'}
            </button>
          </form>
        </div>

        {reportData && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Report Generated</h2>
              <p className="text-gray-600">
                Period: {new Date(reportData.period.startDate).toLocaleDateString()} to{' '}
                {new Date(reportData.period.endDate).toLocaleDateString()}
              </p>
            </div>

            {filterType === 'stock' && (
              <div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded">
                    <h3 className="text-xl font-bold text-blue-600 mb-4">Stock In</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Records:</span>
                        <strong className="text-gray-900">{reportData.stockIn.records}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Total Quantity:</span>
                        <strong className="text-gray-900">{reportData.stockIn.totalQuantity}</strong>
                      </div>
                      <div className="flex justify-between border-t pt-2 mt-2">
                        <span className="text-gray-700">Total Value:</span>
                        <strong className="text-gray-900">Rs. {reportData.stockIn.totalValue.toFixed(2)}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded">
                    <h3 className="text-xl font-bold text-orange-600 mb-4">Stock Out</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Records:</span>
                        <strong className="text-gray-900">{reportData.stockOut.records}</strong>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-700">Total Quantity:</span>
                        <strong className="text-gray-900">{reportData.stockOut.totalQuantity}</strong>
                      </div>
                      <div className="flex justify-between border-t pt-2 mt-2">
                        <span className="text-gray-700">Total Value:</span>
                        <strong className="text-gray-900">Rs. {reportData.stockOut.totalValue.toFixed(2)}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded">
                    <h3 className="text-xl font-bold text-green-600 mb-4">Current Balance</h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-700">Quantity:</span>
                        <strong className="text-gray-900">{reportData.currentBalance.quantity}</strong>
                      </div>
                      <div className="flex justify-between border-t pt-2 mt-2">
                        <span className="text-gray-700">Value:</span>
                        <strong className="text-gray-900">Rs. {reportData.currentBalance.value.toFixed(2)}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {filterType !== 'stock' && (
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Stock In Details</h3>
                  {reportData.stockIn.data.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-200">
                          <tr>
                            <th className="px-6 py-4 text-left text-gray-800 font-semibold">Product Name</th>
                            <th className="px-6 py-4 text-left text-gray-800 font-semibold">Quantity</th>
                            <th className="px-6 py-4 text-left text-gray-800 font-semibold">Unit Price</th>
                            <th className="px-6 py-4 text-left text-gray-800 font-semibold">Total Price</th>
                            <th className="px-6 py-4 text-left text-gray-800 font-semibold">Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reportData.stockIn.data.map((item, index) => (
                            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                              <td className="px-6 py-4 text-gray-700">{item.productName || 'N/A'}</td>
                              <td className="px-6 py-4 text-gray-700">{item.quantity}</td>
                              <td className="px-6 py-4 text-gray-700">Rs. {parseFloat(item.uniquePrice).toFixed(2)}</td>
                              <td className="px-6 py-4 text-gray-700 font-semibold">Rs. {parseFloat(item.totalPrice).toFixed(2)}</td>
                              <td className="px-6 py-4 text-gray-700">{new Date(item.date).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-center text-gray-600 py-8">No stock in records for this period</p>
                  )}
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Stock Out Details</h3>
                  {reportData.stockOut.data.length > 0 ? (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-200">
                          <tr>
                            <th className="px-6 py-4 text-left text-gray-800 font-semibold">Product Name</th>
                            <th className="px-6 py-4 text-left text-gray-800 font-semibold">Quantity</th>
                            <th className="px-6 py-4 text-left text-gray-800 font-semibold">Unit Price</th>
                            <th className="px-6 py-4 text-left text-gray-800 font-semibold">Total Price</th>
                            <th className="px-6 py-4 text-left text-gray-800 font-semibold">Date</th>
                          </tr>
                        </thead>
                        <tbody>
                          {reportData.stockOut.data.map((item, index) => (
                            <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                              <td className="px-6 py-4 text-gray-700">{item.productName || 'N/A'}</td>
                              <td className="px-6 py-4 text-gray-700">{item.quantity}</td>
                              <td className="px-6 py-4 text-gray-700">Rs. {parseFloat(item.uniquePrice).toFixed(2)}</td>
                              <td className="px-6 py-4 text-gray-700 font-semibold">Rs. {parseFloat(item.totalPrice).toFixed(2)}</td>
                              <td className="px-6 py-4 text-gray-700">{new Date(item.date).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <p className="text-center text-gray-600 py-8">No stock out records for this period</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Reports;
