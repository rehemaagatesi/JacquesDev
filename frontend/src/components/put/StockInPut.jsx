import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  FaPlus,
  FaBox,
  FaCalendar,
  FaUser,
  FaIdBadge,
  FaFileAlt
} from 'react-icons/fa'

const StockInPut = () => {
  const navigate = useNavigate()
  const { id } = useParams()
  const { token } = useAuth()
  const [stockInData, setStockInData] = useState({
    stockInId: '',
    itemname: '',
    supliername: '',
    userId: '',
    description: '',
    Quantityin: '',
    stockinDate: new Date().toISOString().split('T')[0],
  })

  // Form update
  const InputHandler = (e) => {
    const { name, value } = e.target
    setStockInData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const payload = {
        ...stockInData,
        Quantityin: parseInt(stockInData.Quantityin, 10),
      }

      const res = await axios.put(
        `http://localhost:8000/api/stockin/update/${id}`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      console.log(res.data)
      navigate('/stock-ins')
    } catch (err) {
      console.error("Error submitting stock data:", err)
    }
  }


  useEffect(() => {
    const fetchStockInData = async () => {
      try {
        const res = await axios.get(`http://localhost:8000/api/stockin/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        const data = res.data?.data || res.data
        if (data) {
          setStockInData({
            stockInId: data.stockInId || '',
            itemname: data.itemname || '',
            supliername: data.supliername || '',
            userId: data.userId || '',
            description: data.description || '',
            Quantityin: data.Quantityin || '',
            stockinDate: data.stockinDate ? new Date(data.stockinDate).toISOString().split('T')[0] : '',
          })
        }
      } catch (err) {
        console.log(err)
      }
    }
    if (id) {
      fetchStockInData()
    }
  }, [id])
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        
        {/* Header Section */}
        <div className="bg-gradient-to-r from-emerald-600 to-green-600 p-6 sm:p-8 text-white">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-3">
            <FaBox className="animate-pulse text-emerald-100" />
            Edit Stock In Record
          </h2>
          <p className="text-emerald-100/80 text-sm mt-2">
            Register newly arrived inventory items into the warehouse database.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Item Name */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <FaBox className="text-gray-400 text-xs" /> Item Name
              </label>
              <input
                type="text"
                name="itemname"
                value={stockInData.itemname}
                onChange={InputHandler}
                placeholder="Enter item or product name"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400 shadow-inner"
                required
              />
            </div>

            {/* Supplier Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <FaUser className="text-gray-400 text-xs" /> Supplier Name
              </label>
              <input
                type="text"
                name="supliername"
                value={stockInData.supliername}
                onChange={InputHandler}
                placeholder="Supplier or vendor name"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400 shadow-inner"
                required
              />
            </div>

            {/* Stock In ID */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <FaIdBadge className="text-gray-400 text-xs" /> Stock In ID
              </label>
              <input
                type="text"
                name="stockInId"
                value={stockInData.stockInId}
                onChange={InputHandler}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400 shadow-inner"
                required
              />
            </div>

            {/* User ID */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <FaIdBadge className="text-gray-400 text-xs" /> User ID
              </label>
              <input
                type="text"
                name="userId"
                value={stockInData.userId}
                onChange={InputHandler}
                placeholder="Receiver Employee ID"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400 shadow-inner"
                required
              />
            </div>

            {/* Quantity In */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Quantity In
              </label>
              <input
                type="number"
                name="Quantityin"
                value={stockInData.Quantityin}
                onChange={InputHandler}
                placeholder="0"
                min="1"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400 shadow-inner"
                required
              />
            </div>

            {/* Stock In Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <FaCalendar className="text-gray-400 text-xs" /> Stock In Date
              </label>
              <input
                type="date"
                name="stockinDate"
                value={stockInData.stockinDate}
                onChange={InputHandler}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 text-gray-800 shadow-inner"
                required
              />
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <FaFileAlt className="text-gray-400 text-xs" /> Description / Notes
              </label>
              <textarea
                name="description"
                value={stockInData.description}
                onChange={InputHandler}
                placeholder="Add warehouse placement notes, batch tracking info, or delivery specifications..."
                rows="3"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all duration-200 text-gray-800 placeholder-gray-400 shadow-inner resize-none"
              />
            </div>
          </div>

          {/* Form Actions */}
          <div className="pt-4 border-t border-gray-100 flex justify-end">
            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700 text-white font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-150 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500"
            >
              <FaPlus className="text-xs" /> Edit Stock In
            </button>
          </div>
        </form>
        
      </div>
    </div>
  )
}

export default StockInPut