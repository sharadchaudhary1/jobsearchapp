//@ts-nocheck

import prismaClient from "@/services/prisma"
import { NextResponse } from "next/server"

export async function GET(req,{params}){
   const jobid=params.id

   try{
    const res=await prismaClient.application.findMany({
        where:{
            job_id:jobid,

        },
        include:{
            usertrue,
        }
    })
    return NextResponse.json({
        success:true,
        data:res
    })
   }
   catch(err){
    console.log(err.message)
    return NextResponse.json({
        success:false,
        message:"don't fetch data of applicants"
        
    })
   }
}