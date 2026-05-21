import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Teachers = () => {
    const [subjects , setSubjects] = useState([])
    const [teachers , setTeachers] = useState({
        taecher_id:'',
        taecher_name:'',
        taecher_email:'',
        taecher_gender:'',
        Subject_Id:''
    })

    const HandleInput = (e)=>{
        const {name , value} = e.target;
        console.log(name , value)
        setTeachers({...teachers , [name]:value})
       }
    
    const FormSubmit = async(e)=>{
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/addteacher' , teachers)
            console.log("Added To list",res)
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=>{
        const fetchData = async()=>{
                await axios.get('http://localhost:5000/api/subjects')
                .then((res)=>{
                    setSubjects(res.data)
                    console.log(res)
                })
                .catch((error)=>{
                    console.log(error)
                })
            }
                fetchData()
    },[])


  return (
    <div className='bg-gray-200 min-h-screen items-center justify-center flex'>
      <div className='bg-white p-4 w-xl shadow-lg rounded-lg'>
        <form onSubmit={FormSubmit}>
            <div>
            <h1 className='text-xl font-bold mb-4'>Add New Teacher</h1>
                <label htmlFor="Subject_Id" className='block text-gray-700 font-medium mb-2'>Subject ID</label>
                <select 
                name='Subject_Id'
                value={teachers.Subject_Id}
                onChange={HandleInput}
                className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full'>
                    <option value="">Select Subject</option>
                    {subjects.map((subject) => (
                        <option key={subject._id} value={subject._id}>
                            {subject.Subject_Id} - {subject.Subject_name}
                        </option>
                    ))}
                </select>
            </div>
            <div>
                <label htmlFor="taecher_id" className='block text-gray-700 font-medium mb-2'>Teacher ID</label>
                <input type="text" 
                name='taecher_id'
                value={teachers.taecher_id}
                onChange={HandleInput}
                className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full'/>
            </div>
            <div>
                <label htmlFor="taecher_name" className='block text-gray-700 font-medium mb-2'>Teacher Name</label>
                <input type="text" 
                name='taecher_name'
                value={teachers.taecher_name}
                onChange={HandleInput}
                className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full'/>
            </div>
            <div>
                <label htmlFor="taecher_email" className='block text-gray-700 font-medium mb-2'>Teacher Email</label>
                <input type="email" 
                name='taecher_email'
                value={teachers.taecher_email}
                onChange={HandleInput}
                className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full'/>
            </div>
            <div>
                <label htmlFor="taecher_gender" className='block text-gray-700 font-medium mb-2'>Teacher Gender</label>
                <select 
                name='taecher_gender'
                value={teachers.taecher_gender}  
                onChange={HandleInput}
                className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full'>
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select>
            </div>
            <button type="submit" className='bg-blue-500 p-2 mt-3 w-full rounded-sm shadow-md'>Add Teacher</button>
        </form>
      </div>
    </div>
  )
}

export default Teachers
