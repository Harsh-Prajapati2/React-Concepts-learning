import { useState } from 'react'
import './App.css'
import Header from './components/Header'
import TaskForm from './components/TaskForm'
import Column from './components/Column'
import useStore from './store/data';
function App() {
  
  const store = useStore();
  // console.log(store);
  return (
    <>
      <Header/>
      <TaskForm/>
      <Column/>
    </>
  )
}

export default App
