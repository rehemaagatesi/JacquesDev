import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const ForgotPassword = () => {
  const [msg, setMsg] = useState('')
  const [msgType, setMsgType] = useState('')
  const [devLink, setDevLink] = useState('')
  const [user, setUser] = useState({
    Email: '',
  })

  const HandleInput = (e) => {
    const { name, value } = e.target
    setUser({ ...user, [name]: value })
  }

  const HandleSubmit = async (e) => {
    e.preventDefault()

    try {
      setDevLink('')
      const res = await axios.post('http://localhost:1111/auth/forgot-password', user)

      if (res.data.status) {
        setMsg(res.data.Message || 'Password reset instructions sent to your email!')
        setMsgType('y')

        if (res.data.devLink) {
          setDevLink(res.data.devLink)
        }
      }
    } catch (error) {
      setDevLink('')
      setMsg(error.response?.data?.Message || error.response?.data?.message || 'An error occurred')
      setMsgType('n')
    }
  }

  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-500 to-indigo-100 flex items-center justify-center p-4'>
      <div className='bg-white rounded-lg shadow-lg p-8 w-full max-w-md'>
        <h1 className='text-3xl font-bold text-center text-blue-600 mb-6'>Forgot Password</h1>

        {devLink && (
          <a
            href={devLink}
            className='block w-full text-center bg-emerald-500 text-white py-2 px-4 rounded-md hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 transition duration-300 mb-4'
          >
            Open Reset Link
          </a>
        )}

        {msg && (
          <div className={`p-3 mb-4 rounded-md whitespace-pre-wrap ${msgType === 'y' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {msg}
          </div>
        )}

        <form onSubmit={HandleSubmit} className='space-y-4'>
          <div>
            <label htmlFor='Email' className='block text-sm font-medium text-gray-700 mb-1'>Email</label>
            <input
              type='email'
              name='Email'
              placeholder='Enter email'
              onChange={HandleInput}
              className='w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
              required
            />
          </div>

          <button
            className='w-full bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-300'
          >
            Send
          </button>
        </form>

        <div className='mt-4 text-center'>
          <Link to='/login' className='text-blue-500 hover:text-blue-700'>
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
