//@ts-nocheck
import { getUserFromCookies } from "@/helper"
import prismaClient from "@/services/prisma"
import { NextRequest, NextResponse } from "next/server"


export async function POST(req:NextRequest){
    const user=await getUserFromCookies()

    const body=await req.json()

    //    const jobtoadd={
    //     title:body.title,
    //     description:body.description,
    //     salary:body.salary,
    //     location:body.location,
    //     employement_type:body.employement_type,
    //     job_type:body.job_type,
    // }
       
    // const dataToSave ={
    //     ...body,
    //     companyId=user?.company?.id
    // }

 


    try{
        const newJob=await prismaClient.openings.create({
            // data:jobtoadd
            data:body,
        })
    
    return NextResponse.json({
        success:true,
        data:newJob,
    })
}
 catch(err){
    console.log(err.message)
 }
}