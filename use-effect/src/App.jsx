import { useState,useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  const [count,setCount] = useState(0);
  const [y,setY] = useState(0);
  // const increment = () =>{
  //   setCount(count+1);
  // }

  // const decrement = () =>{
  //   setCount(count-1);
  // }

  // no array dependency means it run re render every time when any value changes 
  useEffect(()=>{
    console.log("mount and re render every time when anything chage.")
    console.log(`Count is :${count}`);
    console.log(`Y is :${y}`);
  })

  // empty array dependency means it will render(run) only one time when mount 
  // useEffect(()=>{
  //   console.log("Called only one time when mount.")
  //   console.log(`Count is :${count}`);
  //   console.log(`Y is :${y}`);
  // },[])

  // array with dependency means it will re render every time when count and y value change
  // useEffect(()=>{
  //   console.log("Count change so this is called.")
  //   console.log(`Count is :${count}`);
  //   console.log(`Y is :${y}`);
  // },[count,y])

  return (
    <>
      <div className="container">
        <div className="card1">
          <h2>Count is : {count}</h2>  
          <button onClick={()=>setCount(count => count +1)}>Add +1</button>
          <button onClick={()=>setCount(count => count -1)}>Remove -1</button>
        </div> 
        <div className="card2">
          <h2>Y is : {y}</h2>  
          <button onClick={()=>setY(count => count +1)}>Add +1</button>
          <button onClick={()=>setY(count => count -1)}>Remove -1</button>
        </div> 
      </div>
          
    </>
  )
}

export default App
