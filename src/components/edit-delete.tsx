//@ts-nocheck
"use client"
import { UserContext } from "@/app/(group)/layout";
import { useContext } from "react";
import Editjobbtn from "./edit-job-btn";

export default function EditDeleteJob({job}){
    const {user}=useContext(UserContext)
     async function handleDelete(){
        try{
            const res=await fetch("/api/job/" +job.id,{
                method:"DELETE",
        })
            const data=await res.json();
            if(data.success){
                alert("job deleted")
            }else{
                alert("something wrong ")
            }
        } catch(err){
            console.log(err.message)
        }
     }

    if(user?.company?.id===job?.company?.id){

    return (
        <div className="flex gap-5 ">
        <button onClick={handleDelete} className="bg-red-500 rounded px-3 py-1">Delete</button>
        <button onClick={Editjobbtn } job={job}>update</button>
        </div>
    )
} else return null
}