//@ts-nocheck
"use server"

import { cookies } from "next/headers"

export async function handleLogout(){

    const usercookies=await cookies()
    usercookies.delete('token')

    
}