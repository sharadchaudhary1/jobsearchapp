//@ts-nocheck
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest,{params}){

    const {id}=params
try{

    const applications= await prismaClient.application.findMany({
        where:{
            job_id:id
        }
    })
    console.log(applications)
    return NextResponse.json({
        success:true,
        data:applications
    })
}
catch(err){
console.log(err.message)
return NextResponse.json({
    success:false,
    
})
}
}