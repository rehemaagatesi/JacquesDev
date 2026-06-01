import React, { useEffect } from 'react'
import { useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import axios from 'axios'


const EditMember = () => {
  const borowers = {
    name: "",
    email: "",
    phone:"",
    type:""
  };
  const [borower, setBorower] = useState(borowers);
  const navigate = useNavigate();
  const {id} = useParams()

  const HandleInput = (e) =>{
    const {name, value} = e.target;
    console.log(name, value);
    setBorower({ ...borower, [name]: value});
  };

  const submitForm = async (e) =>{
    e.preventDefault();
    try {
      await axios.put(`http://localhost:1111/api/edit-borower/${id}`, borower);
      console.log("Member Created Successfully.");
      navigate("/member-list")
    } catch (error) {
      console.log(error);
    }
  }
  
  useEffect (() =>{
    axios.get(`http://localhost:1111/api/borower-list/${id}`)
    .then((response) =>{
        setBorower(response.data)

    })
    .catch((error) =>{
     console.log(error)   
    })
  }, [id])


const EditMember = () => {
  const borowers = {
    BorowerId: "",
    name: "",
    email: "",
    phone:"",
    type:""
  };
  const [borower, setBorower] = useState(borowers);
  const navigate = useNavigate();
  const {id} = useParams()

  const HandleInput = (e) =>{
    const {name, value} = e.target;
    console.log(name, value);
    setBorower({ ...borower, [name]: value});
  };

  const submitForm = async (e) =>{
    e.preventDefault();
    try {
      await axios.put(`http://localhost:1111/api/edit-borower/${id}`, borower);
      console.log("Member Created Successfully.");
      navigate("/members")
    } catch (error) {
      console.log(error);
    }
  }
  
  useEffect (() =>{
    axios.get(`http://localhost:1111/api/borower-list/${id}`)
    .then((response) =>{
        setBorower(response.data)

    })
    .catch((error) =>{
     console.log(error)   
    })
  }, [id])
  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center p-4'>
      <div className='bg-white rounded-lg shadow-xl p-8 w-full max-w-lg'>
        <h1 className='text-3xl font-bold text-center text-gray-800 mb-8'>Edit Member</h1>
        <form onSubmit={submitForm} className='space-y-6'>
          <div>
            <label htmlFor="BorowerId" className='block text-sm font-semibold text-gray-700 mb-2'>Borrower ID</label>
            <input 
              type="text" 
              name='BorowerId' 
              value={borower.BorowerId}
              className='w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed' 
              disabled
            />
          </div>
          <div>
            <label htmlFor="name" className='block text-sm font-semibold text-gray-700 mb-2'>Name</label>
            <input 
              type="text" 
              name='name'
              value={borower.name}
              onChange={HandleInput}
              placeholder='Enter member name'
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200' 
              required
            />
          </div>
          <div>
            <label htmlFor="type" className='block text-sm font-semibold text-gray-700 mb-2'>Type</label>
            <input 
              type="text" 
              name='type'
              value={borower.type}
              onChange={HandleInput} 
              placeholder='Enter member type'
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200'
              required
            />
          </div>
          <div>
            <label htmlFor="email" className='block text-sm font-semibold text-gray-700 mb-2'>Email</label>
            <input 
              type="email" 
              value={borower.email}
              name='email'
              onChange={HandleInput}
              placeholder='Enter email address'
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200'
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className='block text-sm font-semibold text-gray-700 mb-2'>Phone</label>
            <input 
              type="tel" 
              name='phone'
              value={borower.phone}
              onChange={HandleInput}
              placeholder='Enter phone number'
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200'
              required
            />
          </div> 
          <button 
            type='submit' 
            className='w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300 font-semibold'
          >
            Update Member
          </button>
        </form>
        <div className='mt-6 text-center'>
          <Link to='/members' className='text-blue-600 hover:text-blue-800 text-sm'>Back to Members List</Link>
        </div>
      </div>
    </div>
  )
}
}

export default EditMember
