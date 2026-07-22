import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  function handleClick(){
    setCount(count+1);
  }
  return (
    <>
      <div>
        Count is : {count}
      </div>
      <br />
      <button onClick={handleClick}>
        Increment
      </button>
    </>
  )
}

export default App
