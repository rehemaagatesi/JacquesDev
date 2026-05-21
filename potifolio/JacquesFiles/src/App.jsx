import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Potifolio from './pages/Potifolio'
import GlowingSphere from './components/GlowingSphere'

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Potifolio />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
)

const App = () => (
  <BrowserRouter>
    <GlowingSphere />
    <AppRoutes />
  </BrowserRouter>
)

export default App
