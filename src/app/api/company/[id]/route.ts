//@ts-nocheck

import { getUserFromCookies } from "@/helper"
import prismaClient from "@/services/prisma"
import { NextResponse } from "next/server"

export async function GET(req,{params}){
   
     const id=params.id
   try{

       const company=await prismaClient.company.findUnique({
          where:{
              id:id,
          },
          include:{
              owner:true,
              jobs:true
          }
       })
  
       return NextResponse.json({
          success:true,
          data:company
  
       })
   }
   catch(err){
    console.log(err.message)
    return NextResponse.json({
        success:false,
        message:"company is not find"
    })
   }
}



export async function DELETE(req,{params}){
     
    const {id}=params
 
    
//    const company=await prismaClient.company.findUnique({
//     where:{
//             id :id
//     },
//     include:{
//         company:true,
//         jobs:true
//     }
   
//    })
     
        await prismaClient.openings.deleteMany({ where: { company_id: id } });


    try{
    
          const res=await prismaClient.company.delete({
              where:{
                  id:id,
              }
          })    
            console.log(res)
          return NextResponse.json({
                success:true,
                message:"Delaetd successfully"  
    
          })
        
      }
      catch(err){
           console.log(err.message)
          return NextResponse.json({
            success:false,
            message:"something wrong while delete company"
          })
      }

   

}