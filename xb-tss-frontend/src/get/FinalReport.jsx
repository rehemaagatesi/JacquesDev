import axios from 'axios'
import React, { useEffect, useState, useRef } from 'react'
import { useReactToPrint } from 'react-to-print'

const FinalReport = () => {
  const [reportData , setReportData] = useState([])
  const contentRef = useRef(null)
  const HandlePrint = useReactToPrint({
    contentRef,
    documentTitle:"Library Management system Overview Report",
  })
  useEffect(()=>{
    const fetchData = async()=>{
      axios.get('http://localhost:1111/api/system-overview')
        .then((res)=>{
          setReportData(res.data)
          console.log(res.data)
        })
        .catch((error)=>{
          console.log(error)
        })
    }
    fetchData()
  },[])
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Library Management Systems</h1>
          <p className="text-gray-600 mb-6">System Overview Report</p>
          <button 
            onClick={HandlePrint}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-md transition duration-200 flex justify-center items-center"
          >
             Print Report
          </button>
        </div>
        
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="overflow-x-auto" ref={contentRef}>
            <h1 className='text-center font-bold p-4 text-green-600'>Library Management system Overview Report</h1>
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
                  <th className="px-6 py-4 text-left font-semibold">No.</th>
                  <th className="px-6 py-4 text-left font-semibold">Supplier Name</th>
                  <th className="px-6 py-4 text-left font-semibold">Email</th>
                  <th className="px-6 py-4 text-left font-semibold">Borrower Name</th>
                  <th className="px-6 py-4 text-left font-semibold">Role</th>
                  <th className="px-6 py-4 text-left font-semibold">Publisher</th>
                  <th className="px-6 py-4 text-left font-semibold">Book Type</th>
                </tr>
              </thead>
              <tbody>
                {reportData.map((AllData , index)=>(
                  <tr key={index} className="border-b border-gray-200 hover:bg-blue-50 transition duration-150">
                    <td className="px-6 py-4 text-gray-700 font-medium">{index + 1}</td>
                    <td className="px-6 py-4 text-gray-700">{AllData.supplierName}</td>
                    <td className="px-6 py-4 text-gray-700">{AllData.email}</td>
                    <td className="px-6 py-4 text-gray-700">{AllData.borrowerName}</td>
                    <td className="px-6 py-4"><span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">{AllData.type}</span></td>
                    <td className="px-6 py-4 text-gray-700">{AllData.publisher}</td>
                    <td className="px-6 py-4"><span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">{AllData.bookType}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {reportData.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No data available</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FinalReport
