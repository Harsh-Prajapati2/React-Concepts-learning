import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  const handleSubmit = (e) => {
    console.log("Form Submitted.")
    e.preventDefault();
  }
  return (
    <>
      <form onSubmit={handleSubmit}>
          <input 
              type="text"
              onChange={(e)=>console.log("Typing",e.target.value)}
              onFocus={()=>console.log("Input selected.")}
              onBlur={()=>console.log("Input Unselected.")}
            />
            <button onClick={handleSubmit}>Submit</button>
      </form>    

      <div onClick={()=>console.log("div clicked")}>
        <h2>Title</h2>
        <button onClick={(e)=>{
          console.log("button clicked.")
          e.stopPropagation();
        }}>
        Delete
        </button>  

      </div>
    </>
  )
}

export default App
