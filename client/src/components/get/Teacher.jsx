import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Teacher = () => {
  const [teacherList, setTeacherList] = useState([])
  useEffect(()=>{
    const fetchData = async()=>{
      try {
        await axios.get('http://localhost:5000/api/teachers', teacherList)
        .then((res)=>{
          setTeacherList(res.data)
          console.log(res)
        })
      } catch (error) {
        console.log(error)
      }
    }
    fetchData()
  },[])
  const deleteTeacher = async(id)=>{
      await axios.delete(`http://localhost:5000/api/teacher/delete/${id}`)
      .then((res)=>{
        setTeacherList((prevTeacher)=>prevTeacher.filter((teacherList)=>teacherList._id !== id))
        console.log("deleted")
        console.log(res)
      })
      .catch((error)=>{
        console.log(error)
      })
  }
  return (
    <div className='bg-white items-center justify-center flex min-h-screen'>
      <div className='space-x-4 w-4xl p-6 bg-gray-100 rounded-lg shadow-md'>
        <Link to='/add-teacher' className='bg-blue-600 p-3 rounded'>Add new Teacher</Link>
        <table className='w-full mt-4'>
          <thead className='bg-green-600'>
            <tr>
              <th className='py-4 px-3 text-left'>N<sup>0</sup></th>
              <th className='py-4 px-3 text-left'>Teacher Name</th>
              <th className='py-4 px-3 text-left'>Teacher Email</th>
              <th className='py-4 px-3 text-left'>Gender</th>
              <th className='py-4 px-3 text-left'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {teacherList.map((teacher , index)=>(
              <tr key={teacher._id} className='border-b border-gray-300 hover:bg-gray-200'>
                <td className='py-4 px-3 text-gray-600 font-medium'>{index + 1}</td>
                <td className='py-4 px-3 text-gray-600 font-medium'>{teacher.taecher_name}</td>
                <td className='py-4 px-3 text-gray-600 font-medium'>{teacher.taecher_email}</td>
                <td className='py-4 px-3 text-gray-600 font-medium'>{teacher.taecher_gender}</td>
                <td className='py-4 px-3 text-gray-600 font-medium'>
                  <div className='gap-4 flex justify-center'>
                  <Link to={`/edit-teacher/${teacher._id}`} className='bg-blue-400 py-3 px-2 rounded hover:underline'>Edit</Link>
                  <button onClick={()=>deleteTeacher(teacher._id)} className='bg-red-500 rounded py-3 px-2 hover:underline'>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
export default Teacher
