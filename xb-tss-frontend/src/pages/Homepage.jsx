import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../App'

const Homepage = () => {
  const [books, setBooks] = useState([])
  const [suppliers, setSuppliers] = useState([])
  const [borrowers, setBorrowers] = useState([])
  const navigate = useNavigate()
  const { user, logoutUser } = useAuth()
  const username = user?.username || 'User'

  const handleLogout = () => {
    logoutUser()
    navigate('/login')
  }

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get('http://localhost:1111/api/books')
        setBooks(res.data)
      } catch (error) {
        console.log('Failed to load books:', error)
      }
    }

    fetchBooks()
  }, [])

  useEffect(() => {
    const fetchSuppliers = async () => {
      try {
        const res = await axios.get('http://localhost:1111/api/suppliers-list')
        setSuppliers(res.data)
      } catch (error) {
        console.log('Failed to load suppliers:', error)
      }
    }

    fetchSuppliers()
  }, [])

  useEffect(() => {
    const fetchBorrowers = async () => {
      try {
        const res = await axios.get('http://localhost:1111/api/member-list')
        setBorrowers(res.data)
      } catch (error) {
        console.log('Failed to load borrowers:', error)
      }
    }

    fetchBorrowers()
  }, [])

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-500 to-indigo-100'>
      <header className='bg-white shadow-md fixed w-full z-10'>
        <nav className='container mx-auto px-6 py-4'>
          <div className='flex justify-between items-center'>
            <div className='text-2xl font-bold text-blue-600'>Library Management</div>
            <div className='flex items-center gap-6'>
              <Link to='/homepage' className='text-gray-700 hover:text-blue-600 transition duration-300'>Home</Link>
              <Link to='/member-list' className='text-gray-700 hover:text-blue-600 transition duration-300'>Borrowers</Link>
              <Link to='/supplier-list' className='text-gray-700 hover:text-blue-600 transition duration-300'>Suppliers</Link>
              <Link to='/books' className='text-gray-700 hover:text-blue-600 transition duration-300'>Books</Link>
              <Link to='/user' className='text-gray-700 hover:text-blue-600 transition duration-300'>Register</Link>
              <Link to='/login' className='text-gray-700 hover:text-blue-600 transition duration-300'>Login</Link>
              <button
                onClick={handleLogout}
                className='bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition duration-300'
              >
                Logout
              </button>
            </div>
          </div>
        </nav>
      </header>

      <main className='container mx-auto px-6 py-12'>
        <section className='text-center mb-12 mt-16'>
          <h1 className='text-4xl font-bold text-white mb-4'>Welcome Back {username} to Library Management System</h1>
          <p className='text-xl text-blue-100'>Manage your books, borrowers, and suppliers efficiently</p>
        </section>

        <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12'>
          <div className='bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition duration-300'>
            <h3 className='text-xl font-semibold mb-2'>Books</h3>
            <p className='text-gray-600 mb-4'>View and manage all books in the library</p>
            <Link to='/books' className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-300'>View Books</Link>
          </div>

          <div className='bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition duration-300'>
            <h3 className='text-xl font-semibold mb-2'>Borrowers</h3>
            <p className='text-gray-600 mb-4'>Manage library members and borrowers</p>
            <Link to='/member-list' className='bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 transition duration-300'>View Borrowers</Link>
          </div>

          <div className='bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition duration-300'>
            <h3 className='text-xl font-semibold mb-2'>Suppliers</h3>
            <p className='text-gray-600 mb-4'>Handle book suppliers and vendors</p>
            <Link to='/supplier-list' className='bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600 transition duration-300'>View Suppliers</Link>
          </div>

          <div className='bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition duration-300'>
            <h3 className='text-xl font-semibold mb-2'>Add Book</h3>
            <p className='text-gray-600 mb-4'>Add new books to the collection</p>
            <Link to='/addnewbook' className='bg-orange-500 text-white px-4 py-2 rounded hover:bg-orange-600 transition duration-300'>Add Book</Link>
          </div>
        </section>

        <section className='bg-white rounded-lg shadow-md p-8'>
          <h2 className='text-2xl font-bold text-center mb-6'>Library Overview</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
            <div className='text-center'>
              <div className='text-3xl font-bold text-blue-600 mb-2'>{books.length}</div>
              <div className='text-gray-600'>Total Books</div>
            </div>
            <div className='text-center'>
              <div className='text-3xl font-bold text-green-600 mb-2'>{borrowers.length}</div>
              <div className='text-gray-600'>Active Borrowers</div>
            </div>
            <div className='text-center'>
              <div className='text-3xl font-bold text-purple-600 mb-2'>{suppliers.length}</div>
              <div className='text-gray-600'>Suppliers</div>
            </div>
            <div className='text-center justify-center items-center p-2'>
              <div className='text-3xl font-bold text-purple-600 mb-2'>Final Report</div>
              <div className='text-gray-600'>Library Overview</div>
              <Link to='/report'>Actions</Link>
            </div>
          </div>
        </section>
      </main>

      <footer className='bg-gray-800 text-white py-6 mt-12'>
        <div className='container mx-auto px-6 text-center'>
          <p>&copy; 2026 Library Management System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Homepage
