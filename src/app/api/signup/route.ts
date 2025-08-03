//@ts-nocheck
import { createToken } from "@/services/jwt";
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  const NewUser = {
    email: body.email,
    password: body.password,
  };

  try {
    const user = await prismaClient.user.create({
      data: NewUser,
    });


    const userTokenData={
        id:user.id,
    }

    const token=createToken(userTokenData)

    const res= NextResponse.json({
      success: true,
      user: user,
    })
    res.cookies.set('token',token)
    return res;

  } 
  
  catch (err) {
     console.log("error on server during signup");
    return NextResponse.json({
        success:false,
    })
   
  }
}
