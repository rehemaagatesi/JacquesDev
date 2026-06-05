import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { FaPlus, FaTrashAlt, FaEdit, FaSpinner, FaInbox, FaExclamationTriangle, FaArrowLeft } from 'react-icons/fa'
import { useAuth } from '../../context/AuthContext'

const GetStockOut = () => {
  const [stockOuts, setStockOuts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { token } = useAuth()

  useEffect(() => {
    const fetchStockOuts = async () => {
      try {
        setLoading(true)
        setError(null)

        const res = await axios.get('http://localhost:8000/api/stockouts', {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        })

        setStockOuts(res.data?.data || res.data || [])
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load stock out records')
        console.error('Failed to fetch stock outs:', err)
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchStockOuts()
    }
  }, [token])

  const getStockInLabel = (stockInId) => {
    if (!stockInId) return 'N/A'
    if (typeof stockInId === 'object') {
      return stockInId.itemname || stockInId.stockInId || 'Referenced stock in'
    }
    return stockInId
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you absolutely sure you want to delete this stock out record?')) return

    try {
      await axios.delete(`http://localhost:8000/api/stockout/delete/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      setStockOuts((prev) => prev.filter((item) => item._id !== id))
    } catch (err) {
      console.error('Error deleting stock out record:', err)
      setError(err.response?.data?.message || 'Failed to delete the record')
    }
  }

  // Loading state design
  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-slate-500">
        <FaSpinner className="animate-spin text-3xl text-orange-600" />
        <p className="text-sm font-medium animate-pulse">Syncing stock out records...</p>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      
      {/* Header Panel Layout */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-5 border-b border-gray-200">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Stock Out Records</h2>
          <p className="text-sm text-gray-500 mt-1">Monitor, review, and adjust logged material item dispatches.</p>
        </div>
        <Link
          to="/stock-out"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-semibold text-sm rounded-xl shadow-md hover:shadow-lg transition-all active:scale-95 duration-150"
        >
          <FaPlus className="text-xs" />
          Log New Dispatch
        </Link>
      </div>

      {/* Internal Messaging Banner */}
      {error && (
        <div className="p-4 mb-6 bg-red-50 border border-red-200 rounded-xl flex items-start gap-3 text-red-800">
          <FaExclamationTriangle className="text-red-500 text-lg flex-shrink-0 mt-0.5" />
          <div className="text-sm font-medium">{error}</div>
        </div>
      )}

      {/* Conditional Empty Data State Panel */}
      {stockOuts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center max-w-md mx-auto mt-6">
          <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-4 text-gray-400">
            <FaInbox className="text-xl" />
          </div>
          <h3 className="text-sm font-semibold text-gray-900 mb-1">No ledger entries found</h3>
          <p className="text-xs text-gray-500 mb-5">There are currently no outbound stock modifications recorded in this timeline.</p>
        </div>
      ) : (
        /* Data Table Container Card */
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm text-gray-600">
              <thead>
                <tr className="bg-gray-50/70 border-b border-gray-200 text-gray-700 font-semibold">
                  <th className="px-6 py-4">Stock Batch Reference</th>
                  <th className="px-6 py-4">Operator Account</th>
                  <th className="px-6 py-4 text-center">Quantity Deducted</th>
                  <th className="px-6 py-4">Dispatch Date</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 font-normal">
                {stockOuts.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50/60 transition-colors">
                    
                    {/* Item Information and details */}
                    <td className="px-6 py-4 max-w-xs">
                      <div className="font-semibold text-gray-900 truncate">
                        {getStockInLabel(item.stockInId)}
                      </div>
                      {typeof item.stockInId === 'object' && item.stockInId.supliername && (
                        <div className="text-xs text-gray-400 mt-0.5 truncate">
                          Supplier: {item.stockInId.supliername}
                        </div>
                      )}
                    </td>

                    {/* Operator Information */}
                    <td className="px-6 py-4 font-mono text-xs text-gray-500">
                      {typeof item.userId === 'object' ? item.userId.username || item.userId._id : item.userId || 'System'}
                    </td>

                    {/* Output metric formatting badge badge */}
                    <td className="px-6 py-4 text-center whitespace-nowrap">
                      <span className="inline-flex items-center justify-center px-2.5 py-1 text-xs font-semibold bg-red-50 text-red-700 rounded-lg border border-red-100">
                        -{item.Quantityout} units
                      </span>
                    </td>

                    {/* Formatted tracking timestamps */}
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500">
                      {item.stockoudate ? new Date(item.stockoudate).toLocaleDateString(undefined, {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      }) : 'N/A'}
                    </td>

                    {/* Managed action dashboard nodes */}
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1">
                        <Link
                          to={`/edit-stockout/${item._id}`}
                          className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit Document"
                        >
                          <FaEdit className="text-base" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(item._id)}
                          className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Delete Document"
                        >
                          <FaTrashAlt className="text-sm" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {/* Dynamic footer summary element info count block */}
          <div className="px-6 py-3 bg-gray-50/50 border-t border-gray-100 text-right">
            <span className="text-xs text-gray-400 font-medium">
              Showing {stockOuts.length} total outbound entry registers
            </span>
          </div>

        </div>
      )}
    </div>
  )
}

export default GetStockOut