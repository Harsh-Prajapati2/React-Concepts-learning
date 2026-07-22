import { useState,useContext } from 'react'
import { Child1 } from './component/Child1.jsx';
import {ThemeContext} from './context/ThemeContext.jsx';
import './App.css'

function App() {
  // const [count, setCount] = useState(0)
  const [theme,setTheme] = useState('light');

  return (
    <>
      <ThemeContext.Provider value={{theme,setTheme}}>
        <Child1/>
      </ThemeContext.Provider>

    </>
  )
}

export default App
