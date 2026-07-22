import { useState } from 'react'
import './App.css'
import {AtmMachine} from './component/AtmMachine.jsx';
function App() {

  return (
    <>
      <div className='heading'>
        <h1>Hello, We are Learning useReducer</h1>
        <AtmMachine/>
      </div>
    </>
  )
}

export default App
