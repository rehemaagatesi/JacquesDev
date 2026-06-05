import React, { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Report = () => {
  const { token } = useAuth()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [rows, setRows] = useState([])


  const apiBase = useMemo(() => 'http://localhost:8000', [])

  useEffect(() => {
    const fetchReport = async () => {
      try {
        setLoading(true)
        setError('')

        const res = await axios.get(`${apiBase}/api/report`, {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
        })

        const data = res.data?.data ?? res.data
        setRows(Array.isArray(data) ? data : [])
      } catch (err) {
        setError(err.response?.data?.message || err.message || 'Failed to load inventory report')
        setRows([])
      } finally {
        setLoading(false)
      }
    }

    if (token) fetchReport()
  }, [apiBase, token])

  const formatDate = (value) => {
    if (!value) return 'N/A'
    try {
      return new Date(value).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    } catch {
      return 'N/A'
    }
  }

  if (loading) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center gap-3 text-slate-500">
        <div className="w-10 h-10 rounded-full border-4 border-blue-600 border-t-transparent animate-spin" />
        <p className="text-sm font-medium">Generating inventory report...</p>
      </div>
    )
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8">
      <div className="mb-6 pb-5 border-b border-gray-200 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Inventory Report</h1>
          <p className="text-sm text-gray-500 mt-1">Inbound vs Outbound quantities linked by Stock In batch</p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg border border-gray-200 bg-white text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Back to Home
          </Link>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 transition-colors"
          >
            Print
          </button>
        </div>
      </div>


      {error && (
        <div className="p-4 mb-4 bg-red-50 border border-red-200 rounded-xl text-red-800 text-sm font-medium">
          {error}
        </div>
      )}

      {rows.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-10 text-center max-w-md mx-auto mt-10">
          <h2 className="text-sm font-semibold text-gray-900">No report data found</h2>
          <p className="text-xs text-gray-500 mt-1">Create some Stock Out records to see them here.</p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200/80 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm text-gray-700">
              <thead>
                <tr className="bg-gray-50/70 border-b border-gray-200 text-gray-800 font-semibold">
                  <th className="px-6 py-4">Item</th>
                  <th className="px-6 py-4 text-center">Quantity In</th>
                  <th className="px-6 py-4 text-center">Quantity Out</th>
                  <th className="px-6 py-4">Stock In Date</th>
                  <th className="px-6 py-4">Stock Out Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {rows.map((r, idx) => (
                  <tr key={r?._id ?? `${r.itemname}-${r.stockoudate}-${idx}`} className="hover:bg-gray-50/60 transition-colors">
                    <td className="px-6 py-4 font-semibold text-gray-900">{r.itemname ?? 'N/A'}</td>
                    <td className="px-6 py-4 text-center whitespace-nowrap">
                      {r.Quantityin ?? 'N/A'}
                    </td>
                    <td className="px-6 py-4 text-center whitespace-nowrap">
                      {r.Quantityout ?? 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{formatDate(r.stockinDate)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{formatDate(r.stockoudate)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-3 bg-gray-50/50 border-t border-gray-100 text-right">
            <span className="text-xs text-gray-500 font-medium">Showing {rows.length} report rows</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Report

