import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';

const UpdateClass = () => {
    const navigate = useNavigate()
    const { id } = useParams();
    const [classes , setClasses] = useState({
        Class_Name:'',
        Students_Number:'',
        taecher_id:'',
        Subject_Id:''
    })
    const InputHandler = (e)=>{
        const {name , value} = e.target;
        console.log(name , value);
        setClasses({...classes , [name]:value})

    }

    const HandleSubmit = async(e)=>{
            e.preventDefault();
        try {
            const result = await axios.put(`http://localhost:5000/api/classes/update/${id}` , classes)
            console.log("added to class-list")
            navigate('/class-room')
            console.log(result)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        const fetchData = async()=>{
        try {
           const res =  await axios.get(`http://localhost:5000/api/class/${id}`)
            setClasses(res.data)
        } catch (error) {
            console.log(error)
        }
    }
    fetchData()
    },[id])
  return (
    <div className='min-h-screen bg-blue-600 flex items-center justify-center'>
      <div className='bg-white w-xl rounded-lg shadow-lg p-8'>
        <form onSubmit={HandleSubmit}>
        <h1 className='text-center text-green-600 text-xl'>Update Class</h1>
        <div>
            <label htmlFor="Class_Name" className='block text-gray-700 font-medium mb-2'>Class_Name</label>
            <input type="text" 
            name='Class_Name' 
            value={classes.Class_Name}
            placeholder='Class_Name' 
            onChange={InputHandler}
            className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full' required/>
        </div>
        <div>
            <label htmlFor="Students_Number" className='block text-gray-700 font-medium mb-2'>Students_Number</label>
            <input type="text" 
            name='Students_Number' 
            value={classes.Students_Number}
            placeholder='Students_Number' 
            onChange={InputHandler}
            className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full' required/>
        </div>
        <div>
            <label htmlFor="taecher_id" className='block text-gray-700 font-medium mb-2'>taecher_id</label>
            <input type="text" 
            name='taecher_id' 
            placeholder='taecher_id'
            value={classes.taecher_id} 
            onChange={InputHandler}
            className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full' required/>
        </div>
        <div>
            <label htmlFor="Subject_Id" className='block text-gray-700 font-medium mb-2'>Subject_Id</label>
            <input type="text" 
            name='Subject_Id' 
            value={classes.Subject_Id}
            placeholder='Subject_Id' 
            onChange={InputHandler}
            className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full' required/>
        </div>
        <button type="submit" className='bg-blue-500 p-2 mt-3 w-full rounded-sm shadow-md'>Edit Class</button>
        </form>
      </div>
    </div>
  )
}

export default UpdateClass
