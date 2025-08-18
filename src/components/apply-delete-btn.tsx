//@ts-nocheck
'use client'
import { useState } from "react"
import JobApplyButton from "./job-apply-btn"

export default function   ApplyDeleteButton({hasapplied,job}){
   
    const [userHasApplied,setUserHasApplied]=useState(hasapplied)

    // async function handledelete(){
    //     try{
    //         const res=await fetch("/api/job/apply/"+job.id,{
    //             method:"DELETE"
    //         })
    //         const data=await res.json()
    //         if(data.success){
    //             setUserHasApplied(false)
    //         }else{
    //             alert("failed to delete the application")
    //         }
    //     }
    //     catch(err){
    //         alert("failed to delete the application")
    //     }

    // }
    return(
        <>
        { !userHasApplied && <JobApplyButton job={job} userHasApplied={userHasApplied}     onApplied={() => setUserHasApplied(true)} />}
        {userHasApplied && <button className="bg-green-400 px-2 py-1  rounded text-white "> Already applied </button>}
        </>
    )
}