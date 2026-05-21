import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiEdit, FiDollarSign, FiCalendar, FiPlus, FiPieChart } from 'react-icons/fi';
import { motion } from 'framer-motion';

function DisplayExpenses() {
    const [data, setData] = useState([]);
    const [sortConfig, setSortConfig] = useState({ key: 'expense_date', direction: 'desc' });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get("http://localhost:8071/DisplayExpenses");
                setData(res.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching expenses:", err);
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this expense record?");
        if (confirmDelete) {
            try {
                await axios.delete(`http://localhost:8071/expenses/${id}`);
                setData(data.filter(expense => expense.expense_id !== id));
            } catch (err) {
                console.error("Error deleting expense:", err);
                alert("Failed to delete expense. Please try again.");
            }
        }
    };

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

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('rw-RW', {
            style: 'currency',
            currency: 'RWF'
        }).format(amount);
    };

    const totalExpenses = data.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);

    if (loading) {
        return (
            <div className="min-vh-100 d-flex justify-content-center align-items-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="min-vh-100" style={{ 
            backgroundColor: '#f8fafc',
            padding: '2rem'
        }}>
            <div className="container">
                {/* Header Section */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="d-flex justify-content-between align-items-center mb-4"
                >
                    <div>
                        <h2 className="text-dark mb-1" style={{ fontWeight: '600' }}>
                            <FiPieChart className="me-2" style={{ color: '#6d28d9' }} />
                            Expense Management
                        </h2>
                        <p className="text-muted mb-0">Track and manage all business expenditures</p>
                    </div>
                    <Link 
                        to="/ExpenseS" 
                        className="btn btn-primary d-flex align-items-center"
                        style={{ backgroundColor: '#6d28d9', border: 'none' }}
                    >
                        <FiPlus className="me-2" />
                        Add Expense
                    </Link>
                </motion.div>

                {/* Summary Card */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="card border-0 shadow-sm mb-4"
                    style={{ backgroundColor: '#6d28d9', color: 'white' }}
                >
                    <div className="card-body py-3">
                        <div className="row align-items-center">
                            <div className="col-md-6">
                                <h5 className="mb-0 d-flex align-items-center">
                                    <FiDollarSign className="me-2" />
                                    Total Expenses
                                </h5>
                            </div>
                            <div className="col-md-6 text-md-end">
                                <h3 className="mb-0 fw-bold">{formatCurrency(totalExpenses)}</h3>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Expenses Table */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="card border-0 shadow-sm"
                >
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover mb-0">
                                <thead style={{ backgroundColor: '#f1f5f9' }}>
                                    <tr>
                                        <th 
                                            className="cursor-pointer py-3"
                                            onClick={() => requestSort('expense_id')}
                                            style={{ minWidth: '100px' }}
                                        >
                                            <div className="d-flex align-items-center">
                                                <span className="fw-semibold">Expense ID</span>
                                                {sortConfig.key === 'expense_id' && (
                                                    <span className="ms-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                                                )}
                                            </div>
                                        </th>
                                        <th 
                                            className="cursor-pointer py-3"
                                            onClick={() => requestSort('product_id')}
                                            style={{ minWidth: '150px' }}
                                        >
                                            <div className="d-flex align-items-center">
                                                <span className="fw-semibold">Product ID</span>
                                                {sortConfig.key === 'product_id' && (
                                                    <span className="ms-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                                                )}
                                            </div>
                                        </th>
                                        <th 
                                            className="cursor-pointer py-3"
                                            onClick={() => requestSort('description')}
                                            style={{ minWidth: '200px' }}
                                        >
                                            <div className="d-flex align-items-center">
                                                <span className="fw-semibold">Description</span>
                                                {sortConfig.key === 'description' && (
                                                    <span className="ms-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                                                )}
                                            </div>
                                        </th>
                                        <th 
                                            className="cursor-pointer text-end py-3"
                                            onClick={() => requestSort('amount')}
                                        >
                                            <div className="d-flex align-items-center justify-content-end">
                                                <span className="fw-semibold">Amount</span>
                                                {sortConfig.key === 'amount' && (
                                                    <span className="ms-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                                                )}
                                            </div>
                                        </th>
                                        <th 
                                            className="cursor-pointer py-3"
                                            onClick={() => requestSort('expense_date')}
                                            style={{ minWidth: '150px' }}
                                        >
                                            <div className="d-flex align-items-center">
                                                <FiCalendar className="me-2" />
                                                <span className="fw-semibold">Date</span>
                                                {sortConfig.key === 'expense_date' && (
                                                    <span className="ms-1">{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                                                )}
                                            </div>
                                        </th>
                                        <th className="py-3" style={{ width: '150px' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sortedData.map((expense) => (
                                        <motion.tr 
                                            key={expense.expense_id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 0.3 }}
                                            className="border-top"
                                        >
                                            <td className="align-middle">
                                                <div className="fw-medium">{expense.expense_id}</div>
                                            </td>
                                            <td className="align-middle">
                                                <div className="fw-medium">{expense.product_id}</div>
                                            </td>
                                            <td className="align-middle">
                                                <div className="fw-medium">{expense.description}</div>
                                            </td>
                                            <td className="text-end align-middle">
                                                <span className="fw-bold" style={{ color: '#ef4444' }}>
                                                    {formatCurrency(expense.amount)}
                                                </span>
                                            </td>
                                            <td className="align-middle">
                                                <div className="text-muted">{formatDate(expense.expense_date)}</div>
                                            </td>
                                            <td className="align-middle">
                                                <div className="d-flex gap-2">
                                                    <Link 
                                                        to={`/UpdateExpenses/${expense.expense_id}`} 
                                                        className="btn btn-sm btn-outline-primary d-flex align-items-center"
                                                    >
                                                        <FiEdit size={14} className="me-1" />
                                                        Edit
                                                    </Link>
                                                    <button 
                                                        onClick={() => handleDelete(expense.expense_id)}
                                                        className="btn btn-sm btn-outline-danger d-flex align-items-center"
                                                    >
                                                        <FiTrash2 size={14} className="me-1" />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ))}
                                    {data.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="text-center py-5">
                                                <div className="py-4">
                                                    <FiDollarSign size={48} className="mb-3" style={{ color: '#cbd5e1' }} />
                                                    <h5 className="text-muted">No expense records found</h5>
                                                    <p className="text-muted mb-0">Add your first expense to get started</p>
                                                    <Link 
                                                        to="/Expenses" 
                                                        className="btn btn-primary mt-3"
                                                        style={{ backgroundColor: '#6d28d9', border: 'none' }}
                                                    >
                                                        <FiPlus className="me-2" />
                                                        Add Expense
                                                    </Link>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </motion.div>

                {/* Footer */}
                {data.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="mt-3 d-flex justify-content-between align-items-center"
                    >
                        <div className="text-muted small">
                            Showing {data.length} of {data.length} records
                        </div>
                        <div className="text-end">
                            <span className="badge bg-light text-dark">
                                Total: {formatCurrency(totalExpenses)}
                            </span>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

export default DisplayExpenses;