

//@ts-nocheck
"use client"

import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'

export default  function Editjobbtn({params}) {
    const [job,setJob]=useState("")

     const {id}=useParams()
     useEffect(()=>{
     async function getjob(){

         const res=await fetch(`/api/getjob/`+id)
         const data=await res.json()
         const job=data.data
         setJob(job)
       }
       getjob()
     },[id])


     console.log(job)
     const [jobTitle, setJobTitle] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [jobLocation, setJobLocation] = useState("");
  const [jobSalary, setJobSalary] = useState("");
  const [jobCategory, setJobCategory] = useState("");
  const [jobType, setJobType] = useState("");
  const [loading, setLoading] = useState(false);

 // update form state after job is fetched 
  useEffect(() => {
    if (job) {
      setJobTitle(job.title || "");
      setJobDescription(job.description || "");
      setJobLocation(job.location || "");
      setJobSalary(job.salary || "");
      setJobCategory(job.employment_type || "");
      setJobType(job.job_type || "");
    }
  }, [job]);

       
    async function handleSubmit(e){
       e.preventDefault()
        setLoading(true);

        const salaryNum = Number.parseInt(jobSalary);
       
        const data={
            title: jobTitle,
            description: jobDescription,
            salary: salaryNum,
            job_type: jobCategory,
            employment_type: jobType,
            location : jobLocation,

        }
        // console.log(data)
        const res = await fetch("http://localhost:3000/api/job/"+job.id,{
            method : "POST",
            body : JSON.stringify(data)
        })
        const resData=await res.json()
        if(resData.success){
          alert("job updated")
        }
        setLoading(false)
    }

    return(
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white p-6 rounded-lg mt-10 border-t-2 shadow-md space-y-4">
      <h2 className="text-xl font-bold mb-2">
        Edit a job
      </h2>

      <input
        type="text"
        name="title"
        placeholder="Job Title"
        value={jobTitle}
        onChange={(e)=>{setJobTitle(e.target.value)}}
        className="w-full p-2 border border-gray-300 rounded"
        required
      />

      <textarea
        name="description"
        placeholder="Job Description"
        value={jobDescription}
        onChange={(e)=>{setJobDescription(e.target.value)}}
        className="w-full p-2 border border-gray-300 rounded"
        rows="4"
        required
      ></textarea>

      <input
        type="number"
        name="salary"
        placeholder="Salary"
        value={jobSalary}
        onChange={(e)=>{setJobSalary(e.target.value)}}
        className="w-full p-2 border border-gray-300 rounded"
        required
      />

      <select
        name="job_type"
        value={jobType}
        onChange={(e)=>{setJobType(e.target.value)}}
        className="w-full p-2 border border-gray-300 rounded"
        required
      >
        <option value="">Select Job Type</option>
        <option value="on-site">on-site</option>
        <option value="remote">remote</option>
      </select>

      <select
        name="employment_type"
        value={jobCategory}
        onChange={(e)=>{setJobCategory(e.target.value)}}
        className="w-full p-2 border border-gray-300 rounded"
        required
      >
        <option value="">Select Employment Type</option>
        <option value="Part-time">Part-time</option>
        <option value="fulltime">fulltime</option>
      </select>

      <input
        type="text"
        name="location"
        placeholder="Location"
        value={jobLocation}
        onChange={(e)=>{setJobLocation(e.target.value)}}
        className="w-full p-2 border border-gray-300 rounded"
        required
      />

      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        save
      </button>
    </form>
    )

}