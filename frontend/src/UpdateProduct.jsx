import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { FaBox, FaDollarSign, FaTag, FaWarehouse } from 'react-icons/fa';

function UpdateProduct() {
    const [values, setValues] = useState({
        name: '',
        cost: '',
        selling_price: '',
        quantity_in_stock: ''
    });
    const { id } = useParams(); // Correctly call useParams
    const navigate = useNavigate();
    
    useEffect(() => {
        axios.get(`http://localhost:8071/products/${id}`)
            .then(res => {
                setValues({
                    name: res.data.name,
                    cost: res.data.cost,
                    selling_price: res.data.selling_price,
                    quantity_in_stock: res.data.quantity_in_stock
                });
            })
            .catch(err => console.error(err)); // Handle errors
    }, [id]); // Add id to dependency array

    const handleSubmit = (e) => {
        e.preventDefault();
        axios.put(`http://localhost:8071/products/${id}`, values)
            .then(res => {
                console.log(res);
                navigate("/DisplayProduct");
            })
            .catch(err => console.error(err)); // Handle errors
    };

    return (
        <div className='min-vh-100 d-flex justify-content-center align-items-center' 
             style={{ 
                 background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
             }}>
            <div className='bg-white rounded shadow-lg p-5' style={{ width: '500px' }}>
                <h2 className='text-center mb-4 text-primary'>
                    <FaBox className='me-2' />
                    Update Product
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
                            value={values.name}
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
                            value={values.cost}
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
                            value={values.selling_price}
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
                            value={values.quantity_in_stock} 
                            className='form-control py-2' 
                            onChange={e => setValues({ ...values, quantity_in_stock: e.target.value })}
                        />
                    </div>
                    <div className='d-grid mt-4'>
                        <button type='submit' className='btn btn-primary py-2 fw-bold'>
                            <FaBox className='me-2' />
                            Update now
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default UpdateProduct;