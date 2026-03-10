import React, { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

const [form,setForm] = useState({
name:"",
email:"",
phone:"",
skills:"",
experience:"",
education:"",
projects:"",
job_role:""
})

const [resume,setResume] = useState("")
const [cover,setCover] = useState("")
const [score,setScore] = useState("")

const handleChange = (e)=>{
setForm({...form,[e.target.name]:e.target.value})
}

const generateResume = async()=>{

const res = await axios.post(
"http://127.0.0.1:8000/generate_resume",
form
)

setResume(res.data.resume)

}

const generateCover = async()=>{

const res = await axios.post(
"http://127.0.0.1:8000/generate_cover",
form
)

setCover(res.data.cover_letter)

}

const getATS = async()=>{

const res = await axios.post(
"http://127.0.0.1:8000/ats_score",
form
)

setScore(res.data.ats_score)

}


const downloadResume = async()=>{

const res = await axios.post(
"http://127.0.0.1:8000/download_resume",
form,
{
responseType: "blob"
}
)

const url = window.URL.createObjectURL(new Blob([res.data]))

const link = document.createElement("a")

link.href = url
link.setAttribute("download","AI_Resume.pdf")

document.body.appendChild(link)

link.click()

}


const downloadCover = async()=>{

const res = await axios.post(
"http://127.0.0.1:8000/download_cover",
form,
{
responseType: "blob"
}
)

const url = window.URL.createObjectURL(new Blob([res.data]))

const link = document.createElement("a")

link.href = url
link.setAttribute("download","AI_CoverLetter.pdf")

document.body.appendChild(link)

link.click()

}

return(

<div className="page">

<header className="header">

<h1>AI Resume & Cover Letter Generator</h1>
<p>Create professional resumes instantly using AI</p>

</header>

<div className="container">

<div className="form-card">

<h2>Your Information</h2>

<input name="name" placeholder="Full Name" onChange={handleChange}/>
<input name="email" placeholder="Email Address" onChange={handleChange}/>
<input name="phone" placeholder="Phone Number" onChange={handleChange}/>
<input name="job_role" placeholder="Target Job Role" onChange={handleChange}/>

<textarea name="skills" placeholder="Skills (Python, React, Machine Learning)" onChange={handleChange}></textarea>

<textarea name="experience" placeholder="Work Experience" onChange={handleChange}></textarea>

<textarea name="education" placeholder="Education Details" onChange={handleChange}></textarea>

<textarea name="projects" placeholder="Projects" onChange={handleChange}></textarea>

<div className="buttons">

<button className="btn primary" onClick={generateResume}>Generate Resume</button>

<button className="btn success" onClick={generateCover}>Generate Cover Letter</button>

<button className="btn purple" onClick={getATS}>Check ATS Score</button>

</div>

<div className="buttons">

<button className="btn orange" onClick={downloadResume}>Download Resume PDF</button>

<button className="btn red" onClick={downloadCover}>Download Cover Letter PDF</button>

</div>

</div>

<div className="result-section">

<div className="ats-box">

<h2>ATS Score</h2>
<div className="score">{score}</div>

</div>

<div className="resume-preview">

<h2>Generated Resume</h2>

<pre>{resume}</pre>

</div>

<div className="cover-preview">

<h2>Generated Cover Letter</h2>

<pre>{cover}</pre>

</div>

</div>

</div>

<footer className="footer">

<p>AI Resume Builder</p>

</footer>

</div>

)

}

export default App