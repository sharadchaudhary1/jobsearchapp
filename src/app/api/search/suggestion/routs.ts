//@ts-nocheck
import prismaClient from "@/services/prisma";
import { NextResponse } from "next/server";

export async function GET(req){
    const sp=req.nextUrl.searchParams;
    const query=sp.get('query')
    console.log(query)

    if(!query){
        return NextResponse.json({
            success:true,
            suggestion:[],
        })
    }
       
    try{

        const sugg=await prismaclient.openings.findMany({
            where:{
                title:{
                    contains:query,
                    mode:"insensitive"
                },
               
            },
             select:{
                    title:true,
                    id:true,
                },
            take:10,
        })
          
        return NextResponse.json({
            success:true,
            suggestion:sugg,
        })
    }
    catch(err){
        console.log(err.message)
    }
}