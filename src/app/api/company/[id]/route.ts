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

export async function POST(req,{params}){
     
    const{id}=params
   const user=await getUserFromCookies()
    
   const company=await prismaClient.company.findUnique({
    where:{
            id :id
    },
    include:{
        owner:true,
        jobs:true,
    }
   })
     if(user?.company?.id===id){

         const res=await prismaClient.company.delete({
             where:{
                 id:id,
             }
         })
         return NextResponse.json({
               success:true,
               message:"Delaetd successfully"  

         })
     }
      return NextResponse.json({
        success:false,
        message:"something wrong while delete company"
      })

}