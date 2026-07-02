import React from 'react'
import usehook from './costumehook'

const Control = () => {
    let {a,b}=usehook()
    console.log(b(1,2));
    
  return (
    <div>
      

    </div>
  )
}

export default Control
