import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:1111/api/auth'

const ProtectedRoute = ({ element }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null)

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token')

      if (!token) {
        setIsAuthenticated(false)
        return
      }

      try {
        const res = await axios.get(`${API_BASE_URL}/user`, {
          headers: {
            'x-auth-token': token
          }
        })
        if (res.data) {
          setIsAuthenticated(true)
        } else {
          setIsAuthenticated(false)
        }
      } catch (error) {
        console.log('Auth check failed:', error)
        localStorage.removeItem('token')
        setIsAuthenticated(false)
      }
    }

    checkAuth()
  }, [])

  if (isAuthenticated === null) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  return isAuthenticated ? element : <Navigate to="/login" replace />
}

export default ProtectedRoute
