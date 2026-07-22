import React from 'react'
import './Header.css'
import useStore from '../store/data';
const Header = () => {
  const {inprogressTasks} = useStore();
  
  return (
    <div id="Header">
        <div className="project-name">
            <h1>Task Manager App</h1>
        </div>
        <div className="inprogress-task">
            <h2>In Progress Tasks : {inprogressTasks()}</h2>
        </div>
    </div>
  )
}

export default Header