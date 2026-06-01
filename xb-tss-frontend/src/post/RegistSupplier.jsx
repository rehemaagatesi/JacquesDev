import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

const RegistSupplier = () => {
    const navigate = useNavigate()
    const [supplier , setSupplier] = useState({
        name:"",
        supplierId:'',
        email:"",
        phone:"",
        address:""
    })
    
  const InputHandler = (e) =>{
    const {name, value} = e.target;
    console.log(name, value);
    setSupplier({ ...supplier,[name]:value});
  };
  const HandleSubmit = async(e)=>{
    e.preventDefault();
    try {
      await axios.post("http://localhost:1111/api/supplier-register", supplier);
      console.log("Supplier Created Successfully.");
      navigate("/")
    } catch (error) {
      console.log(error);
    }
  }
  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center p-4'>
      <div className='bg-white rounded-lg shadow-xl p-8 w-full max-w-lg'>
        <h1 className='text-3xl font-bold text-center text-gray-800 mb-8'>Register New Supplier</h1>
        <form onSubmit={HandleSubmit} className='space-y-6'>
          <div>
            <label htmlFor="supplierId" className='block text-sm font-semibold text-gray-700 mb-2'>Supplier ID</label>
            <input 
              type="text" 
              name='supplierId' 
              placeholder='Enter unique supplier ID' 
              onChange={InputHandler} 
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200' 
              required
            />
          </div>
          <div>
            <label htmlFor="name" className='block text-sm font-semibold text-gray-700 mb-2'>Name</label>
            <input 
              type="text" 
              name='name' 
              placeholder='Enter supplier name' 
              onChange={InputHandler} 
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
              rows="3"
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200 resize-none' 
              required
            />
          </div>
          <button 
            type='submit' 
            className='w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300 font-semibold'
          >
            Register Supplier
          </button>
        </form>
        <div className='mt-6 text-center'>
          <Link to='/suppliers' className='text-blue-600 hover:text-blue-800 text-sm'>Back to Supplier List</Link>
        </div>
      </div>
    </div>
  )
}

export default RegistSupplier
