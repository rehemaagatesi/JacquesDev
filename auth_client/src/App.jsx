import React from 'react'
import Home from './components/Home'
import {BrowserRouter , Route , Routes} from 'react-router-dom'
import Register from './components/post/Register'
import Login from './components/post/Login'
import Profile from './components/Profile'
import Settings from './components/Settings'
import ProtectedRoute from './ProtectedRoute'
import { AuthProvider } from './context/AuthContext'

const App = () => {
  return (
    <AuthProvider>
    <BrowserRouter>
     <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/register' element={<Register />}/>
      <Route path='/login' element={<Login />}/>
      <Route path='/profile' element={<ProtectedRoute><Profile /></ProtectedRoute>}/>
      <Route path='/settings' element={<ProtectedRoute><Settings /></ProtectedRoute>}/>
     </Routes>
    </BrowserRouter>
    </AuthProvider>
  )
}

export default App
