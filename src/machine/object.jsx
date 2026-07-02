// import { object } from 'framer-motion/client'
import React, { useState } from 'react'

const Object = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
    education: "",
    graduationyear: "",
    gender: "",
    skills: [],
    dob: "",
    age: "",
    college: ""

  })
const{name,email,password,education,graduationyear,gender,skills,dob,age,college}=data

  function inputHandle(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value
    })
  }

// handle checkbox
function handleCheckbox(e){
  if(e.target.checked){
    setData({
      ...data,
      skills:[...skills,e.target.name]
    })
  } else {
    setData({
      ...data,
      skills: data.skills.filter(skill => skill !== e.target.name)
    })
  }
}


  function handle(e) {
    e.preventDefault()
    console.log(data);

  }
  return (
    <div className='flex justify-center items-center h-screen bg-blue-100'>
      <form onSubmit={handle} className='flex flex-col  border-2 border-blue-500 p-4 rounded-lg bg-white shadow'>
        {/* name */}
        <input type="text" placeholder='enter your name' name='name' id='name' onChange={inputHandle} value={name}  className='border-2 border-gray-300 p-2 rounded-lg'/>

        <br />
       {/* password */}
        <input type="password" name="password" id="password" placeholder='password' onChange={inputHandle} value={password} className='border-2 border-gray-300 p-2 rounded-lg'/>
        <br />
         {/* email  */}
        <input type="email" name="email" id="email" placeholder='email' onChange={inputHandle} value={email} required className='border-2 border-gray-300 p-2 rounded-lg'/>
        <br />


{/* college */}
        <label  >College::
          <input type="text" name="college" id="college" onChange={inputHandle} value={college} className='border-2 border-gray-300 p-2 rounded-lg'/>
        </label>
        <br />
        {/* graduation year */}
        <label>Graduation Year::
          <input type="month" name="graduationyear" id="graduationyear" onChange={inputHandle} value={graduationyear} className='border-2 border-gray-300 p-2 rounded-lg'/>
        </label>

        <br />


        <label>Education::
          <select name="education" id="education" onChange={inputHandle} required>
            <option value="" >Education</option>
            <option value="B-tech" >B-tech</option>
            <option value="M-tech" >M-tech</option>
            <option value="BCA">BCA</option>
            <option value="MCA">MCA</option>
          <option value="other">other</option>
        </select>
        </label>
        <br />
        <label>Enter your DOB::
          <input type="date" name="dob" id="dob" className='border-2 border-gray-300 p-2 rounded-lg' value={dob} onChange={inputHandle} />
        </label>
        <br />

        <label >Node js
          <input type="checkbox" name="Nodejs" id="Nodejs" checked={skills.includes("Nodejs")}  onChange={handleCheckbox}/>
        </label>
<br/>
         <label >Java
          <input type="checkbox" name="Java" id="Java" checked={skills.includes("Java")} onChange={handleCheckbox} />
        </label>

<br/>
         <label >React js
          <input type="checkbox" name="Reactjs" id="Reactjs" checked={skills.includes("Reactjs")} onChange={handleCheckbox}/>
        </label>
<br />
         <label htmlFor="Python">Python
          <input type="checkbox" name="Python" id="Python" checked={skills.includes("Python")} onChange={handleCheckbox} />
        </label>
        <br />


        {/* gender */}

        <label>
          <input type="radio" name="gender" value="male" onChange={inputHandle}  checked={gender === "male"} /> Male
        </label>
        <label>
          <input type="radio" name="gender" value="female" onChange={inputHandle} checked={gender === "female"} /> Female
        </label>
<label >

</label>
<br/>
        <button className='bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600'>submit</button>
      </form>
    </div>
  )
}

export default Object
