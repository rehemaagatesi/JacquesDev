import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Home = () => {
  const { isAuthenticated, user, logout } = useAuth()

  return (
    <div className='w-full min-h-screen bg-gray-50'>
      {/* Navigation Bar */}
      <nav className='sticky top-0 z-50 bg-gradient-to-r from-green-600 to-green-700 text-white shadow-lg'>
        <div className='max-w-7xl mx-auto px-4 py-4 flex justify-between items-center'>
          <div className='flex items-center gap-2'>
            <h1 className='text-2xl font-bold'> Parent School</h1>
          </div>
          
          <div className='hidden md:flex gap-6 items-center'>
            <Link to='/' className='hover:text-green-100 transition font-medium'>Home</Link>
            <Link to="/available-subject" className='hover:text-green-100 transition font-medium'>Subjects</Link>
            <Link to="/teachers-list" className='hover:text-green-100 transition font-medium'>Teachers</Link>
            <Link to='/class-room' className='hover:text-green-100 transition font-medium'>Classes</Link>
            {isAuthenticated && (
              <Link to='/report' className='hover:text-green-100 transition font-medium'>Reports</Link>
            )}
          </div>

          <div className='flex gap-3'>
            {isAuthenticated ? (
              <div className='flex gap-3 items-center'>
                <span className='text-sm bg-green-500 px-3 py-1 rounded-full'>{user?.UserName || 'User'}</span>
                <button 
                  onClick={logout}
                  className='bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg font-medium transition'
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className='flex gap-2'>
                <Link to={`/login`} className="bg-white text-green-600 px-4 py-2 rounded-lg font-medium hover:bg-green-50 transition">
                  Login
                </Link>
                <Link to={`/register`} className="bg-green-500 hover:bg-green-400 px-4 py-2 rounded-lg font-medium transition">
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className=' text-green-600 py-20 px-4'>
        <div className='max-w-6xl mx-auto text-center'>
          <h2 className='text-5xl md:text-6xl font-bold mb-4'>Welcome to Parent School Management</h2>
          <p className='text-xl md:text-2xl mb-8 opacity-90'>Manage classes, subjects, and teachers in one place</p>
          {!isAuthenticated && (
            <div className='flex gap-4 justify-center flex-wrap'>
              <Link to='/login' className='bg-white text-green-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition'>
                Sign In
              </Link>
              <Link to='/register' className='bg-green-700 text-white px-8 py-3 rounded-lg font-bold border-2 border-white hover:bg-green-800 transition'>
                Get Started
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className='max-w-6xl mx-auto py-16 px-4'>
        {/* Feature Cards */}
        <div className='grid md:grid-cols-3 gap-8 mb-16'>
          {/* Subjects Card */}
          <div className='bg-white rounded-xl shadow-lg hover:shadow-xl transition p-8 text-center border-t-4 border-green-500'>
            <div className='text-5xl mb-4'></div>
            <h3 className='text-2xl font-bold mb-3 text-gray-800'>Subjects</h3>
            <p className='text-gray-600 mb-6'>Manage and organize all subjects taught in your school</p>
            <Link to='/available-subject' className='inline-block bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition font-semibold'>
              View Subjects
            </Link>
          </div>

          {/* Teachers Card */}
          <div className='bg-white rounded-xl shadow-lg hover:shadow-xl transition p-8 text-center border-t-4 border-blue-500'>
            <div className='text-5xl mb-4'></div>
            <h3 className='text-2xl font-bold mb-3 text-gray-800'>Teachers</h3>
            <p className='text-gray-600 mb-6'>Manage teacher information and assignments</p>
            <Link to='/teachers-list' className='inline-block bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition font-semibold'>
              View Teachers
            </Link>
          </div>

          {/* Classes Card */}
          <div className='bg-white rounded-xl shadow-lg hover:shadow-xl transition p-8 text-center border-t-4 border-purple-500'>
            <div className='text-5xl mb-4'></div>
            <h3 className='text-2xl font-bold mb-3 text-gray-800'>Classes</h3>
            <p className='text-gray-600 mb-6'>Organize and manage different classroom sections</p>
            <Link to='/class-room' className='inline-block bg-purple-500 text-white px-6 py-2 rounded-lg hover:bg-purple-600 transition font-semibold'>
              View Classes
            </Link>
          </div>
        </div>

        {/* Reports Section */}
        {isAuthenticated && (
          <div className='bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-12 text-center mb-16 border-2 border-green-200'>
            <h3 className='text-3xl font-bold mb-4 text-gray-800'> Generate Reports</h3>
            <p className='text-gray-600 mb-6 text-lg'>View detailed reports and analytics about your school management</p>
            <Link to='/report' className='inline-block bg-gradient-to-r from-green-500 to-green-600 text-white px-8 py-3 rounded-lg hover:shadow-lg transition font-bold text-lg'>
              Go to Reports
            </Link>
          </div>
        )}

        {/* Add New Section */}
        {isAuthenticated && (
          <div className='bg-white rounded-xl shadow-lg p-12 mb-16'>
            <h3 className='text-3xl font-bold mb-8 text-gray-800 text-center'> Add New Resources</h3>
            <div className='grid md:grid-cols-3 gap-6'>
              <Link to='/new-subject' className='bg-gradient-to-br from-green-500 to-green-600 text-white p-8 rounded-lg hover:shadow-lg transition font-semibold text-center'>
                Add Subject
              </Link>
              <Link to='/add-teacher' className='bg-gradient-to-br from-blue-500 to-blue-600 text-white p-8 rounded-lg hover:shadow-lg transition font-semibold text-center'>
                Add Teacher
              </Link>
              <Link to='/new-class' className='bg-gradient-to-br from-purple-500 to-purple-600 text-white p-8 rounded-lg hover:shadow-lg transition font-semibold text-center'>
                Add Class
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className='bg-gray-900 text-white mt-16'>
        <div className='max-w-6xl mx-auto px-4 py-12'>
          <div className='grid md:grid-cols-4 gap-8 mb-8'>
            <div>
              <h4 className='text-xl font-bold mb-4'>Quick Links</h4>
              <ul className='space-y-2'>
                <li><Link to='/' className='text-gray-400 hover:text-white transition'>Home</Link></li>
                <li><Link to="/available-subject" className='text-gray-400 hover:text-white transition'>Subjects</Link></li>
                <li><Link to="/teachers-list" className='text-gray-400 hover:text-white transition'>Teachers</Link></li>
                <li><Link to='/class-room' className='text-gray-400 hover:text-white transition'>Classes</Link></li>
              </ul>
            </div>
            <div>
              <h4 className='text-xl font-bold mb-4'>Features</h4>
              <ul className='space-y-2'>
                <li><a href='#' className='text-gray-400 hover:text-white transition'>Management</a></li>
                <li><a href='#' className='text-gray-400 hover:text-white transition'>Reports</a></li>
                <li><a href='#' className='text-gray-400 hover:text-white transition'>Analytics</a></li>
              </ul>
            </div>
            <div>
              <h4 className='text-xl font-bold mb-4'>About Us</h4>
              <ul className='space-y-2'>
                <li><a href='#' className='text-gray-400 hover:text-white transition'>Company</a></li>
                <li><a href='#' className='text-gray-400 hover:text-white transition'>Mission</a></li>
                <li><a href='#' className='text-gray-400 hover:text-white transition'>Vision</a></li>
              </ul>
            </div>
            <div>
              <h4 className='text-xl font-bold mb-4'>Contact</h4>
              <ul className='space-y-2'>
                <li className='text-gray-400'>info@parentschool.com</li>
                <li className='text-gray-400'>+250 123 456 789</li>
                <li className='text-gray-400'>Kigali, Rwanda</li>
              </ul>
            </div>
          </div>
          <hr className='border-gray-700 mb-6' />
          <div className='text-center text-gray-400'>
            <p>&copy; 2024 Parent School Management System. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
