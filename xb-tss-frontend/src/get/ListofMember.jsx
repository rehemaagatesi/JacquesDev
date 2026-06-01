import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

const ListofMember = () => {
    const [members, setMembers] = useState([])

    useEffect(() => {
        const fetchedData = async () => {
            try {
                const response = await axios.get("http://localhost:1111/api/member-list")
                setMembers(response.data)
            } catch (error) {
                console.log(error)
            }
        }
        fetchedData()
    }, [])

    const deleteMember = async (MemberId) =>{  
         await axios.delete(`http://localhost:1111/api/delete-member/${MemberId}` , members)
         .then(()=>{
            setMembers((member)=>member.filter((members)=>members._id !==MemberId))
            console.log("Success!")
         })
         .catch((error)=>{
            console.log(error)
         })
    }

    return (
        <div className='min-h-screen bg-blue-900 p-6'>
            <div className='max-w-7xl mx-auto'>
                <div className='bg-white rounded-lg shadow p-4 mb-8  items-center gap-8'>
                    <div>
                        <span className='text-sm text-gray-600 font-medium'>Total Members(Borower):<p className='text-green-700 text-3xl'>{members.length}</p></span>
                        <Link to="/member" className='float-right bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-medium'>Add New Member</Link>
                    </div>
                    </div>
                <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                        <div className='overflow-x-auto'>
                            <table className='w-full'>
                                <thead className='bg-gray-50 border-b border-gray-200'>
                                    <tr>
                                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-700'>No.</th>
                                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-700'>Name</th>
                                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-700'>Email</th>
                                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-700'>Role</th>
                                        <th className='px-6 py-4 text-left text-sm font-semibold text-gray-700'>Phone</th>
                                        <th className='px-6 py-4 text-center text-sm font-semibold text-gray-700'>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {members.map((member, index) => (
                                        <tr key={member._id} className='border-b border-gray-100 hover:bg-gray-50 transition'>
                                            <td className='px-6 py-4 text-sm font-medium text-gray-700'>{index + 1}</td>
                                            <td className='px-6 py-4 text-sm text-gray-900 font-medium'>{member.name}</td>
                                            <td className='px-6 py-4 text-sm text-gray-600'>{member.email}</td>
                                            <td className='px-6 py-4 text-sm'>
                                                <span className='inline-block px-3 py-1 bg-green-100 text-blue-800 rounded-full text-xs font-medium'>
                                                    {member.type}
                                                </span>
                                            </td>
                                            <td className='px-6 py-4 text-sm text-gray-600'>{member.phone}</td>
                                            <td className='px-6 py-4 text-center space-x-3'>
                                                <Link to={`/edit-member/${member._id}`} className='inline-block text-indigo-600 hover:text-indigo-800 hover:underline font-medium text-sm'>
                                                    Edit
                                                </Link>
                                                <button onClick={()=>deleteMember(member._id)} className='inline-block text-red-600 hover:text-red-800 hover:underline font-medium text-sm'>
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                </div>
            </div>
        </div>
    )
}

export default ListofMember
