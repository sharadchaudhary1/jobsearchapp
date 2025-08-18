//@ts-nocheck

import { UserContext } from "@/app/(group)/layout";
import { getUserFromCookies } from "@/helper";
import { Send, UserCheck2 } from "lucide-react";
import { useContext, useState } from "react";
import { ViewJobApplicantsbtn } from "./view-job-applicants-btn";

export default  function JobApplyButton({job,userHasApplied,onApplied}){
  // const [userHasApplied,setUserHasApplied]=useState(userHasApplied)
   const {user}=useContext(UserContext)
      //  console.log(user)
      //  console.log(job)
    async function handleSubmit(){
     const res=await fetch("/api/job/apply/"+job?.id)
     const data=await res.json();
   
 
   
     if(data.success){
        alert("applied successfully")
 onApplied()

     }
  

     else{
        alert("some error occur try again for apply")
     }
    }  

    if(!user ||!job) return null

    return(
      <>


      

     {
      user.role!=="Businessman" && <button
  className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-medium px-4 py-2 rounded-lg shadow-md transition-all duration-200 ease-in-out w-full sm:w-auto"
  onClick={handleSubmit}
  disabled={userHasApplied}
>
  <Send className="h-5 w-5" />
    {userHasApplied ? "Applied" : "Apply Now"}
</button>
     }

     {
      (user.role==="Businessman" && job?.company?.ownerId===user.id)&&<ViewJobApplicantsbtn job={job}/>
     }

     
    </>

    )
}



