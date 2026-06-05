import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { FaMinus, FaBox, FaUser, FaSortAmountDown, FaSpinner, FaExclamationCircle } from 'react-icons/fa'

const StockOut = () => {
  // 1. Move useNavigate to the top level of the component
  const navigate = useNavigate()

  const [stockout, setStockOut] = useState({
    userId: '',
    stockInId: '',
    Quantityout: 0,
    stockoudate: ''
  })
  const [stockin, setStockIn] = useState([])
  const [user, setUser] = useState([])
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // Fetch available stock inventory line items on mount
  useEffect(() => {
    const fetchedData = async () => {
      try {
        setLoading(true)
        const res = await axios.get('http://localhost:8000/api/stockins')
        // Safe check to ensure we always fall back to an array
        setStockIn(res.data?.data || res.data || [])
      } catch (error) {
        console.error('Failed to load stock entries:', error)
        setErrorMessage('Failed to load stock options from server.')
      } finally {
        setLoading(false)
      }
    }
    fetchedData()
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setStockOut((prev) => ({
      ...prev,
      [name]: name === 'Quantityout' ? Number(value) : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setErrorMessage('')

    try {
      // 3. Await your POST response securely
      const res = await axios.post('http://localhost:8000/api/stockout', stockout)
      console.log('Success response:', res.data)
      
      // Clean redirect safely executed after request resolution
      navigate('/stock-outs')
    } catch (error) {
      console.error('Submission error:', error)
      setErrorMessage(error.response?.data?.message || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Decorative Header Block */}
        <div className="bg-gradient-to-r from-orange-600 to-red-600 p-6 text-white">
          <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <FaMinus className="text-sm" />
            Stock Out Registration
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Error Message banner */}
          {errorMessage && (
            <div className="p-3 bg-red-50 border border-red-200 text-red-800 rounded-xl flex items-center gap-2 text-xs font-medium animate-shake">
              <FaExclamationCircle className="text-red-500 flex-shrink-0" />
              <p>{errorMessage}</p>
            </div>
          )}

          {/* Stock In ID Dropdown Selector */}
          <div>
            <label htmlFor="stockInIdField" className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
              <FaBox className="text-gray-400 text-[10px]" /> Target Inventory Item
            </label>
            <select 
              name="stockInId" 
              value={stockout.stockInId} // Fixed binding location
              id="stockInIdField" 
              onChange={handleChange}
              disabled={loading}
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm text-gray-800 shadow-inner disabled:opacity-60 appearance-none"
              required
            >
              <option value="">{loading ? 'Querying database...' : 'Select Stock Batch Id'}</option>
              {stockin.map((item) => (
                <option key={item._id} value={item.stockInId || item._id}>
                  {item.itemname || item.stockInId} {item.Quantityin ? `(${item.Quantityin} units available)` : ''}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity Out Input */}
          <div>
            <label htmlFor="quantityOutField" className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
              <FaSortAmountDown className="text-gray-400 text-[10px]" /> Quantity Out
            </label>
            <input 
              type="number" 
              name="Quantityout" 
              id="quantityOutField" 
              min="1"
              onChange={handleChange}
              placeholder="0"
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm text-gray-800 shadow-inner"
              required
            />
          </div>
          <div>
            <label htmlFor="quantityOutField" className="block text-xs font-semibold text-gray-700 mb-1.5 flex items-center gap-1.5">
              <FaSortAmountDown className="text-gray-400 text-[10px]" /> stockoudate 
            </label>
            <input 
              type="date" 
              name="stockoudate" 
              id="stockoudate" 
              min="1"
              onChange={handleChange}
              placeholder="0"
              className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200 text-sm text-gray-800 shadow-inner"
              required
            />
          </div>

          {/* Action Submission Interface */}
          <div className="pt-2">
            <button 
              type="submit" 
              disabled={submitting || loading}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-semibold text-sm rounded-xl shadow-md transition-all active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none"
            >
              {submitting ? (
                <>
                  <FaSpinner className="animate-spin text-xs" />
                  Processing Ledger...
                </>
              ) : (
                'Submit Stock Out'
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default StockOut