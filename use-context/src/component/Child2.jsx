import React from 'react'
// import '../App.css'
// import './child2.css';
import { ThemeContext } from '../context/ThemeContext';
import {useContext} from 'react';
export const Child2 = () => {
    const {theme,setTheme} = useContext(ThemeContext);
    console.log(theme);
    function handleThemeChange(theme) {
        setTheme(theme === 'light' ? 'dark' : 'light');
        console.log("this function is run. /n the button is not clicked but when rendering the data then on button we passed onClick={handleThemeChange(theme) so in this condition when a button render then automticaly called.")
        console.log("so we have to use ()=> handleThemeChange(theme) in on button click so it never trigger with out clicking on it." );
    }
  return (
    <>
        <div className="container">
            <div className={`themeBox-${theme}`}>
            <h1>{theme}</h1>
            {/* {console.log(theme)} */}
            <button onClick={()=>handleThemeChange(theme)}>Change Theme</button>
            </div>
        </div>
        
    </>
    
  )
}
