import React from 'react'
import AcceptTask from './AcceptTask'
import NewTask from './NewTask'
import CompleteTask from './CompleteTask'
import FailedTask from './FailedTask'

const TaskList = ({data}) => {
    console.log(data.elem)
    
  return (
    <div id='taskList' className=' flex items-center justify-start gap-5 h-[50%] py-5 px-4 w-full flex-nowrap rounded-xl mt-10 overflow-x-auto'>
       {/* <AcceptTask/>
        <NewTask/>
        <FailedTask/>
        <CompleteTask/> */}
        {data.tasks.map((e , idx)=>{
          if(e.active){
            return <AcceptTask key={idx} data={e}/>
          }
          if(e.newTask){
            return <NewTask key={idx} data={e}/>
          }
          if(e.completed){
            return <CompleteTask key={idx} data={e}/>
          }
          if(e.failed){
            return <FailedTask key={idx} data={e}/>
          }
        })}
         
    </div>
  )
}

export default TaskList
