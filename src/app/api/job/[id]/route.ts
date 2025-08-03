//@ts-nocheck
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function GET(req:NextRequest,{params}){
    const {id}=params;

        const job=await prismaClient.job.findUnique({
            where:{
                id:id,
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