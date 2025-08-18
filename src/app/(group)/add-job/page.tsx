//@ts-nocheck
"use client"
import React, { useContext, useState } from 'react'
import { UserContext } from '../layout';
import { useRouter } from 'next/navigation';

export default function AddJobPage() {
  const {user}=useContext(UserContext)
  const router=useRouter()

  
    const [jobTitle , setJobTitle] = useState("");
    const [jobDescription , setJobDescription] = useState("");
    const [jobLocation, setJobLocation] = useState("")
    const [jobSalary, setJobSalary] = useState()
    const [jobCategory , setJobCategory] = useState("")
    const [jobType , setJobType] = useState("")
    const [loading , setLoading] = useState(false);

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
            company_id: user.company.id

        }
        // console.log(data)
        const res = await fetch("http://localhost:3000/api/job",{
            method : "POST",
            body : JSON.stringify(data)
        })
        const savedjob=await res.json()
        if(savedjob.success){
          alert("job saved successfully in openings")
          router.push('/')

        }
        else{
          alert("job not saved in openings due to some error")
        }
    }

    return(
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
      <h2 className="text-xl font-bold mb-2">Post a Job</h2>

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
          name="employement_type"
        value={jobCategory}
        onChange={(e)=>{setJobCategory(e.target.value)}}
        
        className="w-full p-2 border border-gray-300 rounded"
        required
      >
        <option value="">Select Employment Type</option>
        <option value="fulltime">fulltime</option>
        <option value="Part-time">Part-time</option>
      </select>

      <select
       name="job_type"
        value={jobType}
        onChange={(e)=>{setJobType(e.target.value)}}
        className="w-full p-2 border border-gray-300 rounded"
        required
      >
        <option value="">Select job Type Type</option>
        <option value="on-site">on-site</option>
        <option value="remote">remote</option>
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
        Submit Job
      </button>
    </form>
    )

}