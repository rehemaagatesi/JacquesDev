import axios from 'axios'
import React, { useEffect } from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

const ListofSupplier = () => {
    const [supplier , setSupplier] = useState([])

    useEffect(() =>{
        const fetchedDta = async()=>{
            try {
              await axios.get("http://localhost:1111/api/suppliers-list" , supplier) 
              .then((res)=>{
                setSupplier(res.data)
                console.log(res)
              }) 
              .catch((error)=>{
                console.log({msg:"Error While Fetching Data:", error})
              })
            } catch (error) {
                console.log(error)
            }
        }
        fetchedDta();
    },[])

      const HandleDeleteSupplier = async(suppId) =>{
    axios.delete(`http://localhost:1111/api/delete/supplier/${suppId}`)
    .then(()=>{
        setSupplier((prevSupp)=>prevSupp.filter((supplier)=>supplier._id !==suppId))
        console.log("Deleted Successfuly!")
    })
    .catch((error)=>{
        console.log(error)
    })
  }
  return (
    <div className='flex min-h-screen bg-gray-50 justify-center items-start p-4'>
        <div className='bg-white w-full max-w-6xl shadow-lg rounded-lg p-6'>
             <div className='flex justify-between items-center mb-4'>
                 <h1 className='text-2xl font-bold text-gray-800'>Supplier List</h1>
                 <div className='text-sm text-gray-600'>
                     Total: {supplier.length} <Link to='/supplier' className='text-blue-600 hover:text-blue-800 ml-4'>Add New Supplier</Link>
                 </div>
             </div>
             <div className='overflow-x-auto'>
                 <table className='w-full table-auto border-collapse'>
                    <thead className='bg-green-200 text-gray-700'>
                        <tr>
                            <th className='px-4 py-3 text-center'>No.</th>
                            <th className='px-4 py-3 text-center'>Name</th>
                            <th className='px-4 py-3 text-center'>Email</th>
                            <th className='px-4 py-3 text-center'>Phone</th>
                            <th className='px-4 py-3 text-center'>Address</th>
                            <th colSpan={2} className='px-4 py-3 text-center'>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {supplier.map((suppliers , index)=>(
                            <tr key={suppliers._id} className='border-b border-gray-200 hover:bg-gray-50 transition-colors'>
                                <td className='px-4 py-3 text-center'>{index + 1}</td>
                                <td className='px-4 py-3 text-center font-medium'>{suppliers.name}</td>
                                <td className='px-4 py-3 text-center'>{suppliers.email}</td>
                                <td className='px-4 py-3 text-center'>{suppliers.phone}</td>
                                <td className='px-4 py-3 text-center'>{suppliers.address}</td>
                                <td className='px-4 py-3 text-center'>
                                    <Link to={`/edit-supplier/${suppliers._id}`} className='bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition-colors'>Edit</Link>
                                </td>
                                <td className='px-4 py-3 text-center'>
                                    <button onClick={()=>HandleDeleteSupplier(suppliers._id)} className='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-colors'>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                 </table>
             </div>
        </div>
    </div>
  )
}

export default ListofSupplier
