import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const Available_Subject = () => {
    const [subjectList, setSubjectList] = useState([])
    const {id} = useParams()
    
    useEffect(() => {
        const fetchData = async () => {
            try {
                await axios.get('http://localhost:5000/api/subjects')
                    .then((res) => {
                        setSubjectList(res.data)
                        console.log(res)
                    })
                    .catch((error) => {
                        console.log(error)
                    })
            } catch (error) {
                console.log(error)
            }
        }
        fetchData()
    }, [])
     const deleteSubject = async(SubId) =>{
            await axios.delete(`http://localhost:5000/api/subject/delete/${SubId}`)
            .then((res)=>{
                setSubjectList((prevSub)=>prevSub.filter((subjectList)=>subjectList._id !== SubId))
                console.log("deleted")
            })
            .catch((error)=>{
                console.log(error)
            })
         
     }
    return (
        <div className='bg-gray-50 min-h-screen p-6'>
            <div className='max-w-7xl mx-auto'>
                {/* Subjects Table */}
                <div className='bg-white rounded-lg shadow-md overflow-hidden'>
                    <div className='overflow-x-auto'>
                        <Link to="/new-subject" className='bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-md shadow-md transition-colors duration-200 mb-4 inline-block z-80 relative'>
                            Add new Subject
                        </Link>
                        <table className='w-full'>
                            <thead className='bg-gradient-to-r from-green-500 to-green-600'>
                                <tr>
                                    <th className='px-6 py-4 text-left text-white font-semibold'>#</th>
                                    <th className='px-6 py-4 text-left text-white font-semibold'>Subject Name</th>
                                    <th className='px-6 py-4 text-left text-white font-semibold'>Day</th>
                                    <th className='px-6 py-4 text-left text-white font-semibold'>Date</th>
                                    <th className='px-6 py-4 text-left text-white font-semibold'>Periods Per Day</th>
                                    <th className='px-6 py-4 text-left text-white font-semibold'>Monthly Periods</th>
                                    <th className='px-6 py-4 text-center text-white font-semibold'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='divide-y divide-gray-200'>
                                {subjectList.length > 0 ? (
                                    subjectList.map((subList, index) => (
                                        <tr key={subList._id} className='hover:bg-gray-50 transition-colors duration-200'>
                                            <td className='px-6 py-4 text-gray-700 font-medium'>{index + 1}</td>
                                            <td className='px-6 py-4 text-gray-700 font-medium'>{subList.Subject_name}</td>
                                            <td className='px-6 py-4 text-gray-600'>{subList.day}</td>
                                            <td className='px-6 py-4 text-gray-600'>{subList.Date}</td>
                                            <td className='px-6 py-4'>
                                                <span className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-semibold'>
                                                    {subList.Period_Numbers_Per_Day}
                                                </span>
                                            </td>
                                            <td className='px-6 py-4'>
                                                <span className='bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold'>
                                                    {subList.Period_Numbers_Per_Day*4 || 0}
                                                </span>
                                            </td>
                                            <td className='px-6 py-4'>
                                                <div className='flex justify-center gap-2'>
                                                    <button className='bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded transition duration-200 text-sm font-semibold'>
                                                        View
                                                    </button>
                                                    <Link to={`/edit-subject/${subList._id}`} className='bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded transition duration-200 text-sm font-semibold'>
                                                        Edit
                                                    </Link>
                                                    <button onClick={()=>deleteSubject(subList._id)} className='bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded transition duration-200 text-sm font-semibold'>
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan='6' className='px-6 py-8 text-center text-gray-500'>
                                            <p className='text-lg'>No subjects found</p>
                                            <Link to="/new-subject" className='text-green-500 hover:text-green-600 font-semibold mt-2 inline-block'>
                                                Create your first subject →
                                            </Link>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Available_Subject
