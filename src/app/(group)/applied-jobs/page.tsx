import JobCard from "@/components/jobcard"
import { getUserFromCookies } from "@/helper"
import prismaClient from "@/services/prisma"

export default async function AppliedJobs(){

   const user=await getUserFromCookies()
    const applications=await prismaClient.application.findMany({
        where:{
            user_id:user?.id,
        },
        include:{
            job:true,
        }
    })
           if(!applications.length){
        return <p>No application found</p>
       }
       
   
    return(
      <div>
         
      <h1> your Applications:</h1>  
      {
        applications.map((application)=>{
            return  <JobCard key={application.id} jobs={application}/>
                
            
        })
      }

      
      </div>

    )
}