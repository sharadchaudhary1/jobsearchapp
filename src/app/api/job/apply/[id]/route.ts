//@ts-nocheck

import { getUserFromCookies } from "@/helper"
import prismaClient from "@/services/prisma"
import { NextResponse } from "next/server"

export async function GET(req,{params}){
   const {id}= await params

   const user=await getUserFromCookies()
  if(!user){
    return NextResponse.json({
        success:false,
        message:"user is not authenticated"
    })
  }
  console.log(user,id)
   const applicationToSave={
    user_id:user.id,
    job_id:id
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
    console.log(err.message)
    return NextResponse.json({
        success:false,
        data:{
            message:"failed to create application"
        }
    })
   }

}

export async function DELETE(req,{params}){
    const {id}=await params
    const user=await getUserFromCookies()
  
    try{

        const application=await prismaClient.application.deleteMany({
            where:{
                job_id:id,
                user_id:user?.id,
            }
        })
        return NextResponse.json({
            success:true,
            data:"application deleted "
        })
    }
    catch(err){
        return NextResponse.json({
            success:false,
            data:"application not deleted"
        })
    }
}