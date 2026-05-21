import axios, { Axios } from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Class = () => {
    const navigate = useNavigate()
    const [teach , setTeach] = useState([])
    const [sub , setSub] = useState([])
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
            const result = await axios.post('http://localhost:5000/api/addclass' , classes)
            console.log("added to class-list")
            navigate('/class-room')
            console.log(result)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(()=>{
        const teaData = async()=>{
            try {
                await axios.get('http://localhost:5000/api/teachers', teach)
                .then((res)=>{
                    setTeach(res.data)
                })
            } catch (error) {
                console.log(error)
            }
        }
        teaData()
    },[])

    useEffect(()=>{
        const subData = async()=>{
            try {
                await axios.get('http://localhost:5000/api/subjects', sub)
                .then((res)=>{
                 setSub(res.data)
                }) 
            } catch (error) {
                console.log(error)
            }
        }
        subData()
    },[])
  return (
    <div className='min-h-screen bg-blue-600 flex items-center justify-center'>
      <div className='bg-white w-xl rounded-lg shadow-lg p-8'>
        <form onSubmit={HandleSubmit}>
        <h1 className='text-center text-green-600 text-xl'>Add Class</h1>
        <div>
            <label htmlFor="Class_id" className='block text-gray-700 font-medium mb-2'>Class_id</label>
            <input type="text" 
            name='Class_id' 
            placeholder='Class_id' 
            onChange={InputHandler}
            className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full' required/>
        </div>
        <div>
            <label htmlFor="Class_Name" className='block text-gray-700 font-medium mb-2'>Class_Name</label>
            <input type="text" 
            name='Class_Name' 
            placeholder='Class_Name' 
            onChange={InputHandler}
            className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full' required/>
        </div>
        <div>
            <label htmlFor="Students_Number" className='block text-gray-700 font-medium mb-2'>Students_Number</label>
            <input type="text" 
            name='Students_Number' 
            placeholder='Students_Number' 
            onChange={InputHandler}
            className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full' required/>
        </div>
        <div>
            <label htmlFor="taecher_id" className='block text-gray-700 font-medium mb-2'>taecher_id</label>
            <select
            name='taecher_id' 
            onChange={InputHandler}
            className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full' required>
                <option value="">select Teacher</option>
                {teach.map((pro , index)=>(
                    <option value={pro._id} key={pro._id}>
                    <option value="">{index + 1}-{pro.taecher_id}-{pro.taecher_name}</option>
                    </option>
                ))}
            </select>
        </div>
        <div>
            <label htmlFor="Subject_Id" className='block text-gray-700 font-medium mb-2'>Subject_Id</label>
            <select
            name='Subject_Id' 
            placeholder='Subject_Id' 
            onChange={InputHandler}
            className='p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:border-green-300 w-full' required>
                <option value="">select Subject</option>
                {sub.map((subj , index)=>(
                    <option value={subj._id} key={subj._id}>
                        <option value="Subject_Id"> {subj.Subject_Id}</option>
                    </option>
                ))}
            </select>
        </div>
        <button type="submit" className='bg-blue-500 p-2 mt-3 w-full rounded-sm shadow-md'>Add Class</button>
        </form>
      </div>
    </div>
  )
}

export default Class
