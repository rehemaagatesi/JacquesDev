import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Parent_School_Overview = () => {
    const [report ,setReport] = React.useState([])

    useEffect(()=>{
        const fetchedData = async()=>{
            try {
                const res = await axios.get('http://localhost:5000/api/report')
                setReport(res.data)
            } catch (error) {
                console.log(error)
            }
        }
        fetchedData()
    },[])
  return (
    <div className='justify-center flex min-h-screen items-center'>
      <div className='shadow-lg px-10 rounded'>
        <h1 className='text-center text-blue-900 p-4 text-green-600 text-2xl'>Parent_School overview</h1>
        <table className='over-flow'>
            <thead className='bg-green-600 p-2'>
                <tr>
                    <th className='p-2 text-white uppercase'>N<sup>0</sup></th>
                    <th className='p-2 text-white uppercase'>Subject_Name</th>
                    <th className='p-2 text-white uppercase'>Period_Per_Day</th>
                    <th className='p-2 text-white uppercase'>Period_Per_Monthly</th>
                    <th className='p-2 text-white uppercase'>teacher_name</th>
                    <th className='p-2 text-white uppercase'>teacher_email</th>
                    <th className='p-2 text-white uppercase'>teacher_gender</th>
                    <th className='p-2 text-white uppercase'>Class_Name</th>
                    <th className='p-2 text-white uppercase'>Students_Number</th>
                </tr>
            </thead>
            <tbody>
                {report.length > 0 ? report.map((repo , index)=>(
                    <tr key={index} className='hover:bg-gray-100 text-center border-b border-gray-200'>
                        <td className='p-2 text-left text-gray-500'>{index + 1}</td>
                        <td className='p-2 text-left text-gray-500'>{repo.SubName}</td>
                        <td className='p-2 text-gray-500'>{repo.P_P_D}</td>
                        <td className='p-2 text-gray-500'>{repo.P_P_D*4}</td>
                        <td className='p-2 text-left text-gray-500'>{repo.T_Name}</td>
                        <td className='p-2 text-left text-gray-500'>{repo.T_Email}</td>
                        <td className='p-2 text-left text-gray-500'>{repo.T_Gender}</td>
                        <td className='p-2 text-left text-gray-500'>{repo.C_Name}</td>
                        <td className='p-2 text-gray-500'>{repo.S_Number}</td>
                    </tr>
                )):(
                    <tr>
                        <td className='text-center items-center p-4 shadow-lg' colSpan={9}>No Data Found From All Tables</td>
                    </tr>
                )}
            </tbody>
        </table>
      </div>
    </div>
  )
}

export default Parent_School_Overview
