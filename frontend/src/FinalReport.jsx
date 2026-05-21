import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  FiDollarSign, 
  FiPieChart, 
  FiCalendar, 
  FiShoppingCart, 
  FiTrendingUp,
  FiTrendingDown,
  FiPackage,
  FiDownload,
  FiPrinter
} from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const FinalReport = () => {
  const [reportType, setReportType] = useState('monthly');
  const [startDate, setStartDate] = useState(new Date());
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [showDeveloper, setShowDeveloper] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:8071/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();

    // Animation timer for developer credit
    const timer = setTimeout(() => {
      setShowDeveloper(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const generateReport = async () => {
    if (!startDate) {
      alert('Please select a date');
      return;
    }

    setLoading(true);
    try {
      const params = {
        type: reportType,
        date: reportType === 'daily' ? startDate.toISOString().split('T')[0] : null,
        month: reportType === 'monthly' ? startDate.getMonth() + 1 : null,
        year: startDate.getFullYear()
      };

      const res = await axios.get("http://localhost:8071/report", { params });
      setReportData(res.data);
    } catch (err) {
      console.error("Error generating report:", err);
      alert('Failed to generate report. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount || 0);
  };

  const getProductName = (productId) => {
    const product = products.find(p => p.product_id === productId);
    return product ? product.name : `Product ID: ${productId}`;
  };

  const getProductPrice = (productId) => {
    const product = products.find(p => p.product_id === productId);
    return product ? product.selling_price : 0;
  };

  const exportToPDF = () => {
    alert('PDF export functionality would be implemented here');
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div className="min-vh-100" style={{
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '2rem'
    }}>
      <div className="container py-4">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="card shadow-lg border-0"
          style={{
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            border: 'none',
            borderRadius: '15px',
            overflow: 'hidden'
          }}
        >
          <div className="card-header" style={{
            background: 'linear-gradient(90deg, #4b6cb7 0%, #182848 100%)',
            color: 'white',
            borderBottom: 'none',
            padding: '1.5rem'
          }}>
            <h2 className="mb-0 d-flex align-items-center">
              <FiPieChart className="me-2" />
              Financial Report Generator
            </h2>
          </div>
          
          <div className="card-body" style={{ padding: '2rem' }}>
            <div className="row mb-4">
              <div className="col-md-6 mb-3 mb-md-0">
                <div className="btn-group w-100" role="group">
                  <button
                    type="button"
                    className={`btn ${reportType === 'monthly' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setReportType('monthly')}
                    style={{
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.75rem'
                    }}
                  >
                    <FiCalendar className="me-2" />
                    Monthly Report
                  </button>
                  <button
                    type="button"
                    className={`btn ${reportType === 'daily' ? 'btn-primary' : 'btn-outline-primary'}`}
                    onClick={() => setReportType('daily')}
                    style={{
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.75rem'
                    }}
                  >
                    <FiCalendar className="me-2" />
                    Daily Report
                  </button>
                </div>
              </div>
              
              <div className="col-md-4 mb-3 mb-md-0">
                <DatePicker
                  selected={startDate}
                  onChange={(date) => setStartDate(date)}
                  className="form-control"
                  dateFormat={reportType === 'monthly' ? "MM/yyyy" : "MM/dd/yyyy"}
                  showMonthYearPicker={reportType === 'monthly'}
                  placeholderText={reportType === 'monthly' ? "Select month" : "Select date"}
                  style={{
                    borderRadius: '8px',
                    padding: '0.75rem',
                    border: '1px solid #ced4da'
                  }}
                />
              </div>
              
              <div className="col-md-2">
                <button 
                  className="btn btn-success w-100"
                  onClick={generateReport}
                  disabled={loading}
                  style={{
                    borderRadius: '8px',
                    padding: '0.75rem',
                    background: 'linear-gradient(90deg, #11998e 0%, #38ef7d 100%)',
                    border: 'none'
                  }}
                >
                  {loading ? 'Generating...' : 'Generate Report'}
                </button>
              </div>
            </div>

            {reportData && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="mt-4"
              >
                <div className="d-flex justify-content-end mb-3 gap-2">
                  <button 
                    className="btn btn-outline-secondary" 
                    onClick={printReport}
                    style={{
                      borderRadius: '8px',
                      padding: '0.5rem 1rem',
                      border: '1px solid #6c757d'
                    }}
                  >
                    <FiPrinter className="me-2" />
                    Print
                  </button>
                  <button 
                    className="btn btn-outline-primary" 
                    onClick={exportToPDF}
                    style={{
                      borderRadius: '8px',
                      padding: '0.5rem 1rem',
                      border: '1px solid #0d6efd'
                    }}
                  >
                    <FiDownload className="me-2" />
                    Export PDF
                  </button>
                </div>

                <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                  <div className="card-header bg-light" style={{
                    background: 'linear-gradient(90deg, #f5f7fa 0%, #e4e8ed 100%)',
                    borderBottom: 'none',
                    padding: '1.25rem'
                  }}>
                    <h3 className="mb-0 d-flex align-items-center">
                      <FiDollarSign className="me-2 text-primary" />
                      {reportType === 'monthly' 
                        ? `Monthly Financial Report - ${startDate.toLocaleString('default', { month: 'long' })} ${startDate.getFullYear()}`
                        : `Daily Financial Report - ${startDate.toLocaleDateString()}`}
                    </h3>
                  </div>
                  <div className="card-body" style={{ padding: '1.5rem' }}>
                    <div className="row">
                      <div className="col-md-6 mb-4">
                        <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '10px' }}>
                          <div className="card-body">
                            <h4 className="card-title d-flex align-items-center">
                              <FiTrendingUp className="me-2 text-success" />
                              Revenue Summary
                            </h4>
                            <ul className="list-group list-group-flush">
                              {[
                                { label: 'Total Sales', value: reportData.total_sales, color: 'primary' },
                                { label: 'Total COGS', value: reportData.total_cogs, color: 'danger' },
                                { label: 'Gross Profit', value: reportData.total_sales - reportData.total_cogs, color: 'success' }
                              ].map((item, index) => (
                                <li key={index} className="list-group-item d-flex justify-content-between align-items-center" style={{
                                  borderLeft: 'none',
                                  borderRight: 'none',
                                  padding: '1rem'
                                }}>
                                  {item.label}
                                  <span className={`badge bg-${item.color} rounded-pill`} style={{
                                    padding: '0.5rem 0.75rem',
                                    fontSize: '0.9rem'
                                  }}>
                                    {formatCurrency(item.value)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                      
                      <div className="col-md-6 mb-4">
                        <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '10px' }}>
                          <div className="card-body">
                            <h4 className="card-title d-flex align-items-center">
                              <FiTrendingDown className="me-2 text-danger" />
                              Expense Summary
                            </h4>
                            <ul className="list-group list-group-flush">
                              {[
                                { label: 'Total Expenses', value: reportData.total_expenses, color: 'warning' },
                                { 
                                  label: 'Net Profit', 
                                  value: reportData.total_sales - reportData.total_cogs - reportData.total_expenses,
                                  color: (reportData.total_sales - reportData.total_cogs - reportData.total_expenses) >= 0 ? 'success' : 'danger'
                                },
                                { 
                                  label: 'Profit Margin', 
                                  value: reportData.total_sales > 0 
                                    ? ((reportData.total_sales - reportData.total_cogs - reportData.total_expenses) / reportData.total_sales * 100).toFixed(2)
                                    : 0,
                                  isPercent: true
                                }
                              ].map((item, index) => (
                                <li key={index} className="list-group-item d-flex justify-content-between align-items-center" style={{
                                  borderLeft: 'none',
                                  borderRight: 'none',
                                  padding: '1rem'
                                }}>
                                  {item.label}
                                  <span className={`badge ${item.isPercent ? 'bg-info' : `bg-${item.color}`} rounded-pill`} style={{
                                    padding: '0.5rem 0.75rem',
                                    fontSize: '0.9rem'
                                  }}>
                                    {item.isPercent ? `${item.value}%` : formatCurrency(item.value)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="card mb-4 border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                      <div className="card-header bg-light" style={{
                        background: 'linear-gradient(90deg, #f5f7fa 0%, #e4e8ed 100%)',
                        borderBottom: 'none',
                        padding: '1.25rem'
                      }}>
                        <h4 className="mb-0 d-flex align-items-center">
                          <FiShoppingCart className="me-2 text-primary" />
                          Products Sold
                        </h4>
                      </div>
                      <div className="card-body" style={{ padding: '1.5rem' }}>
                        <div className="table-responsive">
                          <table className="table table-hover" style={{ marginBottom: '0' }}>
                            <thead>
                              <tr>
                                <th style={{ borderTop: 'none' }}>Product</th>
                                <th className="text-end" style={{ borderTop: 'none' }}>Quantity</th>
                                <th className="text-end" style={{ borderTop: 'none' }}>Unit Price</th>
                                <th className="text-end" style={{ borderTop: 'none' }}>Total</th>
                              </tr>
                            </thead>
                            <tbody>
                              {reportData.products_sold.map((product) => (
                                <tr key={product.product_id}>
                                  <td>{getProductName(product.product_id)}</td>
                                  <td className="text-end">{product.quantity_sold}</td>
                                  <td className="text-end">
                                    {formatCurrency(getProductPrice(product.product_id))}
                                  </td>
                                  <td className="text-end">
                                    {formatCurrency(product.quantity_sold * getProductPrice(product.product_id))}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    {reportType === 'monthly' && reportData.inventory_summary && (
                      <div className="card border-0 shadow-sm" style={{ borderRadius: '12px' }}>
                        <div className="card-header bg-light" style={{
                          background: 'linear-gradient(90deg, #f5f7fa 0%, #e4e8ed 100%)',
                          borderBottom: 'none',
                          padding: '1.25rem'
                        }}>
                          <h4 className="mb-0 d-flex align-items-center">
                            <FiPackage className="me-2 text-primary" />
                            Monthly Inventory Summary
                          </h4>
                        </div>
                        <div className="card-body" style={{ padding: '1.5rem' }}>
                          <div className="table-responsive">
                            <table className="table table-hover" style={{ marginBottom: '0' }}>
                              <thead>
                                <tr>
                                  <th style={{ borderTop: 'none' }}>Product</th>
                                  <th className="text-end" style={{ borderTop: 'none' }}>Starting Stock</th>
                                  <th className="text-end" style={{ borderTop: 'none' }}>Sold</th>
                                  <th className="text-end" style={{ borderTop: 'none' }}>Ending Stock</th>
                                </tr>
                              </thead>
                              <tbody>
                                {reportData.inventory_summary.map((item) => (
                                  <tr key={item.product_id}>
                                    <td>{getProductName(item.product_id)}</td>
                                    <td className="text-end">{item.starting_stock}</td>
                                    <td className="text-end">{item.quantity_sold}</td>
                                    <td className="text-end">{item.ending_stock}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Animated Footer */}
        <div className="mt-4 text-center position-relative" style={{ height: '30px' }}>
          <AnimatePresence>
            {showDeveloper && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="position-absolute w-100"
              >
                <p className="text-muted" style={{ fontSize: '0.9rem' }}>
                  Developed by <span style={{ fontWeight: '600', color: '#4b6cb7' }}>Jacques NKINZINGABO</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default FinalReport;