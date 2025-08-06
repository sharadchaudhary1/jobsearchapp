//@ts-nocheck
"use client"
import { UserContext } from "@/app/(group)/layout"
import { useContext, useEffect } from "react"

export default function ViewJobApplicants({job}){
    const [applicants,setApplicants]=useState([])

    // const {user}=useContext(UserContext)

    useEffect(()=>{
        async function getapplicants(){
            const res=await fetch("api/applicants/"+job.id)
            const data=await res.json()
            if(data.success){
                setApplicants(data?.data)
            }
        }
        getapplicants()
    })

    return (
        <div>
   <div>
    <h1>view the applicants of job </h1>
   </div>

            {
                applicants.map((application)=>(
                    <div key={application.id}> {application.user.email} </div>
                ))
            }
        </div>
    )
}