import React from 'react'
import { useAuth } from './context/AuthContext'
import { Navigate } from 'react-router-dom'

const ProtectedRoute = ({children}) => {
    const {isAuthenticated, loading} = useAuth()
    if(loading) {
  return (
    <div>
      <div>loading...</div>
    </div>
  )
}
return isAuthenticated ? children :<Navigate to={`/login`} replace/>
}

export default ProtectedRoute
