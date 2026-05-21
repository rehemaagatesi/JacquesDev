import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Subject = () => {
  const navigate  = useNavigate()
   const [subject , setSubject] = useState({
    Subject_Id:'',
    Subject_name:'',
    day:"",
    Date:'',
    Period_Numbers_Per_Day:''
   })

   const HandleInput = (e)=>{
    const {name , value} = e.target;
    console.log(name , value)
    setSubject({...subject , [name]:value})
   }

   const FormSubmit = async(e)=>{
    e.preventDefault();
    try {
        const res = await axios.post('http://localhost:5000/api/addsubject' , subject)
        console.log("Added To list",res)
        navigate("/available-subject")
    } catch (error) {
        console.log(error)
    }
   }
  return (
    <div className='bg-gray-200 min-h-screen items-center justify-center flex'>
        <div className='bg-white p-4 w-xl shadow-lg rounded-lg'>
      <form onSubmit={FormSubmit}>
        <h1 className='text-green-600 text-center text-xl uppercase'>Add New Subject</h1>
        <div>
        <label htmlFor="Subject_Id" className='block text-gray-700 font-medium mb-2'>Subject</label>
        <input type="text" 
        name='Subject_Id'
        onChange={HandleInput}
        placeholder='Subject_Id'
        className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full'
        />
        </div>
        <div>
        <label htmlFor="Subject_name" className='block text-gray-700 font-medium mb-2'>Name</label>
        <input type="text" 
        name='Subject_name'
        onChange={HandleInput}
        placeholder='Subject_name'
        className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full'
        />
        </div>
        <div>
        <label htmlFor="day" className='block text-gray-700 font-medium mb-2'>Day</label>
        <select 
        name='day'
        value={subject.day}
        onChange={HandleInput}
        className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full'
        >
          <option value="">Select a day</option>
          <option value="Monday">Monday</option>
          <option value="Tuesday">Tuesday</option>
          <option value="Wednesday">Wednesday</option>
          <option value="Thursday">Thursday</option>
          <option value="Friday">Friday</option>
          <option value="Saturday">Saturday</option>
          <option value="Sunday">Sunday</option>
        </select>
        </div>
        <div>
        <label htmlFor="Date" className='block text-gray-700 font-medium mb-2'>Date</label>
        <input type="Date" 
        name='Date'
        placeholder='Date'
        onChange={HandleInput}
        className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full'
        />
        </div>
        <div>
        <label htmlFor="Period_Numbers_Per_Day" className='block text-gray-700 font-medium mb-2'>Period</label>
        <input type="text" 
        name='Period_Numbers_Per_Day'
        onChange={HandleInput}
        placeholder='Period_Numbers_Per_Day'
        className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full'
        />
        </div>
        <button type="submit" className='bg-blue-500 p-2 mt-3 w-full rounded-sm shadow-md'>Add subject</button>
      </form>
      </div>
    </div>
  )
}

export default Subject