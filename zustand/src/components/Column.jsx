import React from 'react'
import './Column.css'
import Card from './Card';
import useStore from '../store/data';

const Column = () => {
  const todoTasks = [];
  const inProgressTasks = [];
  const doneTasks = [];
  
  const {tasks} = useStore();

  return (
    <div id="Column">
        
        <Card className="todo" heading="To Do" buttonName="Move to In Progress" tasks={tasks.filter(task=>task.status === 'todo')}/>
        <Card className="inprogress" heading="In Progress" buttonName="Move to Done" tasks={tasks.filter(task=>task.status === 'inprogress')}/>
        <Card className="done" heading="Done" buttonName="" tasks={tasks.filter(task=>task.status === 'done')}/>
    </div>
  )
}

export default Column