import React, { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../App'


const Login = () => {
  const [msg, setMsg] = useState('')
  const [msgType, setMsgType] = useState('')
  const navigate = useNavigate()
  const { loginUser } = useAuth()
  const [user, setUser] = useState({
    email: '',
    password: ''
  })

  const handleInput = (e) => {
    const { name, value } = e.target
    setUser({ ...user, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post(`http://localhost:1111/api/auth/login`, user)
      const token = res.data?.token

      if (!token) {
        throw new Error('Token not returned from login')
      }

      const loggedIn = await loginUser(token)

      if (!loggedIn) {
        throw new Error('Unable to load authenticated user')
      }

      setMsg('Login Successful!')
      setMsgType('y')
      setTimeout(() => navigate('/homepage'), 500)
    } catch (error) {
      setMsg(error.response?.data?.msg || 'Login failed')
      setMsgType('n')
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-500 to-indigo-100 flex items-center justify-center p-4'>
      <div className='bg-white rounded-lg shadow-lg p-8 w-full max-w-md'>
        <h1 className='text-3xl font-bold text-center text-blue-600 mb-6'>Login in Account</h1>
        {msg && (
          <div className={`p-3 mb-4 rounded-md ${msgType === 'y' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {msg}
          </div>
        )}
        <form onSubmit={handleSubmit} className='space-y-4'>
          <div>
            <label htmlFor='email' className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
            <input
              type='email'
              name='email'
              value={user.email}
              onChange={handleInput}
              placeholder='Enter email'
              autoComplete='off'
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              required
            />
          </div>
          <div>
            <label htmlFor='password' className='block text-sm font-medium text-gray-700 mb-1'>Password</label>
            <input
              type='password'
              name='password'
              value={user.password}
              onChange={handleInput}
              autoComplete='off'
              placeholder='Enter password'
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              minLength='6'
              required
            />
          </div>
          <button
            type='submit'
            className='w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300'
          >
            Login
          </button>
          <Link to='/forgot-password' className='text-blue-500 hover:text-blue-700'>
            Forgot Password?
          </Link>
        </form>
        <div className='mt-4 text-center'>
          <p className='text-gray-600'>Don&apos;t have an account? <Link to='/user' className='text-blue-500 hover:text-blue-700'>Sign Up here</Link></p>
        </div>
      </div>
    </div>
  )
}

export default Login
