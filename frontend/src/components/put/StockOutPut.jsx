import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

const StockOutPut = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const { token } = useAuth()
  
  const [stockInList, setStockInList] = useState([])
  const [stockOutData, setStockOutData] = useState({
    stockInId: '',
    Quantityout: '',
    stockoudate: '',
    description: '',
  })
  const [loading, setLoading] = useState(true)
  const [errorMessage, setErrorMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [stockInsRes, stockOutRes] = await Promise.all([
          axios.get('http://localhost:8000/api/stockins', { headers: { Authorization: `Bearer ${token}` } }),
          axios.get(`http://localhost:8000/api/stockout/${id}`, { headers: { Authorization: `Bearer ${token}` } })
        ])

        setStockInList(stockInsRes.data?.data || stockInsRes.data || [])
        
        const data = stockOutRes.data?.data || stockOutRes.data
        setStockOutData({
          stockInId: typeof data.stockInId === 'object' ? data.stockInId._id : data.stockInId || '',
          Quantityout: data.Quantityout || '',
          stockoudate: data.stockoudate ? new Date(data.stockoudate).toISOString().split('T')[0] : '',
          description: data.description || '',
        })
      } catch (err) {
        console.error(err)
        setErrorMessage('Failed to load required data. Please refresh or try again.')
      } finally {
        setLoading(false)
      }
    }

    if (id && token) fetchData()
  }, [id, token])

  const InputHandler = (e) => {
    const { name, value } = e.target
    setStockOutData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage('')
    try {
      await axios.put(`http://localhost:8000/api/stockout/update/${id}`, {
        Quantityout: Number(stockOutData.Quantityout),
        stockoudate: stockOutData.stockoudate,
        description: stockOutData.description,
      }, {
        headers: { Authorization: `Bearer ${token}` },
      })
      navigate('/stock-outs')
    } catch (err) {
      console.error(err)
      setErrorMessage('Failed to update record. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] p-8 text-slate-500 space-y-3">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-sm font-medium tracking-wide">Fetching stock data...</p>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto my-12 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Header Banner */}
      <div className="px-6 py-5 bg-gradient-to-r from-slate-50 to-white border-b border-slate-100 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">Edit Stock Out</h2>
          <p className="text-xs text-slate-500 mt-0.5">Modify distribution and transaction logs</p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Update Mode
        </span>
      </div>
      
      <div className="p-6">
        {errorMessage && (
          <div className="flex items-start gap-3 p-3 mb-6 bg-rose-50 border border-rose-100 rounded-lg text-rose-700 text-sm">
            <svg className="w-5 h-5 shrink-0 text-rose-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Locked Stock Item Selection */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Stock In Item <span className="text-slate-400 font-normal text-[11px] font-sans lowercase">(locked)</span>
            </label>
            <div className="relative">
              <input
                type="text"
                name="stockInId"  
                value={stockOutData.stockInId}
                disabled
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-500 cursor-not-allowed appearance-none shadow-inner"
              />


              <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Quantity & Date Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Quantity Out
              </label>
              <input
                type="number"
                name="Quantityout"
                value={stockOutData.Quantityout}
                onChange={InputHandler}
                min="1"
                required
                placeholder="0"
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                Date Out
              </label>
              <input
                type="date"
                name="stockoudate"
                value={stockOutData.stockoudate}
                onChange={InputHandler}
                required
                className="w-full p-2.5 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all shadow-sm"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={() => navigate('/stock-outs')}
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-100 active:bg-slate-100 disabled:opacity-50 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:opacity-50 disabled:cursor-not-allowed shadow-sm shadow-blue-500/10 transition-all"
            >
              {isSubmitting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </>
              ) : (
                <span>Save Changes</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default StockOutPut