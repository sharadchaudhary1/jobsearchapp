//@ts-nocheck
import { getUserFromCookies } from "@/helper";
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";


export async function POST(req:NextRequest){

    const user=await getUserFromCookies();

    if(!user){
        return NextResponse.json({
            success:false,
            message:"unauthorized"
        })
        
    }

    const body= await req.json();
    
    // const usercookies=await cookies()
    // const email=usercookies.get('token')?.value;

    // const user=await prismaClient.user.findUnique({
    //     where:{
    //      email:email,
    //     },
    //     omit:{
    //         password:true
    //     }
    // })
     
    const company={
        name:body.name,
        description:body.description,
        ownerId:user.id

}
try{

    const newcompany=await prismaClient.company.create({
        data:company,
    });
   
    return NextResponse.json({
        success:true,
        data:newcompany,
    })
}catch(err){
    console.log(err.message)
}

   
}