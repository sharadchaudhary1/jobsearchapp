//@ts-nocheck

import { getUserFromCookies } from "@/helper"
import prismaClient from "@/services/prisma"
import { NextResponse } from "next/server"

export async function GET(req,{params}){
   const jobid=params

   const user=await getUserFromCookies()
  if(!user){
    return NextResponse.json({
        success:false,
        message:"user is not authenticated"
    })
  }
   const applicationToSave={
    user_id:user.id,
    job_id:jobid
   }
     
   try{
    const application =await prismaClient.application.create({
        data:applicationToSave,
    })
    return NextResponse.json({
        success:true,
        data:application,
    })
   }
   catch(err){
    return NextResponse.json({
        success:false,
        data:{
            message:"failed to create application"
        }
    })
   }

}