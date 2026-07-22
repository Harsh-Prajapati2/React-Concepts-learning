import React from 'react'
import './Column.css'
import useStore from '../store/data';

const Card = (props) => {
    const tasks = props.tasks || [];
    const {changeTaskStatus,deleteTask} = useStore();

  return (

    <>
        <div className={`${props.className} task-card`}>
            <h3>{props.heading}</h3>

            {tasks.filter(task => task.status === props.className).map((task) => {
                return (
                    <div key={task.id} className="tasks">
                        <div className="task-heading">{task.description}</div>
                        <div className="task-button">
                            <button className={`${props.className}-button`} onClick={()=> changeTaskStatus(task.id,task.status)}>{props.buttonName}</button>
                            <button className='delete-button' onClick={()=> deleteTask(task.id)}>Delete</button>
                        </div>
                    </div>
                );
            })}
        </div>
    </>
  )
}   

export default Card