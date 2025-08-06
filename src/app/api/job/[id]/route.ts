//@ts-nocheck
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req:NextRequest,{params}){
    const {id}=params;

        const job=await prismaClient.openings.findUnique({
            where:{
                id:id,
            },
            include:{
                company:true,
            }
        })
    
 
      if(job){

          return NextResponse.json({
              success:true,
              data:job
          })
      }

      if(!job){
        return NextResponse.json({
            success:false,
            message:"server error on details page"
        
        })
      }
}


export async function DELETE(req,{params}){
    const jobId=params.id;
  try{

  
    const res=await prismaClient.openings.delete({
        where:{
            id:jobId,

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
    })
}
}

export async function POST(req:NextRequest,{params}){
    const {jobId}=params
    
    const body =await req.json()

    try{
        const res=await prismaClient.openings.update({
            where:{
                id:jobId
            },
            data:body,
        })
        return NextResponse.json({
            success:true,
            data:res,

        })
    }
    catch(err){
        console.log(err.message)
    }
}