import { input } from 'framer-motion/client'
import React, { useState } from 'react'

const Checkbox = () => {
    const[input,setInput]=useState(false)

function inputHandle(e){
    setInput(e.target.checked)
}
    function handle(e){
        e.preventDefault()
        console.log(input);
        
    }
  return (
    <div>
    <form onSubmit={handle}>


          <input type="checkbox" name="term" id="term"  checked={input} onChange={inputHandle} /> Terms and condition
<button>submit</button>
    </form>
    </div>
  )
}

export default Checkbox
