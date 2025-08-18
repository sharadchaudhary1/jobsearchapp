//@ts-nocheck
"use client"
import { UserContext } from "@/app/(group)/layout";
import { useContext, useState } from "react";
import Editjobbtn from "./edit-job-btn";
import EditJob from "./edit-job-btn";

export default function EditDeleteJob({job}){
     const [jobEdit, setJobEdit] = useState(false);
    const {user}=useContext(UserContext)
    // console.log(user)
    // console.log(job)
     async function handleDelete(){
        try{
            const res=await fetch("/api/job/" +job.id,{
                method:"DELETE",
        })
            const data=await res.json();
            // console.log(data)
            if(data.success){
                alert("job deleted")
            }else{
                alert("something wrong ")
            }
        } catch(err){
            console.log(err.message)
        }
     }

   

    // if(user?.company?.id===job?.company?.id)
    
  if (user?.company?.id !== job?.company?.id) return null;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex gap-5">
        <button
          onClick={handleDelete}
          className="bg-red-500 rounded px-3 py-1"
        >
          Delete
        </button>
      
        <EditJob job={job}/>
      </div>
     

    </div>
  );
}