import React from 'react'
import { useState } from 'react'
import {useNavigate} from 'react-router-dom'
import axios from 'axios'

const RegistMember = () => {
  const borowers = {
    name: "",
    email: "",
    phone:"",
    type:"",
    BorowerId:''
  };
  const [borower, setBorower] = useState(borowers);
  const [msg , setMsg] = useState("")
  const [msgType , setMsgType] = useState("")
  const navigate = useNavigate();

  const HandleInput = (e) =>{
    const {name, value} = e.target;
    console.log(name, value);
    setBorower({ ...borower, [name]: value});
  };

  const submitForm = async (e) =>{
    e.preventDefault();
    try {
      await axios.post("http://localhost:1111/api/member", borower);
      console.log("Member Created Successfully.");
      setMsg('Successfully')
      setMsgType('y')
      setTimeout(()=>{navigate("/member-list")},3000)
    } catch (error) {
      console.log(error);
      setMsg('Failed!');
      setMsgType('n')
      setTimeout(()=>{window.location.reload();},5000)
    }
  }

  return (
    <div className='flex min-h-screen justify-center items-center bg-blue-400 w-full'>
      <div className='bg-white max-w-md p-8 rounded-lg shadow-lg w-full'>
        <form onSubmit={submitForm}>
          <div className={`p-2 wu-full font-bold ${msgType =='y'?'text-green-600':'text-red-600'}`}>
            {msg}
          </div>
            <h1 className='font-medium  text-sm mb-1'>Regist Borrower</h1>
            <div>
                <label htmlFor="BorowerId" className='block font-bold'>BorowerId</label>
               <input type="text" 
               name='BorowerId'
               onChange={HandleInput}
               className='w-full rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
               required/>
            </div>
            <div>
                <label htmlFor="name" className='block font-bold'>Name</label>
               <input type="text" 
               name='name'
               onChange={HandleInput}
               className='w-full rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
               required/>
            </div>
             <div>
                <label htmlFor="type" className='block font-bold'>Role</label>
               <select name="type"  onChange={HandleInput} className='w-full rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent px-3 py2'>
                <option>select Role</option>
               <option>Trainee</option>
               <option>Trainer</option>
               </select>
            </div>
             <div>
                <label htmlFor="email" className='block font-bold'>Email</label>
               <input type="text" 

               name='email'
               onChange={HandleInput}
               className='w-full rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent px-3 py2'
               required/>
            </div>
             <div>
                <label htmlFor="phone" className='block font-bold'>Phone</label>
               <input type="text" 
               name='phone'
               onChange={HandleInput}
               className='w-full rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent px-3 py2'
               required/>
            </div> 
            <button type='submit' className='bg-blue-300 rounded px-6 py-3 mt-5'>Regist</button>   
        </form>
      </div>
    </div>
  )
}

export default RegistMember
