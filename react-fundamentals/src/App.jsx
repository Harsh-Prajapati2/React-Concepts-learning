import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

// child components
function Greeting(props){
    return <h1>Hello {props.name}! , You are {props.age} years old.</h1>
}

function Card({children}){
    return (
        <div className="card">
          {children}
        </div>
    )
}
function App() {
  const [count, setCount] = useState(0)
  const employee = ["Alice",'Bob','Charlie'];


  return (
    <>
      <ul>
        {employee.map((name) =>
          (<li className="name">{name}</li>)
        )}  
      </ul>


      <Greeting name="Alice" age={25}/>
      <Greeting name="Harsh" age={21}/>

      <Card>
        <div >Name : Harsh</div>
        <div>Age : 21</div>
        <div>Date of birth: 02-jan-2005</div>
      </Card>
      <Card>
        <div >Name : Harsh1</div>
        <div>Age : 21</div>
        <div>Date of birth: 02-jan-2005</div>
      </Card>
      <Card>
        <div className='card3'>Name : Harsh2</div>
        <div>Age : 21</div>
        <div>Date of birth: 02-jan-2005</div>
      </Card>
    </>
  )
}

export default App
