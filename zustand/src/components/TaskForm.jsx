import {React,useState} from 'react'
import './TaskForm.css'
import useStore from '../store/data';


const TaskForm = () => {
  const [taskInput,setTaskInput] = useState('');
  
  const {id,addTask} = useStore();
  const handleAddTask = () => {
    if(taskInput.trim() !== ''){
      addTask({
        id : id + 1,
        description : taskInput,
        status : 'todo',
      });
      setTaskInput('');
    }
  }
  
  const task = useStore((state) => (state.tasks));
  return (
    <div id="taskform">
        <div className="task-input">
            <label htmlFor="task"/>
            <input 
            type="text" 
            name="task" 
            id="task" 
            placeholder="Add a new Task Description" 
            value={taskInput}
            onChange={(e) => setTaskInput(e.target.value)}
            />
            <button type="submit" id="add-task" onClick={handleAddTask}>Add Task</button>
        </div>
    </div>
  )
}

export default TaskForm