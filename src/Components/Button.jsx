import React from 'react'

function Button(props) {
  return (
   <button className={props.class}
   onClick={props.Click}>{props.content}</button>
  )
}

export default Button
