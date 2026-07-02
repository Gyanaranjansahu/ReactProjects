import React, { useState } from 'react'

const Inputform = () => {
    const [data, setData] = useState({
        fullname: "",
        email: "",
        password: "",
        phonenumber: "",
        age: "",
        birth: "",
        gender: "",
        address: "",
        job: "",
        experience: "",
        qualification: "",
        expectedsalary: "",
        skills: [],
        resume: "",
        photo: "",
        portfolio: "",
        linkedin: "",
        joiningmonth: "",
        prefertime: "",
        color: "",
        confirm: "",

    })
// destructing
    const { fullname, email, password, phonenumber, age, birth, gender, address, job, experience, qualification , expectedsalary, skills, resume, photo, portfolio, linkedin, joiningmonth, prefertime, color, confirm } = data
// handle function
function handle(e){
    e.preventDefault() 
    
     console.log(data);
}
// handle input

function handleInput(e){
    setData({
        ...data,
        [e.target.name]:e.target.value
    })
  
    
}

// handle confirm
function check(e){
if(e.target.checked){
setData({
    ...data,
    confirm:e.target.name
})
}
else{
    setData({
    ...data,
    confirm:""
})
}

}
// handle checkbox1

function handleCheckBox(e){
    if(e.target.checked){
        setData({
            ...data,
            skills:[...skills,e.target.name]
        })
    }
    else{
        setData({
            ...data,
            skills:skills.filter((item)=>item!=e.target.name)
        })
    }
}
// handle pdf file

function handleresume(e){
     setData({
            ...data,
        [e.target.name]:e.target.files[0]
        })
}
// photo
function handlephoto(e){
     setData({
            ...data,
        photo:e.target.files[0]
        })
}
    return (
        <div className=' bg-white w-screen h-full flex justify-center text-center'>


            {/* create form  */}
            <div className=' h-[100%] w-[70%] shadow-2xl rounded-lg flex justify-center items-center flex-col'>

                <header className='flex flex-col justify-start  gap-2 text-start border w-[100%] p-4 rounded-t-lg bg-blue-600 text-white text-lg' >
                    <h1 className=' text-2xl font-bold'>job Application Form</h1>
                    <p>complete all the required details to apply for the position</p>
                </header>

                <form className='flex flex-col justify-center items-center gap-4 h-[100%] p-4 w-[80%] overflow-y-auto ' onSubmit={handle}>
                    <div className=' flex flex-start w-[100%]'><h3>Personal information</h3></div>
                    <hr className='w-[100%] border-t border-gray-300' />
                    <div className='w-[100%] flex  gap-4 flex-wrap text-center justify-between' >

                        <label htmlFor='fullname' className=' flex flex-col justify-start items-start p-2 gap-1.5' >
                            Full Name

                            <input type="text" name="fullname" id="fullname" placeholder='johndoe' className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500  w-[300px]' value={fullname}  onChange={handleInput}/>
                        </label>
                        {/* email */}
                        <label htmlFor="email" className=' flex flex-col justify-start items-start p-2 gap-1.5' >Email
                            <input type="email" name="email" id="email" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500  w-[300px]' placeholder='john@gmail.com'  value={email} onChange={handleInput}/>
                        </label>
                        {/* password */}
                        <label htmlFor="password" className=' flex flex-col justify-start items-start p-2 gap-1.5' >Password
                            <input type="password" name="password" id="password" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500  w-[300px]' placeholder='*********'  value={password} onChange={handleInput}/>

                        </label>

                        {/* phone number */}
                        <label htmlFor="number" className='flex flex-col justify-start items-start p-2 gap-1.5' >Phone Number
                            <input type="number" name="phonenumber" id="phonenumber" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500  w-[300px]' placeholder='+91-8989898989'  value={phonenumber} onChange={handleInput}/>

                        </label>

                        {/* age */}

                        <label htmlFor="age" className='flex flex-col justify-start items-start p-2 gap-1.5' >Age
                            <input type="number" name="age" id="age" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500  w-[300px]' placeholder="23"  value={age} onChange={handleInput}/>

                        </label>

                        {/* date of birth */}

                        <label htmlFor="birth" className=' flex flex-col justify-start items-start p-2 gap-1.5' >Date of Birth
                            <input type="date" name="birth" id="birth" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500  w-[300px]' value={birth} onChange={handleInput} />
                        </label>



                        {/* gender */}
                        <label htmlFor="gender" className='flex  justify-start items-start p-2 gap-1.5 flex-col'  >Gender
                            <hr className='w-[100%] border-t border-gray-300' />
                            <div className='flex gap-4'>
                            
                                <label htmlFor="male">
                                        <input type="radio" name="gender" id="male" value="male"  checked={gender=="male"}      onChange={handleInput} />
                                    Male</label>
                                <label htmlFor="female">
                                    <input type="radio" name="gender" id="female" value="female" checked={gender=="female"}    onChange={handleInput}/>
                                    Female
                                </label>
                                <label htmlFor="other">
                                    <input type="radio" name="gender" id="other" value="other"  checked={gender=="other"}     onChange={handleInput} />
                                    Other
                                </label>

                            </div>
                        </label>



                    </div>
                    {/* second */}
                    <div className=' flex flex-start w-[100%] flex-wrap'>
                        <label htmlFor="address" className='flex flex-col justify-start items-start p-2 gap-1.5  w-[100%]' >Address
                            <hr className='w-[100%] border-t border-gray-300' />
                            <textarea name="address" id="address" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500  w-[100%] h-[100px]' placeholder='enter your address' onChange={handleInput} value={address}></textarea>
                        </label>

                    </div>

                    <div className=' flex flex-start  w-[100%]  flex-wrap'>
                        <hr className='w-[100%] border-t border-gray-300' />
                        <label htmlFor="job" className=' flex flex-col justify-start items-start p-2 gap-1.5'  >Job Role
                            <input type="text" name="job" id="job" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500  w-[300px]' onChange={handleInput} value={job} />
                        </label>

                        {/* experience */}
                        <label htmlFor="exp" className=' flex flex-col justify-start items-start p-2 gap-1.5' >Experience
                            <select name="experience" id="experience" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500  w-[300px] ' onChange={handleInput} value={experience}>
                                <option value="">Select Experience</option>
                                <option value="1">1 Year</option>
                                <option value="2">2 Years</option>
                                <option value="3">3 Years</option>
                            </select>
                        </label>




                        {/* skills */}
                        <div>

                            <label htmlFor="qual" className=' flex flex-col justify-start items-start p-2 gap-1.5'  >Highest Qualification
                                <select name="qualification" id="qual" className='border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500  w-[300px]' onChange={handleInput} value={qualification}>
                                    <option value="">Select Qualification</option>
                                    <option value="10th">10th</option>
                                    <option value="12th">12th</option>
                                    <option value="graduate">Graduate</option>
                                    <option value="postgraduate">Post-Graduate</option>
                                </select>
                            </label>



                            {/* expected salary */}

                            <label htmlFor="salary" className=' flex flex-col justify-start items-start p-2 gap-1.5'  >Expected Salary
                                <input type="range" name="expectedsalary" id="salary" min="0" max="100" className=' w-[300px]'  value={expectedsalary} onChange={handleInput} />
                            </label>


                        </div>
                    </div>



                    {/* third */}
                    <div className=' w-[100%] p-2 flex flex-col gap-2 justify-start items-start'>

                        <h3>Technical Skills</h3>
                        <hr className='w-[100%] border-t border-gray-300' />


                        {/* skills */}

                        <div className=' flex flex-wrap gap-2.5'>
                            <label htmlFor="html">
                                <input type="checkbox" name="html" id="html"  onChange={handleCheckBox} checked={skills.includes('html')} />HTML
                            </label>
                            {/* css */}
                            <label htmlFor="css">
                                <input type="checkbox" name="css" id="css" onChange={handleCheckBox} checked={skills.includes('css')} />CSS
                            </label>
                            <label htmlFor="javascript">
                                <input type="checkbox" name="javascript" id="javascript" onChange={handleCheckBox} checked={skills.includes('javascript')} />JavaScript
                            </label>
                            <label htmlFor="React">
                                <input type="checkbox" name="React" id="React" onChange={handleCheckBox} checked={skills.includes('React')} />React
                            </label>
                            <label htmlFor="nodejs">
                                <input type="checkbox" name="nodejs" id="nodejs" onChange={handleCheckBox} checked={skills.includes('nodejs')} />Node.js
                            </label>
                            <label htmlFor="java">
                                <input type="checkbox" name="java" id="java" onChange={handleCheckBox} checked={skills.includes('java')} />Java
                            </label>
                            <label htmlFor="spring Boot">
                                <input type="checkbox" name="spring Boot" id="spring Boot" onChange={handleCheckBox} checked={skills.includes('spring Boot')} />Spring Boot
                            </label>
                            <label htmlFor="MongoDB">
                                <input type="checkbox" name="MongoDB" id="MongoDB" onChange={handleCheckBox} checked={skills.includes('MongoDB')} />MongoDB
                            </label>
                            <label htmlFor="MySQL">
                                <input type="checkbox" name="MySQL" id="MySQL" onChange={handleCheckBox} checked={skills.includes('MySQL')} />MySQL
                            </label>
                            <label htmlFor="Python">
                                <input type="checkbox" name="Python" id="Python" onChange={handleCheckBox} checked={skills.includes('Python')} />Python
                            </label>
                            <label htmlFor="Git">
                                <input type="checkbox" name="Git" id="Git" onChange={handleCheckBox} checked={skills.includes('Git')} />Git
                            </label>
                            <label htmlFor="Dockers">
                                <input type="checkbox" name="Dockers" id="Dockers" onChange={handleCheckBox} checked={skills.includes('Dockers')} />Dockers
                            </label>
                            <label htmlFor="Kubernetes">
                                <input type="checkbox" name="Kubernetes" id="Kubernetes" onChange={handleCheckBox} checked={skills.includes('Kubernetes')} />Kubernetes
                            </label>

                        </div>

                    </div>


                    {/* fourth */}

                    {/* documents */}

                    <div className=' flex flex-start  w-[100%]  flex-wrap'>
                        <h3>Documents</h3>
                        <hr className='w-[100%] border-t border-gray-300' />
                        <div className='flex  gap-2.5 justify-start items-start p-2 w-[100%] flex-wrap'>
                            {/* resume */}
                            <label htmlFor="resume" className=' flex flex-col justify-start items-start p-2 gap-1.5'   >
                                Resume
                                <input type="file" name="resume" id="resume" className='border border-gray-300  w-[300px]' onChange={handleresume} />
                            </label>
                            {/* photo */}
                            <label htmlFor="photo" className=' flex flex-col justify-start items-start p-2 gap-1.5'  >
                                Photo
                                <input type="file" name="photo" id="photo" className='border border-gray-300  w-[300px]'onChange={handlephoto} />
                            </label>
                        </div>
                    </div>


                    {/* fifth */}
                    <div className=' flex flex-start  w-[100%]  flex-wrap'>
                        <h3>Portfolio</h3>
                        <hr className='w-[100%] border-t border-gray-300' />

                        {/* Portfolio Website */}
                        <label htmlFor="portfolio" className=' flex flex-col justify-start items-start p-2 gap-1.5'  >
                            Portfolio Website
                            <input type="url" name="portfolio" id="portfolio" className='border border-gray-300  w-[300px]' placeholder="https://your-portfolio.com"  value={portfolio} onChange={handleInput}/>
                        </label>

                        {/* Linkedin Profile */}
                        <label htmlFor="linkedin" className=' flex flex-col justify-start items-start p-2 gap-1.5'  >
                            Linkedin Profile
                            <input type="url" name="linkedin" id="linkedin" className='border border-gray-300  w-[300px]' placeholder="https://www.linkedin.com/in/your-profile" value={linkedin} onChange={handleInput}/>
                        </label>
                    </div>

                    {/* sixth */}
                    {/* availability */}

                    <div className=' flex flex-start  w-[100%]  flex-wrap'>
                        <h3>Availability</h3>
                        <hr className='w-[100%] border-t border-gray-300' />
                        <div className='flex  gap-2.5 justify-start items-start p-2 w-[100%] flex-wrap'>
                            {/* available */}
                           {/* joining Month */}
                            <label htmlFor="joiningmonth" className=' flex flex-col justify-start items-start p-2 gap-1.5'  >
                                Joining Month
                                <input type="month" name="joiningmonth" id="joiningmonth" className='border border-gray-300  w-[300px]' value={joiningmonth} onChange={handleInput} />
                            </label>

                            {/* preferred interview time */}
                            <label htmlFor="preferredtime" className=' flex flex-col justify-start items-start p-2 gap-1.5'  >
                                Preferred Interview Time
                                <input type="time" name="preferredtime" id="preferredtime" className='border border-gray-300  w-[300px]' value={prefertime} onChange={handleInput} />
                            </label>
                        </div>
                    </div>
{/* seventh */}
                    <div className=' flex flex-start  w-[100%]  flex-col justify-start items-start p-2 gap-1.5'>
                        <h3>Preferred Theme Color</h3>
                        <hr className='w-[100%] border-t border-gray-300' />
                        <label htmlFor="color" className=' flex flex-col justify-start items-start p-2 gap-1.5'  >
                            Preferred Theme Color
                            <input type="color" name="color" id="color" className='border border-gray-300 ' />
                        </label>


                        <label htmlFor="confirm"  >
                            <input type="checkbox" name="confirm" id="confirm"  className='border border-gray-300'  onChange={check}/>
                            I confirm that the information provided is accurate and complete.
                        </label>
                    </div>

                    <div className=' w-[100%] p-2 flex justify-end gap-2'>
                        <button className='border px-4 rounded bg-gray-700 text-white'>Reset</button>
                        <button className='px-4 border rounded bg-blue-700 text-white'>Submit Application</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Inputform