import React , { useState } from 'react' 
function ToDoList(){
  const [task, setTask] = useState(["TASK-A", "TASK-B", "TASK-C"]);
  const [newTask, setnewTask] = useState("");

  function handleInputChange(event){
     setnewTask(event.target.value);

  }
  function addTask(){
      if(newTask.trim() !== ""){
        setTask(t => [...t,newTask])
      setnewTask("");
      }
  }
  function deleleTask(index){
   const updatedTasks = task.filter((_,i)=> i !== index);
    setTask(updatedTasks);
  }
  function moveTaskUp(index){
    if(index > 0){
      const updatedTasks = [...task];
      [updatedTasks[index],updatedTasks[index - 1]] =
       [updatedTasks[index - 1],updatedTasks[index]];
       setTask(updatedTasks)
    }

  }
  function moveTaskDown(index){
    if(index < task.length - 1){
      const updatedTasks = [...task];
      [updatedTasks[index],updatedTasks[index + 1]] =
       [updatedTasks[index + 1],updatedTasks[index]];
       setTask(updatedTasks)
    }
  }

  return(
  <div className= "to-do-list">
   <h1>To-Do-List</h1>
       <div>
         <input
            type = "text"
            placeholder = "Enter a new task..."
            value = {newTask}
            onChange = {handleInputChange}
         />
            <button className='add-button' 
             onClick={addTask}>
              ADD
            </button>
            <ol>
              {task.map((task,index) => 
               <li key={index}>
                <span className='text'>{task}</span>
               <button className='delete-button' 
               onClick={() => deleleTask(index)}>
                DELETE
               </button>
               <button className='move-button' 
               onClick={() => moveTaskUp(index)}>
                UP
               </button>
               <button className='move-button' 
               onClick={() => moveTaskDown(index)}>
                DOWN
               </button>
               
  
               </li>

              )}
            </ol>
            
       </div>

  </div>)

}
export default ToDoList;