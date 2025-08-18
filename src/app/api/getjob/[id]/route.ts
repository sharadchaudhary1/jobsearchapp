//@ts-nocheck
import prismaClient from "@/services/prisma"
import { Prisma } from "@prisma/client"
import { NextResponse } from "next/server"

//@ts-nocheck
export async function GET(req,{params}){
  const {id}=params
  
  try {
    
      const job=await prismaClient.openings.findUnique({
          where:{
              id:id,
          }
      })
      return NextResponse.json({
        success:true,
        data:job,
      })
  } catch (error) {
    console.log(error.message)
    return NextResponse.json({
        success:false
    })
  }
}