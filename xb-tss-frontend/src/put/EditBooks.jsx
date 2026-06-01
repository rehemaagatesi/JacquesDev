import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useParams, useNavigate, Link } from 'react-router-dom'
const EditBooks = () => {
  const navigate = useNavigate()
  const [supplier , setSupplier] = useState([])
  const [borrower , setBorrower] = useState([])
  const [book, setBook] = useState({
    borrowerId: '',
    supplierId: '',
    publisher: '',
    bookType: ''
  })

    const { id } =useParams()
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
    useEffect(()=>{
        const fetchBook = async () => {
            try {
                await axios.get(`http://localhost:1111/api/books/${id}`)
                .then((res)=>{
                    setBook(res.data)
                    console.log(res)
                })
            } catch (error) {
                console.error(error)
            }
        }
        fetchBook()
    },[id])
  const handleChange = (e) => {
    const {name , value} = e.target
    console.log(name , value)
    setBook({...book , [name]: value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    axios.put(`http://localhost:1111/api/books/${id}`, book)
    .then((res)=>{
      console.log(res)
      navigate('/books')
    })
    .catch((err)=>{
      console.error(err)
    })
  }
  return (
    <div className='min-h-screen bg-gray-50 flex items-center justify-center p-4'>
      <div className='bg-white rounded-lg shadow-xl p-8 w-full max-w-lg'>
        <h1 className='text-3xl font-bold text-center text-gray-800 mb-8'>Edit Book</h1>
        <form onSubmit={handleSubmit} className='space-y-6'>
          <div>
            <label htmlFor="borrowerId" className='block text-sm font-semibold text-gray-700 mb-2'>Borrower</label>
            <select 
              name='borrowerId' 
              value={book.borrowerId} 
              onChange={handleChange} 
              className='w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed'
              disabled
              required
            >
              <option value="">Select Borrower</option>
              {borrower.map((borr)=>(
                <option key={borr._id} value={borr._id}>
                  {borr.BorowerId} : {borr.name} 
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="supplierId" className='block text-sm font-semibold text-gray-700 mb-2'>Supplier</label>
            <select 
              name='supplierId' 
              value={book.supplierId} 
              onChange={handleChange} 
              className='w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed'
              disabled
              required
            >
              <option value="">Select Supplier</option>
              {supplier.map((supp)=>(
                <option key={supp._id} value={supp._id}>
                  {supp.supplierId} : {supp.name} 
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="publisher" className='block text-sm font-semibold text-gray-700 mb-2'>Publisher</label>
            <input 
              type="text" 
              name='publisher' 
              value={book.publisher} 
              onChange={handleChange} 
              placeholder='Enter publisher name'
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200' 
              required
            />
          </div>
          <div>
            <label htmlFor="bookType" className='block text-sm font-semibold text-gray-700 mb-2'>Book Type</label>
            <input 
              type="text" 
              name='bookType' 
              value={book.bookType} 
              onChange={handleChange} 
              placeholder='Enter book type'
              className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200' 
              required
            />
          </div>
          <button 
            type='submit' 
            className='w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300 font-semibold'
          >
            Update Book
          </button>
        </form>
        <div className='mt-6 text-center'>
          <Link to='/books' className='text-blue-600 hover:text-blue-800 text-sm'>Back to Books List</Link>
        </div>
      </div>
    </div>
  )
}

export default EditBooks
