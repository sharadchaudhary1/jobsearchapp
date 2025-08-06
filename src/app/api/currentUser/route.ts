//@ts-nocheck
import { getUserFromCookies } from "@/helper"
import prismaClient from "@/services/prisma"
import { NextResponse } from "next/server"


export  async function GET(req){
    // const usercookies=await cookies()
    
    // const email=usercookies.get('token')?.value

    // if(!email){
    //     return NextResponse.json({
    //         success:false,
    //         message:"the user is not authenticated"
    //     })
    // }


    // const user=await prismaClient.user.findUnique({
    //     where:{
    //         email:email,
    //     },
    //     omit:{
    //         password:true,
    //     }

    // })

    const user=await getUserFromCookies();
    
    if(!user){
        return NextResponse.json({
            success:false,
            message:"the user is not fetch from cookies"
        })
    }


    // const userId=user.id

    // const company=await prismaClient.company.findUnique({
    //     where:{
    //         ownerId:userId,
    //     }
    // })

    // const data={
    //     ...user,
    //     company
    // }

    const data=user
            

      
    return NextResponse.json({
        success:true,
        // user:user,
           user:data,
    })



}