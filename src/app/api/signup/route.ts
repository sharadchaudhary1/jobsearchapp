//@ts-nocheck
import { createToken } from "@/services/jwt";
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const NewUser = {
    email: body.email,
    password: body.password,
    role:body.role,
  };
    //existing user
  const existinguser=await prismaClient.user.findUnique({
    where:{
        email:NewUser.email,
    }
  })

  if(existinguser){
    return NextResponse.json({
        success:false,
        message:"user already exist try to signup with another email or login"
    })
  }
else{
    

   //save user in db
  try {
    const user = await prismaClient.user.create({
      data: NewUser,
    });


    // const userTokenData={
    //     id:user.id,
    // }

    // const token=createToken(userTokenData)
    if(user){

        const res= NextResponse.json({
          success: true,
          user: user,
        })
        // res.cookies.set('token',token)
            res.cookies.set('token',user.email)
    
        return res;
    }


  }

  catch (err) {
     console.log(err.message);
    return NextResponse.json({
        success:false,
    })
   
  }
}
  
}
