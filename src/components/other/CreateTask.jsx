import React, { useContext, useState } from "react";
import NewTask from "../TaskList/NewTask";
import { AuthContext } from "../../context/AuthProvider";


const CreateTask = () => {

  const [userData , setUserData] = useContext(AuthContext);

  const [task, setTask] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [date, setDate] = useState("");
  const [assignTo, setAssignTo] = useState("");
  const [category, setCategory] = useState("");

  const [taskk, setTaskk] = useState({})
  const submitHandler = (e) => {
    e.preventDefault();
    setTaskk({task,taskDescription,date,category , active:false ,newTask:true , failed: false, completed : false});
    const newTask = {
  task,
  taskDescription,
  date,
  category,
  active: false,
  newTask: true,
  failed: false,
  completed: false,
};
    
    const data = userData.employees
   
    
    data.forEach((e)=>{
      if(assignTo == e.firstName){
      e.tasks.push(newTask);
      e.taskCount.newTask = e.taskCount.newTask+1
      }
      
    })
    setUserData({ ...userData, employees: data })
   console.log(data);
   
    
    setTask("");
    setCategory("");
    setDate("");
    setTaskDescription("");
    setAssignTo("");
  };
  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
          console.log(task);
          console.log(taskDescription);
          console.log(date);
          console.log(assignTo);
          console.log(category);
        }}
        className="flex flex-wrap w-full mt-4 py-4 px-3 rounded bg-[#1c1c1c] items-start justify-between "
      >
        <div className=" w-1/2">
          <div className="mt-2">
            <h3>Task Title</h3>
            <input
              value={task}
              onChange={(e) => {
                setTask(e.target.value);
              }}
              className=" text-sm border-2 rounded mt-2 px-30 py-1 placeholder:text-white"
              type="text"
              placeholder=" Make a UI design"
            />
          </div>
          <div className="mt-2">
            <h3>Date</h3>
            <input
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
              }}
              className="text-sm border-2 rounded mt-1 px-35 py-1 placeholder:text-white"
              type="date"
            />
          </div>
          <div className="mt-2">
            <h3>Assign To</h3>
            <input
              value={assignTo}
              onChange={(e) => {
                setAssignTo(e.target.value);
              }}
              className="text-sm border-2 rounded mt-1 px-30 py-1 placeholder:text-white"
              type="text"
              placeholder="Assign name"
            />
          </div>
          <div className="mt-2 mb-3">
            <h3>Category</h3>
            <input
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
              }}
              className="text-sm border-2 rounded mt-1 px-30 py-1 placeholder:text-white"
              type="text"
              placeholder="Design, dev , etc"
            />
          </div>
        </div>
        <div className="w-1/2 flex flex-col ">
          <h3>Description</h3>
          <textarea
            value={taskDescription}
            onChange={(e) => {
              setTaskDescription(e.target.value);
            }}
            className="border rounded mt-2 placeholder:text-white font-medium"
            name=""
            id=""
            cols="30"
            rows="8"
          ></textarea>
          <button className="bg-emerald-400 mt-2 rounded py-2">
            Create Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateTask;
