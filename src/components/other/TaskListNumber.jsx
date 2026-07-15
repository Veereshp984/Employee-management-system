import React from 'react'

const TaskListNumber = ({data}) => {
  return (
    <div className='flex mt-10 justify-between gap-5'>
      <div className='rounded-xl w-[35%] py-6 px-5 bg-red-400'>
        <h2 className='text-3xl font-bold'>{data.taskCount.newTask}</h2>
        <h3 className='text-xl font-semibold'>NewTask</h3>
      </div>
      <div className='rounded-xl w-[35%] py-6 px-5 bg-blue-400'>
        <h2 className='text-3xl font-bold'>{data.taskCount.completed}</h2>
        <h3 className='text-xl font-semibold'>Completed</h3>
      </div>
      <div className='rounded-xl w-[35%] py-6 px-5 bg-green-400'>
        <h2 className='text-3xl font-bold'>{data.taskCount.active}</h2>
        <h3 className='text-xl font-semibold'>Active</h3>
      </div>
      <div className='rounded-xl w-[35%] py-6 px-5 bg-yellow-400'>
        <h2 className='text-3xl font-bold'>{data.taskCount.failed}</h2>
        <h3 className='text-xl font-semibold'>Failed</h3>
      </div>
    </div>
  )
}

export default TaskListNumber
