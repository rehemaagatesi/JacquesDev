import axios from 'axios';
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaTrash, FaEdit, FaBoxes, FaInfoCircle, FaMoneyBillWave, FaTags, FaWarehouse } from 'react-icons/fa';

function DisplayProduct() {
    const [data, setData] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8071/DisplayProduct")
        .then(res => setData(res.data))
        .catch(err => console.log(err))
    }, [])

    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this product?");
        if (confirmDelete) {
            axios.delete(`http://localhost:8071/Insert/${id}`)
            .then(res => {
                setData(data.filter(products => products.product_id !== id));
                console.log(res.data.Message);
            })
            .catch(err => console.log(err))
        }
    }

    return (
        <div className="min-vh-100" style={{ 
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            padding: '2rem'
        }}>
            <div className="container">
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="text-primary">
                        <FaBoxes className="me-2" />
                        Product Inventory
                    </h2>
                    <Link to="/Insert" className="btn btn-primary">
                        <FaEdit className="me-2" />
                        Add New Product
                    </Link>
                </div>

                <div className="card shadow-sm">
                    <div className="card-body p-0">
                        <div className="table-responsive">
                            <table className="table table-hover mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th><FaInfoCircle className="me-2" />ID</th>
                                        <th><FaBoxes className="me-2" />Name</th>
                                        <th><FaMoneyBillWave className="me-2" />Cost</th>
                                        <th><FaTags className="me-2" />Price</th>
                                        <th><FaWarehouse className="me-2" />Stock</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {data.map((product) => (
                                        <tr key={product.product_id}>
                                            <td>{product.product_id}</td>
                                            <td>{product.name}</td>
                                            <td>${parseFloat(product.cost).toFixed(2)}</td>
                                            <td>${parseFloat(product.selling_price).toFixed(2)}</td>
                                            <td>{product.quantity_in_stock}</td>
                                            <td>
                                                <div className="d-flex gap-2">
                                                    <Link 
                                                        to={`/UpdateProduct/${product.product_id}`} 
                                                        className="btn btn-sm btn-outline-primary"
                                                    >
                                                        <FaEdit className="me-1" />
                                                        Edit
                                                    </Link>
                                                    <button 
                                                        onClick={() => handleDelete(product.product_id)}
                                                        className="btn btn-sm btn-outline-danger"
                                                    >
                                                        <FaTrash className="me-1" />
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                    {data.length === 0 && (
                                        <tr>
                                            <td colSpan="6" className="text-center py-4 text-muted">
                                                No products found. Add some products to get started.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DisplayProduct;