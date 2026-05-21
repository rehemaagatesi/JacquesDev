import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaCashRegister, FaChartBar, FaCalendarAlt, FaBarcode } from 'react-icons/fa';
import { motion } from 'framer-motion';

function Sales() {
    const [values, setValues] = useState({
        product_id: '',
        quantity_sold: '',
        sale_date: new Date().toISOString().split('T')[0] // Default to today's date
    });
    const navigate = useNavigate();
    
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:8071/Sales", values)
            .then(res => {
                console.log(res);
                navigate("/DisplaySales");
            })
            .catch(err => console.log(err));
    };

    return (
        <div className='min-vh-100 d-flex justify-content-center align-items-center' 
             style={{ 
                 background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
             }}>
            <motion.div 
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className='bg-white rounded-3 shadow-lg p-4 p-md-5' 
                style={{ 
                    width: '100%', 
                    maxWidth: '600px',
                    borderTop: '5px solid #4facfe'
                }}
            >
                <div className='text-center mb-4'>
                    <div className='bg-primary bg-opacity-10 d-inline-flex p-3 rounded-circle mb-3'>
                        <FaCashRegister size={28} className='text-primary' />
                    </div>
                    <h2 className='text-dark mb-1'>Record New Sale</h2>
                    <p className='text-muted'>Enter the sale details below</p>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div className='mb-4'>
                        <label htmlFor='product_id' className='form-label fw-bold d-flex align-items-center gap-2'>
                            <FaBarcode className='text-info' />
                            Product Identification
                        </label>
                        <input 
                            id='product_id'
                            type='number' 
                            placeholder='Enter product ID' 
                            className='form-control py-3 border-2' 
                            style={{ borderColor: '#e9ecef' }}
                            onChange={e => setValues({ ...values, product_id: e.target.value })}
                            required
                        />
                        <small className='text-muted'>Find the product ID in your inventory list</small>
                    </div>
                    
                    <div className='mb-4'>
                        <label htmlFor='quantity_sold' className='form-label fw-bold d-flex align-items-center gap-2'>
                            <FaChartBar className='text-success' />
                            Quantity Sold
                        </label>
                        <div className='input-group'>
                            <input 
                                id='quantity_sold'
                                type='number' 
                                placeholder='Enter quantity' 
                                className='form-control py-3 border-2' 
                                style={{ borderColor: '#e9ecef' }}
                                onChange={e => setValues({ ...values, quantity_sold: e.target.value })}
                                min="1"
                                required
                            />
                            <span className='input-group-text bg-light'>units</span>
                        </div>
                    </div>
                    
                    <div className='mb-4'>
                        <label htmlFor='sale_date' className='form-label fw-bold d-flex align-items-center gap-2'>
                            <FaCalendarAlt className='text-warning' />
                            Transaction Date
                        </label>
                        <input 
                            id='sale_date'
                            type='date' 
                            className='form-control py-3 border-2' 
                            style={{ borderColor: '#e9ecef' }}
                            value={values.sale_date}
                            onChange={e => setValues({ ...values, sale_date: e.target.value })}
                            required
                        />
                    </div>
                   
                    <motion.div 
                        className='d-grid mt-4'
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <button 
                            type='submit' 
                            className='btn btn-primary py-3 fw-bold text-uppercase'
                            style={{
                                background: 'linear-gradient(90deg, #4facfe 0%, #00f2fe 100%)',
                                border: 'none',
                                letterSpacing: '1px'
                            }}
                        >
                            <FaCashRegister className='me-2' />
                            Record Sale
                        </button>
                    </motion.div>
                </form>
            </motion.div>
        </div>
    );
}

export default Sales;