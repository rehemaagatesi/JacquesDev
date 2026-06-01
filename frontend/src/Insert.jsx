import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FaBox, FaDollarSign, FaTag, FaWarehouse } from 'react-icons/fa';

function Insert() {
    const [values, setValues] = useState({
        name: '',
        cost: '',
        selling_price: '',
        quantity_in_stock: ''
    });
    const navigate = useNavigate();
    
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post("http://localhost:8071/Insert", values)
            .then(res => {
                console.log(res);
                navigate("/DisplayProduct");
            })
            .catch(err => console.log(err));
    };

    return (
        <div className='min-vh-100 d-flex justify-content-center align-items-center' 
             style={{ 
                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
             }}>
            <div className='bg-white rounded shadow-lg p-5' style={{ width: '500px' }}>
                <h2 className='text-center mb-4 text-primary'>
                    <FaBox className='me-2' />
                    Add New Product
                </h2>
                <form onSubmit={handleSubmit}>
                    <div className='mb-4'>
                        <label htmlFor='name' className='form-label fw-bold d-flex align-items-center'>
                            <FaBox className='me-2' size={20} />
                            Product Name
                        </label>
                        <input 
                            id='name'
                            type='text' 
                            placeholder='Enter product name' 
                            className='form-control py-2' 
                            onChange={e => setValues({ ...values, name: e.target.value })}
                        />
                    </div>
                    <div className='mb-4'>
                        <label htmlFor='cost' className='form-label fw-bold d-flex align-items-center'>
                            <FaDollarSign className='me-2' size={20} />
                            Cost
                        </label>
                        <input 
                            id='cost'
                            type='number' 
                            placeholder='Enter product cost' 
                            className='form-control py-2' 
                            onChange={e => setValues({ ...values, cost: e.target.value })}
                        />
                    </div>
                    <div className='mb-4'>
                        <label htmlFor='selling_price' className='form-label fw-bold d-flex align-items-center'>
                            <FaTag className='me-2' size={20} />
                            Selling Price
                        </label>
                        <input 
                            id='selling_price'
                            type='number' 
                            placeholder='Enter selling price' 
                            className='form-control py-2' 
                            onChange={e => setValues({ ...values, selling_price: e.target.value })}
                        />
                    </div>
                    <div className='mb-4'>
                        <label htmlFor='quantity' className='form-label fw-bold d-flex align-items-center'>
                            <FaWarehouse className='me-2' size={20} />
                            Quantity in Stock
                        </label>
                        <input 
                            id='quantity'
                            type='number' 
                            placeholder='Enter quantity in stock' 
                            className='form-control py-2' 
                            onChange={e => setValues({ ...values, quantity_in_stock: e.target.value })}
                        />
                    </div>
                    <div className='d-grid mt-4'>
                        <button type='submit' className='btn btn-primary py-2 fw-bold'>
                            <FaBox className='me-2' />
                            Add Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Insert;