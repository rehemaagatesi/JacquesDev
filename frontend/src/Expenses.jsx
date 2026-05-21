import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiDollarSign, FiFileText, FiCalendar, FiSave } from 'react-icons/fi';
import { motion } from 'framer-motion';

function Expenses() {
    const [values, setValues] = useState({
        description: '',
        amount: '',
        expense_date: new Date().toISOString().split('T')[0], 
        product_id: ''
    });
    const [products, setProducts] = useState([]); 
    const navigate = useNavigate();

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
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:8071/Expenses", values)
            .then(res => {
                console.log(res);
                navigate("/DisplayExpenses");
            })
            .catch(err => {
                console.log(err);
                alert('Failed to save expense. Please try again.');
            });
    };

    return (
        <div className='min-vh-100 d-flex justify-content-center align-items-center' 
             style={{ 
                 background: 'linear-gradient(135deg, #6a11cb 0%, #2575fc 100%)'
             }}>
            <motion.div 
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.4 }}
                className='bg-white rounded-4 shadow-xl p-4 p-lg-5' 
                style={{ 
                    width: '100%', 
                    maxWidth: '550px',
                    borderLeft: '5px solid #6a11cb'
                }}
            >
                <div className='text-center mb-5'>
                    <div className='bg-purple bg-opacity-10 d-inline-flex p-3 rounded-3 mb-3'>
                        <FiDollarSign size={32} className='text-purple' style={{ color: '#6a11cb' }} />
                    </div>
                    <h2 className='text-dark mb-2' style={{ fontWeight: '600' }}>New Expense Entry</h2>
                    <p className='text-muted'>Track your business expenditures</p>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div className='mb-4'>
                        <label htmlFor='product_id' className='form-label d-flex align-items-center gap-2' 
                               style={{ fontWeight: '500', color: '#495057' }}>
                            <FiFileText size={18} style={{ color: '#6a11cb' }} />
                            Product ID
                        </label>
                        <input 
                            id='product_id'
                            type='number' 
                            placeholder='Enter Product ID' 
                            className='form-control py-2 px-3 rounded-3' 
                            style={{ 
                                border: '1px solid #dee2e6',
                                backgroundColor: '#f8f9fa'
                            }}
                            onChange={e => setValues({ ...values, product_id: e.target.value })}
                            required
                        />
                    </div>

                    <div className='mb-4'>
                        <label htmlFor='description' className='form-label d-flex align-items-center gap-2' 
                               style={{ fontWeight: '500', color: '#495057' }}>
                            <FiFileText size={18} style={{ color: '#6a11cb' }} />
                            Expense Description
                        </label>
                        <input 
                            id='description'
                            type='text' 
                            placeholder='e.g. Office supplies, Utilities, etc.' 
                            className='form-control py-2 px-3 rounded-3' 
                            style={{ 
                                border: '1px solid #dee2e6',
                                backgroundColor: '#f8f9fa'
                            }}
                            onChange={e => setValues({ ...values, description: e.target.value })}
                            required
                        />
                    </div>
                    
                    <div className='mb-4'>
                        <label htmlFor='amount' className='form-label d-flex align-items-center gap-2' 
                               style={{ fontWeight: '500', color: '#495057' }}>
                            <FiDollarSign size={18} style={{ color: '#6a11cb' }} />
                            Amount
                        </label>
                        <div className='input-group'>
                            <span className='input-group-text bg-light'>$</span>
                            <input 
                                id='amount'
                                type='number' 
                                placeholder='0.00' 
                                className='form-control py-2 px-3 rounded-end-3' 
                                style={{ 
                                    border: '1px solid #dee2e6',
                                    backgroundColor: '#f8f9fa'
                                }}
                                onChange={e => setValues({ ...values, amount: e.target.value })}
                                min="0.01"
                                step="0.01"
                                required
                            />
                        </div>
                    </div>
                    
                    <div className='mb-4'>
                        <label htmlFor='expense_date' className='form-label d-flex align-items-center gap-2' 
                               style={{ fontWeight: '500', color: '#495057' }}>
                            <FiCalendar size={18} style={{ color: '#6a11cb' }} />
                            Date of Expense
                        </label>
                        <input 
                            id='expense_date'
                            type='date' 
                            className='form-control py-2 px-3 rounded-3' 
                            style={{ 
                                border: '1px solid #dee2e6',
                                backgroundColor: '#f8f9fa'
                            }}
                            value={values.expense_date}
                            onChange={e => setValues({ ...values, expense_date: e.target.value })}
                            required
                        />
                    </div>
                   
                    <div className='d-flex gap-3 mt-5'>
                        <motion.button 
                            type='submit' 
                            className='btn flex-grow-1 py-2 rounded-3'
                            style={{ 
                                backgroundColor: '#6a11cb',
                                color: 'white',
                                fontWeight: '500'
                            }}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <FiSave className='me-2' />
                            Save Expense
                        </motion.button>
                        
                        <button 
                            type='button' 
                            className='btn btn-outline-secondary flex-grow-1 py-2 rounded-3'
                            onClick={() => navigate(-1)}
                            style={{ fontWeight: '500' }}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}

export default Expenses;