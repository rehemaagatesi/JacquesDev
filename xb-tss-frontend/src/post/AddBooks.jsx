import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const AddBooks = () => {
  const [supplier , setSupplier] = useState([])
  const [borrower , setBorrower] = useState([])
  const navigate = useNavigate()
  const [book, setBook] = useState({
    BookId:'',
    borrowerId: '',
    supplierId: '',
    publisher: '',
    bookType: ''
  })

  useEffect(()=>{
    axios.get('http://localhost:1111/api/suppliers-list')
    .then((res)=>{
      setSupplier(res.data)
      console.log(res)
    })
  }, [])

  useEffect(()=>{
    axios.get('http://localhost:1111/api/member-list/')
    .then((res)=>{
      setBorrower(res.data)
      console.log(res)
    })
  }, [])

  const handleChange = (e) => {
    const {name , value} = e.target
    console.log(name , value)
    setBook({...book , [name]: value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:1111/api/addbooks', book)
    .then((res)=>{
      console.log(res)
      navigate('/books')
    })
    .catch((err)=>{
      console.error(err)
    })
  }
  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-500 to-indigo-100 flex items-center justify-center p-4'>
      <div className='bg-white rounded-lg shadow-lg p-8 w-full max-w-md'>
        <h1 className='text-3xl font-bold text-center text-blue-600 mb-6'>Add New Book</h1>
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label htmlFor="BookId" className='block text-sm font-medium text-gray-700 mb-1'>BookId</label>
            <input 
              type="text" 
              name='BookId' 
              value={book.BookId} 
              onChange={handleChange} 
              placeholder="Enter BookId name"
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              required
            />
          </div>
          <div>
            <label htmlFor="borrowerId" className='block text-sm font-medium text-gray-700 mb-1'>Borrower</label>
            <select 
              name='borrowerId' 
              value={book.borrowerId} 
              onChange={handleChange} 
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              required
            >
              <option value="">Select Borrower</option>
              {borrower.map((borr, index) => (
                <option key={borr._id} value={borr._id}>
                  {index + 1} - {borr.BorowerId} - {borr.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="supplierId" className='block text-sm font-medium text-gray-700 mb-1'>Supplier</label>
            <select 
              name='supplierId' 
              value={book.supplierId} 
              onChange={handleChange} 
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              required
            >
              <option value="">Select Supplier</option>
              {supplier.map((supp, index) => (
                <option key={supp._id} value={supp._id}>
                  {index + 1} - {supp.supplierId} - {supp.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="publisher" className='block text-sm font-medium text-gray-700 mb-1'>Publisher</label>
            <input 
              type="text" 
              name='publisher' 
              value={book.publisher} 
              onChange={handleChange} 
              placeholder="Enter publisher name"
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              required
            />
          </div>
          <div>
            <label htmlFor="bookType" className='block text-sm font-medium text-gray-700 mb-1'>Book Type</label>
            <input 
              type="text" 
              name='bookType' 
              value={book.bookType} 
              onChange={handleChange} 
              placeholder="Enter book type (e.g., Fiction, Non-fiction)"
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              required
            />
          </div>
          <button 
            type="submit" 
            className='w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300'
          >
            Add Book
          </button>
        </form>
      </div>
    </div>
  )
}

export default AddBooks
