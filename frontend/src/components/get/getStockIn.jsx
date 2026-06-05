import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../../context/AuthContext'
import { Link } from 'react-router-dom'
import { FaTrash, FaEdit, FaBox, FaCalendarAlt, FaUser, FaInfoCircle, FaInbox, FaSpinner  ,FaPlus} from 'react-icons/fa'

const GetStockIn = () => {
  const [stockIns, setStockIns] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { token } = useAuth()

  useEffect(() => {
    const fetchStockIns = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await axios.get('http://localhost:8000/api/stockins', {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        })

        setStockIns(response.data?.data || [])
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to fetch stock in records')
        console.error('Failed to fetch stock ins:', err)
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      fetchStockIns()
    }
  }, [token])

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return

    try {
      await axios.delete(`http://localhost:8000/api/stockin/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      setStockIns((prev) => prev.filter((item) => item._id !== id))
    } catch (err) {
      console.error('Error deleting stock in record:', err)
      alert(err.response?.data?.message || 'Failed to delete the record. Please try again.')
    }
  }

  // --- UI STATES (LOADING SKELETON) ---
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50/50 p-6 flex flex-col justify-center items-center gap-3">
        <FaSpinner className="animate-spin text-emerald-600 text-3xl" />
        <p className="text-gray-500 font-medium text-sm">Fetching stock records...</p>
      </div>
    )
  }

  // --- UI STATES (ERROR ALERT) ---
  if (error) {
    return (
      <div className="max-w-4xl mx-auto m-8 p-4 bg-red-50 border border-red-200 text-red-800 rounded-2xl flex items-center gap-3 shadow-sm">
        <FaInfoCircle className="text-red-500 text-xl flex-shrink-0" />
        <div>
          <h4 className="font-semibold text-sm">Data Retreival Error</h4>
          <p className="text-xs text-red-700/90 mt-0.5">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Table Header Wrapper */}
        <div className="px-6 py-5 border-b border-gray-100 bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2.5">
              <span className="w-2.5 h-6 bg-emerald-600 rounded-full inline-block"></span>
              Stock In Records
            </h2>
            <p className="text-gray-500 text-xs mt-1">Review and manage inbound material arrivals</p>
          </div>
          <div className="flex items-center">
            <span className="bg-emerald-50 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-lg border border-emerald-100">
              Total QuantityIn: {stockIns.length}
            </span>
            <Link 
                to="/stock-in"
                className="inline-flex items-center gap-1 px-3 py-1.5 bg-green-50 hover:bg-green-100 text-green-600 rounded-lg border border-green-100 transition-colors ml-4"
              >
                <FaPlus size={11} />
                Add New
            </Link>
          </div>
        </div>

        {/* Empty State vs Table Rendering */}
        {stockIns.length === 0 ? (
          <div className="p-16 text-center">
            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gray-100">
              <FaInbox className="text-gray-400 text-2xl" />
            </div>
            <h3 className="text-gray-900 font-semibold text-base">No records discovered</h3>
            <p className="text-gray-500 text-xs max-w-xs mx-auto mt-1">
              There are currently no inbound shipments listed in the ledger database.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/70 border-b border-gray-100">
                  <th className="px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">Stock ID</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">Item Details</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">Supplier</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider text-center">Qty In</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider">Date Logged</th>
                  <th className="px-6 py-3.5 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm">
                {stockIns.map((item) => (
                  <tr key={item._id} className="hover:bg-gray-50/80 transition-colors duration-150">
                    
                    {/* Stock In ID */}
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-xs font-semibold text-gray-600">
                      {item.stockInId || '—'}
                    </td>
                    
                    {/* Item Name & Description */}
                    <td className="px-6 py-4 max-w-xs">
                      <div className="flex flex-col">
                        <span className="font-semibold text-gray-900 flex items-center gap-1.5">
                          <FaBox className="text-gray-400 text-xs flex-shrink-0" />
                          {item.itemname}
                        </span>
                        <span className="text-gray-400 text-xs mt-0.5 truncate" title={item.description}>
                          {item.description || 'No summary notes attached'}
                        </span>
                      </div>
                    </td>
                    
                    {/* Supplier Name */}
                    <td className="px-6 py-4 whitespace-nowrap text-gray-700 font-medium">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center text-[10px] font-bold">
                          <FaUser size={10} />
                        </div>
                        {item.supliername}
                      </div>
                    </td>
                    
                    {/* Quantity In */}
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="inline-flex items-center justify-center px-2.5 py-1 bg-emerald-50 text-emerald-700 rounded-md font-bold text-xs border border-emerald-100 min-w-[45px]">
                        +{item.Quantityin}
                      </span>
                    </td>
                    
                    {/* Date */}
                    <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-xs font-medium">
                      <div className="flex items-center gap-1.5">
                        <FaCalendarAlt className="text-gray-400" />
                        {new Date(item.stockinDate).toLocaleDateString(undefined, { 
                          year: 'numeric', 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </div>
                    </td>
                    {/* Actions */}
                    <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-medium">
                      <div className="flex items-center justify-end gap-2">
                        <Link 
                          to={`/edit-stockin/${item._id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg border border-blue-100 transition-colors"
                        >
                          <FaEdit size={12} />
                          Edit
                        </Link>
                        <button 
                          onClick={() => handleDelete(item._id)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg border border-red-100 transition-colors"
                        >
                          <FaTrash size={11} />
                          Delete
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default GetStockIn