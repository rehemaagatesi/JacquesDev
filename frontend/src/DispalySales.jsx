import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiEdit, FiDollarSign, FiPieChart, FiCalendar, FiShoppingCart } from 'react-icons/fi';
import { motion } from 'framer-motion';

function DisplaySales() {
    const [data, setData] = useState([]);
    const [sortConfig, setSortConfig] = useState({ key: 'sale_date', direction: 'desc' });

    useEffect(() => {
        axios.get("http://localhost:8071/DisplaySales")
            .then(res => setData(res.data))
            .catch(err => console.log(err))
    }, [])

    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this sales record?");
        if (confirmDelete) {
            axios.delete(`http://localhost:8071/sales/${id}`)
                .then(res => {
                    setData(data.filter(sales => sales.sale_id !== id));
                    console.log(res.data.Message);
                })
                .catch(err => console.log(err))
        }
    }

    const requestSort = (key) => {
        let direction = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    const sortedData = [...data].sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
            return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
            return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
    });

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <div className="min-vh-100" style={{ 
            background: 'linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%)',
            padding: '2rem'
        }}>
            <div className="container">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="d-flex justify-content-between align-items-center mb-4"
                >
                    <div>
                        <h2 className="text-dark mb-1">
                            <FiDollarSign className="me-2" style={{ color: '#28a745' }} />
                            Sales Transactions
                        </h2>
                        <p className="text-muted mb-0">View and manage all sales records</p>
                    </div>
                    <Link to="/Sales" className="btn btn-success">
                        <FiShoppingCart className="me-2" />
                        New Sale
                    </Link>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="card border-0 shadow"
                >
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-borderless mb-0">
                                <thead className="bg-light">
                                    <tr>
                                        <th 
                                            className="cursor-pointer"
                                            onClick={() => requestSort('sale_id')}
                                        >
                                            <div className="d-flex align-items-center">
                                                <FiShoppingCart className="me-2 text-primary" />
                                                <span>Transaction</span>
                                                {sortConfig.key === 'sale_id' && (
                                                    <span className="ms-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                                                )}
                                            </div>
                                        </th>
                                        <th 
                                            className="cursor-pointer"
                                            onClick={() => requestSort('product_id')}
                                        >
                                            <div className="d-flex align-items-center">
                                                <FiPieChart className="me-2 text-info" />
                                                <span>Product</span>
                                                {sortConfig.key === 'product_id' && (
                                                    <span className="ms-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                                                )}
                                            </div>
                                        </th>
                                        <th 
                                            className="cursor-pointer text-end"
                                            onClick={() => requestSort('quantity_sold')}
                                        >
                                            <div className="d-flex align-items-center justify-content-end">
                                                <span>Qty Sold</span>
                                                {sortConfig.key === 'quantity_sold' && (
                                                    <span className="ms-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                                                )}
                                            </div>
                                        </th>
                                        <th 
                                            className="cursor-pointer"
                                            onClick={() => requestSort('sale_date')}
                                        >
                                            <div className="d-flex align-items-center">
                                                <FiCalendar className="me-2 text-warning" />
                                                <span>Date</span>
                                                {sortConfig.key === 'sale_date' && (
                                                    <span className="ms-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                                                )}
                                            </div>
                                        </th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedData.map((sale) => (
                                        <motion.tr 
                                            key={sale.sale_id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                            className="border-bottom"
                                        >
                                            <td className="fw-bold">#{sale.sale_id}</td>
                                            <td>PID-{sale.product_id}</td>
                                            <td className="text-end">{sale.quantity_sold}</td>
                                            <td>{formatDate(sale.sale_date)}</td>
                                            <td>
                                                <div className="d-flex gap-2">
                                                    <Link 
                                                        to={`/UpdateSales/${sale.sale_id}`} 
                                                        className="btn btn-sm btn-outline-primary d-flex align-items-center"
                                                    >
                                                        <FiEdit className="me-1" />
                                                        Edit
                                                    </Link>
                                                    <button 
                                                        onClick={() => handleDelete(sale.sale_id)}
                                                        className="btn btn-sm btn-outline-danger d-flex align-items-center"
                                                    >
                                                        <FiTrash2 className="me-1" />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                    {data.length === 0 && (
                                        <tr>
                                            <td colSpan="5" className="text-center py-5 text-muted">
                                                <FiShoppingCart size={32} className="mb-3" />
                                                <p className="h5">No sales records found</p>
                                                <p className="mb-0">Start by adding a new sale transaction</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>

                {data.length > 0 && (
                    <div className="mt-3 text-end">
                        <small className="text-muted">
                            Showing {data.length} transaction{data.length !== 1 ? 's' : ''}
                        </small>
                    </div>
                )}
            </div>
        </div>
    )
}

export default DisplaySales;