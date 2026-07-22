import React from 'react'
import {useMemo } from 'react'
const ChildComponent = React.memo(
  (props) => {

    console.log("child componenet render")
  return (
    <>
      <button onClick={props.onClick}>
        {props.buttonName}
      </button>
    </>
  )
})

export default ChildComponent;