import React, { useState } from 'react'

const Multiplecheckbox = () => {
const [store,setStore]=useState([])


    function handleCheck(e){
if(e.target.checked){
    setStore([...store,e.target.value])
}
else{
    setStore(store.filter((item)=>item!=e.target.value))
}
    }

    function submit(e){
        e.preventDefault()
console.log(store);

    }
  return (
    <div>
      <form onSubmit={submit}> 

        <label > Skills :</label>
        <input type="checkbox"  value="HTML"    onChange={handleCheck}/>HTML
           <input type="checkbox"  value="CSS"   onChange={handleCheck}/>CSS
              <input type="checkbox"  value="JS" onChange={handleCheck}/>JS
              <button>submit</button>
      </form>
    </div>
  )
}

export default Multiplecheckbox
