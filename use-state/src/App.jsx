import { useState } from 'react'
import './App.css'

function App() {

  // // let count = 0;
  // let [count,setCount] = useState(0);
  // const addValue = () =>{
  //   if(count < 20){
  //     count++;
  //     setCount(count);
  //     console.log("add value " , count);
  //   }else {
  //     console.log("Count is 20");
  //   }
  // }

  // const removeValue = () =>{
  //   if(count > 0){
  //     count--;
  //     setCount(count);
  //     console.log("remove value ",count);
  //   }
  // }



  // const [count,setCount] = useState(0);
  // const updateStuff = () => {
  //   setCount(count+1);
  //   console.log(count);
  //   setCount(count+2);
  //   console.log(count);
  //   setCount(count+3); // React batches these. The component re-renders ONCE with count = 3.
  //   console.log(count); // Warning: This will still log the OLD value!
  // };


  const [count,setCount] = useState(0);
  const updateStuff = () => {
    setCount(prevCount => prevCount+1);
    console.log(count);
    setCount(prevCount => prevCount+1);
    console.log(count);
    setCount(prevCount => prevCount+1);
    console.log(count);
  }
  return (
    <>
      <h1>Hello Harsh, This is a Counter. </h1>
      <h2>Counter Value : {count}</h2>
      <button onClick={updateStuff}>Update Stuff</button>
      {/* <button onClick={addValue}>Add Value</button>
      <button onClick={removeValue}>Remove Value</button> */}
    </>
  )
}

export default App
