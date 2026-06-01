import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams, Link } from 'react-router-dom'

const Editsupplier = () => {
    const navigate = useNavigate()
    const { id } = useParams()
    const [supplier , setSupplier] = useState({
        supplierId: "",
        name:"",
        email:"",
        phone:"",
        address:""
    })
    
  const InputHandler = (e) =>{
    const {name, value} = e.target;
    console.log(name, value);
    setSupplier({ ...supplier,[name]:value});
  };

  useEffect(() =>{
    axios.get(`http://localhost:1111/api/supplier-list/${id}`)
    .then((res)=>{
        setSupplier(res.data)
    })
    .catch((error)=>{
        console.log(error)
    })
  },[id])
  const HandleSubmit = async(e)=>{
    e.preventDefault();
    try {
      await axios.put(`http://localhost:1111/api/update/supplier/${id}`, supplier);
      console.log("Supplier Created Successfully.");
      navigate("/suppliers")
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center p-4'>
      <div className='bg-white rounded-lg shadow-xl p-8 w-full max-w-lg'>
        <h1 className='text-3xl font-bold text-center text-gray-800 mb-8'>Edit Supplier</h1>
        <form onSubmit={HandleSubmit} className='space-y-6'>
          <div>
            <label htmlFor="supplierId" className='block text-sm font-semibold text-gray-700 mb-2'>Supplier ID</label>
            <input 
              type="text" 
              name='supplierId' 
              value={supplier.supplierId}
              className='w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed' 
              disabled
            />
          </div>
          <div>
            <label htmlFor="name" className='block text-sm font-semibold text-gray-700 mb-2'>Name</label>
            <input 
              type="text" 
              name='name' 
              placeholder='Enter supplier name' 
              onChange={InputHandler} 
              value={supplier.name}
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200' 
              required
            />
          </div>
          <div>
            <label htmlFor="email" className='block text-sm font-semibold text-gray-700 mb-2'>Email</label>
            <input 
              type="email" 
              name='email' 
              placeholder='Enter email address' 
              onChange={InputHandler} 
              value={supplier.email}
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200' 
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className='block text-sm font-semibold text-gray-700 mb-2'>Phone</label>
            <input 
              type="tel" 
              name='phone' 
              placeholder='Enter phone number' 
              onChange={InputHandler} 
              value={supplier.phone}
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200' 
              required
            />
          </div>
          <div>
            <label htmlFor="address" className='block text-sm font-semibold text-gray-700 mb-2'>Address</label>
            <textarea 
              name='address' 
              placeholder='Enter full address' 
              onChange={InputHandler} 
              value={supplier.address}
              rows="3"
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 resize-none' 
              required
            />
          </div>
          <button 
            type='submit' 
            className='w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300 font-semibold'
          >
            Update Supplier
          </button>
        </form>
        <div className='mt-6 text-center'>
          <Link to='/suppliers' className='text-blue-600 hover:text-blue-800 text-sm'>Back to Supplier List</Link>
        </div>
      </div>
    </div>
  )
}

export default Editsupplier
