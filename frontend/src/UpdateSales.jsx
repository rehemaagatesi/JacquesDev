import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { FaBox, FaDollarSign, FaCalendarAlt, FaEdit, FaSave } from 'react-icons/fa';
import { motion } from 'framer-motion';

function UpdateSales() {
    const [values, setValues] = useState({
        product_id: '',
        quantity_sold: '',
        sale_date: ''
    });
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const navigate = useNavigate();
    
    useEffect(() => {
        const fetchSaleData = async () => {
            try {
                const res = await axios.get(`http://localhost:8071/sales/${id}`);
                setValues({
                    product_id: res.data.product_id,
                    quantity_sold: res.data.quantity_sold,
                    sale_date: res.data.sale_date.split('T')[0] // Format date for input
                });
                setLoading(false);
            } catch (err) {
                console.error('Error fetching sale data:', err);
                setLoading(false);
            }
        };
        
        fetchSaleData();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:8071/sales/${id}`, values);
            navigate("/DisplaySales");
        } catch (err) {
            console.error('Error updating sale:', err);
            alert('Failed to update sale. Please try again.');
        }
    };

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
        <div className='min-vh-100 d-flex justify-content-center align-items-center' 
             style={{ 
                 background: 'linear-gradient(135deg, #ff7e5f 0%, #feb47b 100%)'
             }}>
            <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className='bg-white rounded-4 shadow-lg p-4 p-md-5'
                style={{ 
                    width: '100%',
                    maxWidth: '600px',
                    borderTop: '4px solid #ff7e5f'
                }}
            >
                <div className='text-center mb-4'>
                    <div className='bg-warning bg-opacity-10 d-inline-flex p-3 rounded-circle mb-3'>
                        <FaEdit size={28} className='text-warning' />
                    </div>
                    <h2 className='text-dark mb-1'>Update Sale Record</h2>
                    <p className='text-muted'>Edit the transaction details below</p>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <div className='mb-4'>
                        <label htmlFor='product_id' className='form-label fw-bold d-flex align-items-center gap-2'>
                            <FaBox className='text-primary' />
                            Product ID
                        </label>
                        <input 
                            id='product_id'
                            type='number' 
                            value={values.product_id}
                            className='form-control py-2 px-3 border-2' 
                            style={{ borderColor: '#e9ecef' }}
                            onChange={e => setValues({ ...values, product_id: e.target.value })}
                            required
                            min="1"
                        />
                        <small className='text-muted'>Enter the product ID from inventory</small>
                    </div>
                    
                    <div className='mb-4'>
                        <label htmlFor='quantity_sold' className='form-label fw-bold d-flex align-items-center gap-2'>
                            <FaDollarSign className='text-success' />
                            Quantity Sold
                        </label>
                        <div className='input-group'>
                            <input 
                                id='quantity_sold'
                                type='number' 
                                value={values.quantity_sold}
                                className='form-control py-2 px-3 border-2' 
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
                            <FaCalendarAlt className='text-info' />
                            Sale Date
                        </label>
                        <input 
                            id='sale_date'
                            type='date' 
                            value={values.sale_date}
                            className='form-control py-2 px-3 border-2' 
                            style={{ borderColor: '#e9ecef' }}
                            onChange={e => setValues({ ...values, sale_date: e.target.value })}
                            required
                        />
                    </div>
                   
                    <div className='d-grid gap-3 mt-4'>
                        <motion.button 
                            type='submit' 
                            className='btn btn-warning py-2 fw-bold'
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <FaSave className='me-2' />
                            Update Sale
                        </motion.button>
                        
                        <button 
                            type='button' 
                            className='btn btn-outline-secondary py-2'
                            onClick={() => navigate("/DisplaySales")}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
}

export default UpdateSales;