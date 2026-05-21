import axios from 'axios';
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const Register = () => {
   const navigate = useNavigate()
   const { login } = useAuth()
   const [user , setUser] = useState({
    UserName:'',
    Email:'',
    Password:''
   })
   const [error, setError] = useState('')
   const [success, setSuccess] = useState('')
   const [loading, setLoading] = useState(false)

   const HandleInput = (e)=>{
        const {name , value} = e.target;
        setUser({...user,[name]:value})
        setError('')
        setSuccess('')
   }

   const FormData = async(e)=>{
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    try {
        const res = await axios.post('http://localhost:5000/auth/sign-up' , user)
        if(res.data.status){
            setSuccess('Account created successfully! Logging in...')
            login(res.data.user, res.data.token)
            setTimeout(() => {
                navigate('/')
            }, 1500)
        } else {
            setError(res.data.message || 'Registration failed. Please try again.')
        }
    } catch (error) {
        const errorMessage = error.response?.data?.message || error.message || 'Registration failed. Please try again.'
        setError(errorMessage)
        console.log(error)
    } finally {
        setLoading(false)
    }
   }
  return (
    <div className='flex items-center justify-center bg-gray-300 min-h-screen'>
      <div className='bg-white w-96 rounded-lg shadow-lg p-8'>
        <form onSubmit={FormData}>
        <h1 className='text-center text-green-600 text-3xl mb-6 font-bold'>Create An Account</h1>
        
        {error && (
          <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 animate-bounce'>
            {error}
          </div>
        )}

        {success && (
          <div className='bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4 animate-bounce'>
            {success}
          </div>
        )}

        <div className='mb-4'>
            <label htmlFor="UserName" className='block mb-2 font-semibold text-gray-700'>Username</label>
            <input 
              type="text" 
              name='UserName' 
              value={user.UserName}
              placeholder='Choose a username'
              onChange={HandleInput} 
              disabled={loading}
              className='border border-gray-300 rounded-md focus:ring-2 focus:outline-none p-3 w-full focus:border-green-600 focus:ring-green-200 disabled:bg-gray-100' 
              required
            />
        </div>

        <div className='mb-4'>
            <label htmlFor="Email" className='block mb-2 font-semibold text-gray-700'>Email</label>
            <input 
              type="email" 
              name='Email' 
              value={user.Email}
              placeholder='Enter your email' 
              onChange={HandleInput} 
              disabled={loading}
              className='border border-gray-300 rounded-md focus:ring-2 focus:outline-none p-3 w-full focus:border-green-600 focus:ring-green-200 disabled:bg-gray-100' 
              required
            />
        </div>

        <div className='mb-6'>
            <label htmlFor="Password" className='block mb-2 font-semibold text-gray-700'>Password</label>
            <input 
              type="password" 
              name='Password' 
              value={user.Password}
              placeholder='Create a strong password'
              onChange={HandleInput} 
              disabled={loading}
              className='border border-gray-300 rounded-md focus:ring-2 focus:outline-none p-3 w-full focus:border-green-600 focus:ring-green-200 disabled:bg-gray-100' 
              required
            />
        </div>

        <div>
            <button 
              type="submit" 
              disabled={loading}
              className='bg-green-500 hover:bg-green-600 disabled:bg-gray-400 p-3 text-white text-lg rounded shadow-md w-full mt-3 transition font-semibold'
            >
              {loading ? 'Registering...' : 'Register'}
            </button>
        </div>

        <div className='text-center mt-4'>
            <p className='text-gray-600'>Already have an account? <Link to='/login' className='text-green-600 hover:text-green-700 font-semibold'>Login here</Link></p>
        </div>
        </form>
      </div>
    </div>
  )
}


export default Register

