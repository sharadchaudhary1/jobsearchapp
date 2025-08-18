//@ts-nocheck
"use server"

import { cookies } from "next/headers";
import prismaClient from "./services/prisma";

export async function getUserFromCookies(){
      const usercookies=await cookies()
    const email=usercookies.get('token')?.value;
    // const token=usercookies.get('token')?.value

    // if(!email){
    //     return null
    // }
    // if(!token)  return null;

      const user=await prismaClient.user.findUnique({
        where:{
         email:email,
        },
        include:{
              company:true,
        },
        omit:{
            password:true
        }

  //       select: {
  //   id: true,
  //   email: true,
  //   role: true,
  //   company: true,
  //   review: true,
  //   resume: true,
  //   application: true,
  // }
    })

    if(!user){
        return null
    }

    return user
}