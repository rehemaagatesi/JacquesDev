import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const GetBooks = () => {
    const [books , setBooks] = useState([])
    const [supplier , setSupplier] = useState([])

    useEffect(()=>{
        axios.get('http://localhost:1111/api/books')
        .then((res)=>{
            setBooks(res.data)
        })
        .catch((error)=>{
            console.log(error)
        })
    }, [])
    useEffect(()=>{
        axios.get('http://localhost:1111/api/suppliers-list', supplier)
        .then((res)=>{
            setSupplier(res.data)
            console.log(res)
        })
    }, [])

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this book?')) {
            axios.delete(`http://localhost:1111/api/books/${id}`)
            .then((res)=>{
                setBooks(books.filter(book => book._id !== id))
                console.log(res)
            })
            .catch((error)=>{
                console.log(error)
            })
        }
    }

  return (
    <div className='flex min-h-screen bg-gray-50 justify-center items-start p-4'>
        <div className='bg-white w-full max-w-6xl shadow-lg rounded-lg p-6'>
             <div className='flex justify-between items-center mb-4'>
                 <h1 className='text-2xl font-bold text-gray-800'>Books List</h1>
                 <div className='text-sm text-gray-600'>
                     Total: {books.length} <Link to="/addnewbook" className='text-blue-600 hover:text-blue-800 ml-4'>Add New Book</Link>
                 </div>
             </div>
             <div className='overflow-x-auto'>
                 <table className='w-full table-auto border-collapse'>
                    <thead className='bg-green-200 text-gray-700'>
                        <tr>
                            <th className='px-4 py-3 text-center'>No.</th>
                            <th className='px-4 py-3 text-center'>Publisher</th>
                            <th className='px-4 py-3 text-center'>Book Type</th>
                            <th colSpan={2} className='px-4 py-3 text-center'>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {books.map((book , index)=>(
                            <tr key={book._id} className='border-b border-gray-200 hover:bg-gray-50 transition-colors'>
                                <td className='px-4 py-3 text-center'>{index + 1}</td>
                                <td className='px-4 py-3 text-center font-medium'>{book.publisher}</td>
                                <td className='px-4 py-3 text-center'>{book.bookType}</td>
                                <td className='px-4 py-3 text-center'>
                                    <Link to={`/edit-book/${book._id}`} className='bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition-colors'>Edit</Link>
                                </td>
                                <td className='px-4 py-3 text-center'>
                                    <button onClick={() => handleDelete(book._id)} className='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors'>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {books.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-8 text-gray-500">No books found</td>
                            </tr>
                        )}
                    </tbody>
                 </table>
             </div>
        </div>
    </div>
  )
}

export default GetBooks