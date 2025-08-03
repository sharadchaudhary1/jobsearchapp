"use server"
import Result from "@/components/data";
import prismaClient from "@/services/prisma";


export default async function AddData(){


    const newdata=Result.map((job)=>{
        return ({
             title:job.job_title,
             description:job.job_description,
             salary:100000,
             location:job.job_location,
             employement_type:"part-time"

           
        })

    })


   
    
    
        try{
           const adddata= await prismaClient.job.createMany({
            data:newdata
           })
          
        }
        catch(err){
          console.log("some error occured")
        }
    
       
}