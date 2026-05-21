import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const ClassRoom = () => {
    const [room , setRoom] = useState([])
    useEffect(()=>{
        const fetchData = async()=>{
        try {
           const result = await axios.get('http://localhost:5000/api/classes',room)
            setRoom(result.data)
        } catch (error) {
           console.log(error) 
        }
    }
    fetchData()
    },[])

    const deleteClass = async(id)=>{
        try {
            await axios.delete(`http://localhost:5000/api/class/delete/${id}`)
                setRoom(room.filter((rooms)=>rooms._id !== id))
        } catch (error) {
            console.log(error)
        }
    }
  return (
    <div className='flex min-h-screen items-center justify-center p-8'>
      <div className='w-5xl shadow-lg rounded'>
        <Link to='/new-class' className='p-3 bg-green-500 rounded-lg text-white'>Add New Class</Link>
        <table className='w-full mt-4'>
            <thead className='bg-green-600 w-full'>
                <tr>
                    <th className='p-3 text-medium text-white'>N<sup>0</sup></th>
                    <th className='p-3 text-medium text-white'>Class_Name</th>
                    <th className='p-3 text-medium text-white'>Student N<sup>0</sup></th>
                    <th className='p-3 text-medium text-white'>Action</th>
                </tr>
            </thead>
                 <tbody>
                    {
                      room.length > 0 ? room.map((rooms , index)=>(
                        <tr key={rooms._id} className='border border-gray-200 hover:bg-gray-100'>
                            <td className='p-3 text-center'>{index + 1}</td>
                            <td className='p-3 text-center'>{rooms.Class_Name}</td>
                            <td className='p-3 text-center'>{rooms.Students_Number}</td>
                            <td className='p-3 text-center'>
                                <Link to={`/edit-class/${rooms._id}`} className='text-blue-500 hover:text-blue-700 bg-green-500 hover:bg-green-600 text-white p-3 rounded'>Edit</Link>
                                <button onClick={()=>deleteClass(rooms._id)} className='ml-2 text-red-500 hover:text-red-700 bg-red-500 hover:bg-red-600 text-white p-3 rounded'>Delete</button>
                            </td>
                        </tr>
                      )) : (
                        <tr>
                            <td className='p-3 text-center' colSpan="4">
                                No classes found.<Link to='/new-class'>Add Class</Link>
                            </td>
                        </tr>
                      )
                    }
                 </tbody>
        </table>
      </div>
    </div>
  )
}

export default ClassRoom
