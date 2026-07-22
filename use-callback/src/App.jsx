import { useCallback, useState } from 'react'
import './App.css'
import ChildComponent from './components/ChildComponent'

function App() {
  const [count, setCount] = useState(0)
  // function handleClick () {
  //   setCount(count+1);
  // }
  const handleClick = useCallback(()=>{
    setCount(count+1)
  },[count])
  return (
    <>
      <div className='counter'>
        <h1>Count is :{count}</h1>
        <button onClick={handleClick}>Increment</button>
      </div>
      <div>
        <ChildComponent buttonName="click me" onClick={handleClick}/>
      </div>
    </>
  )
}

export default App
