import React, { useState } from 'react'

const Radio = () => {
    const[data,setData]=useState("male")



function handleInput(e){
    setData(e.target.value)
    console.log(e.target.value);
    
}

    function handle(e){
        e.preventDefault()
        console.log(data);
        
    }
  return (
    <div>
      <form onSubmit={handle}>
        <label >
            <input type="radio" name="gender" id="male" value="male" onChange={handleInput}   checked={data=="male"} /> male
        </label>
         <label >
            <input type="radio" name="gender" id="female" value="female" onChange={handleInput} checked={data=="female"} /> female
        </label>
         <label >
            <input type="radio" name="gender" id="other" value="other" onChange={handleInput}   checked={data=="other"}/>  other
        </label>
      </form>
    </div>
  )
}

export default Radio
