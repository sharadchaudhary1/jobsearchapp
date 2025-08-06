// @ts-nocheck
import Image from "next/image";

import JobCard from "@/components/jobcard";
import prismaClient from "@/services/prisma";
  
export default async function Home() {

  const Jobs=await prismaClient.openings.findMany({
    include:{
      // company:true,
      company:{
        include:{
          owner:true,
        }
      }
    }
  });



  return (
    <div>
  
       
       <JobCard jobs={Jobs} />

    </div>
  );
}








// "use client";
// import React, { useEffect, useState } from "react";
// import data from "../data/data";
// import Link from "next/link";

// export default function JobsPage() {
//   const [input, setInput] = useState("");
//   const [results, setResults] = useState(data);
//   const [savedJobs, setSavedJobs] = useState([]);

//   useEffect(() => {
//     const storedJobs = localStorage.getItem("savedJobs");
//     if (storedJobs) {
//       setSavedJobs(JSON.parse(storedJobs));
//     }
//   }, []);

//   const handleSave = (job) => {
//     if (!savedJobs.find((j) => j.job_id === job.job_id)) {
//       const updated = [...savedJobs, job];
//       setSavedJobs(updated);
//       localStorage.setItem("savedJobs", JSON.stringify(updated));
//     }
//   };

//   const handleClick = (e) => {
//     e.preventDefault();
//     const filtered = data.filter((job) =>
//       job.job_title.toLowerCase().includes(input.toLowerCase())
//     );
//     setResults(filtered);
//   };

//   return (
//     <div className="min-h-screen bg-gray-50 px-4 py-8">
//       <div className="max-w-3xl mx-auto">
//         <form
//           onSubmit={handleClick}
//           className="flex flex-col sm:flex-row gap-4 items-center mb-8"
//         >
//           <input
//             type="text"
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             placeholder="Search job title..."
//             className="flex-1 border border-gray-300 rounded-md px-4 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
//           />
//           <button
//             type="submit"
//             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md shadow transition"
//           >
//             Search
//           </button>
//         </form>
//       </div>

//       <div className="max-w-4xl mx-auto space-y-6">
//         {results.length === 0 ? (
//           <p className="text-center text-red-600 text-lg">No results found</p>
//         ) : (
//           results.map((job) => (
//             <div
//               key={job.job_id}
//               className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition duration-200"
//             >
//               <div className="flex justify-between items-start mb-3">
//                 <div>
//                   <h3 className="text-xl font-semibold text-gray-800">
//                     {job.job_title}
//                   </h3>
//                   <p className="text-sm text-gray-500 mt-1">
//                     {job.employer_name} &bull; {job.job_location}
//                   </p>
//                 </div>
//                 <p className="bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full">
//                   {job.job_type}
//                 </p>
//               </div>

//               <p className="text-gray-600 mb-4 line-clamp-3">{job.job_description}</p>

//               <div className="flex flex-wrap gap-4">
//                 <Link
//                   href={/jobs/${job.job_id}}
//                   className="text-blue-600 hover:underline"
//                 >
//                   View Details
//                 </Link>

//                 <button
//                   onClick={() => handleSave(job)}
//                   className={`text-white px-4 py-1 rounded-md ${
//                     savedJobs.find((j) => j.job_id === job.job_id)
//                       ? "bg-green-600"
//                       : "bg-blue-900"
//                   }`}
//                 >
//                   {savedJobs.find((j) => j.job_id === job.job_id)
//                     ? "Saved"
//                     : "Save Job"}
//                 </button>

//                 <Link
//                   href="/saved"
//                   className="text-cyan-700 hover:underline ml-auto"
//                 >
//                   View Saved Jobs
//                 </Link>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// }
