//@ts-nocheck
// import { createToken } from "@/services/jwt";
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req:NextRequest){
    
    const body=await req.json()

    const user=await prismaClient.user.findUnique({
        where:{
            email:body.email,

        }
    })
    if(user?.password===body.password){
        // return NextResponse.json({
        //     success:true,
        //     user,
        // }).cookies.set('token',user?.email)

        // const userTokenData={
        //     id:user.id
        // }

        // const token=createToken(userTokenData)

        const res= NextResponse.json({
            success:true,
            user:user,
        });
        res.cookies.set('token',user?.email)
            //  res.cookies.set('token',token)
        return res;
    }
    else{
       
      return  NextResponse.json({
            success:false
        })
    }
}