import React, {  useContext } from 'react'
import AuthProvider, { AuthContext } from '../../context/AuthProvider'

const AllTask = () => {
  const [userData , setUserData] = useContext(AuthContext);
  
  
  
  return (
    <div className='bg-[#1c1c1c] p-5 mt-5 h-90  rounded'>
      <div className='border-red-400 border-2 mb-2 py-2 px-4 flex justify-between rounded'>
        <h2 className='text-lg font-medium  w-1/5 ' >Employee Name</h2>
        <h3 className='text-lg font-medium  w-1/5 '  >New Task</h3>
        <h5 className='text-lg font-medium w-1/5 '  >Active Task</h5>
         <h5 className='text-lg font-medium w-1/5 '  >Completed</h5>
          <h5 className='text-lg font-medium w-1/5 '  >Failed</h5>
      </div>
    
    <div className=' overflow-y-auto'>
      {userData.employees.map((e,idx)=>{
      return   <div key={idx} className='border-emerald-500 border-2 mb-2 py-2 px-4  flex justify-between rounded'>
        <h2 className='text-lg font-medium w-1/5 ' >{e.firstName}</h2>
        <h3 className='text-lg font-medium w-1/5 text-blue-800'  >{e.taskCount.active} </h3>
        <h5 className='text-lg font-medium w-1/5 text-yellow-400'  >{e.taskCount.newTask} </h5>
         <h5 className='text-lg font-medium w-1/5 text-white'  >{e.taskCount.completed} </h5>
         <h5 className='text-lg font-medium w-1/5 text-red-600'  >{e.taskCount.failed } </h5>
      </div>
    })}
    </div>
       
    </div>
  )
}

export default AllTask
