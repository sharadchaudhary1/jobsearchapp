
//@ts-nocheck
"use client"

import { useRouter } from "next/navigation"

// import React, { useState } from 'react'

// export default function Editjobbtn({job}) {
//     const [jobTitle , setJobTitle] = useState(job?.title ||"");
//     const [jobDescription , setJobDescription] = useState(job?.description ||"");
//     const [jobLocation, setJobLocation] = useState(job?.location ||"")
//     const [jobSalary, setJobSalary] = useState(job?.salary ||"")
//     const [jobCategory , setJobCategory] = useState(job?.employment_type ||"")
//     const [jobType , setJobType] = useState(job?.job_type ||"")
//     const [loading , setLoading] = useState(false);

//     async function handleSubmit(e){
//        e.preventDefault()
//         setLoading(true);

//         const salaryNum = Number.parseInt(jobSalary);
       
//         const data={
//             title: jobTitle,
//             description: jobDescription,
//             salary: salaryNum,
//             job_type: jobCategory,
//             employment_type: jobType,
//             location : jobLocation,

//         }
//         // console.log(data)
//         const res = await fetch("http://localhost:3000/api/job/"+job.id,{
//             method : "POST",
//             body : JSON.stringify(data)
//         })
//         const resData=await res.json()
//         if(resData.success){
//           alert("job updated")
//         }
//         setLoading(false)
//     }

//     return(
//           <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
//       <h2 className="text-xl font-bold mb-2">
//         edit a job
//       </h2>

//       <input
//         type="text"
//         name="title"
//         placeholder="Job Title"
//         value={jobTitle}
//         onChange={(e)=>{setJobTitle(e.target.value)}}
//         className="w-full p-2 border border-gray-300 rounded"
//         required
//       />

//       <textarea
//         name="description"
//         placeholder="Job Description"
//         value={jobDescription}
//         onChange={(e)=>{setJobDescription(e.target.value)}}
//         className="w-full p-2 border border-gray-300 rounded"
//         rows="4"
//         required
//       ></textarea>

//       <input
//         type="number"
//         name="salary"
//         placeholder="Salary"
//         value={jobSalary}
//         onChange={(e)=>{setJobSalary(e.target.value)}}
//         className="w-full p-2 border border-gray-300 rounded"
//         required
//       />

//       <select
//         name="job_type"
//         value={jobType}
//         onChange={(e)=>{setJobType(e.target.value)}}
//         className="w-full p-2 border border-gray-300 rounded"
//         required
//       >
//         <option value="">Select Job Type</option>
//         <option value="Full-time">Full-time</option>
//         <option value="Part-time">Part-time</option>
//       </select>

//       <select
//         name="employment_type"
//         value={jobCategory}
//         onChange={(e)=>{setJobCategory(e.target.value)}}
//         className="w-full p-2 border border-gray-300 rounded"
//         required
//       >
//         <option value="">Select Employment Type</option>
//         <option value="on-site">on site</option>
//         <option value="remote">remote</option>
//       </select>

//       <input
//         type="text"
//         name="location"
//         placeholder="Location"
//         value={jobLocation}
//         onChange={(e)=>{setJobLocation(e.target.value)}}
//         className="w-full p-2 border border-gray-300 rounded"
//         required
//       />

//       <button
//         type="submit"
//         className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
//       >
//         save
//       </button>
//     </form>
//     )

// }


export default function EditJob({job}){
   const router=useRouter()
    function handleUpdate(){
router.push(`/edit-job/`+job.id)
    }
  return(
    <button className="bg-blue-500 rounded px-2 " onClick={handleUpdate}> Update </button>
  )
}