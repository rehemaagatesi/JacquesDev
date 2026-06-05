import React from 'react'
import Home from './components/Home'
import {BrowserRouter , Route , Routes} from 'react-router-dom'
import Register from './components/post/Register'
import Login from './components/post/Login'
import Profile from './components/Profile'
import Settings from './components/Settings'
import ProtectedRoute from './ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import StockIn from './components/post/StockIn'
import GetStockIn from './components/get/getStockIn'
import StockInPut from './components/put/StockInPut'
import StockOut from './components/post/StockOut'
import GetStockOut from './components/get/getStockOut'
import StockOutPut from './components/put/StockOutPut'
import Report from './components/Report'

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
      <Route path='/stock-in' element={<ProtectedRoute><StockIn /></ProtectedRoute>}/>
      <Route path='/stock-ins' element={<ProtectedRoute><GetStockIn /></ProtectedRoute>}/>
      <Route path='/edit-stockin/:id' element={<ProtectedRoute><StockInPut /></ProtectedRoute>}/>
      <Route path='/stock-out' element={<ProtectedRoute><StockOut /></ProtectedRoute>}/>
      <Route path='/stock-outs' element={<ProtectedRoute><GetStockOut /></ProtectedRoute>}/>
      <Route path='/edit-stockout/:id' element={<ProtectedRoute><StockOutPut /></ProtectedRoute>}/>
      <Route path='/reports' element={<ProtectedRoute><Report /></ProtectedRoute>}/> 
     </Routes>
    </BrowserRouter>
    </AuthProvider>
  )
}

export default App
