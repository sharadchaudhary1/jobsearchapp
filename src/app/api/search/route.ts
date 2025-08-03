//@ts-nocheck
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";



export async function GET(req:NextRequest){
    const searchParams=req.nextUrl.searchParams;
    const query=searchParams.get('query')
    const ms=searchParams.get('ms') ? parseInt(searchParams.get('ms')):0
    // const page=searchParams.get('page')
      
    // const pagesize=10

    const searchData= await prismaClient.job.findMany({
        where:{
            title:{
                contains:query,
                mode:"insensitive"
            },
            salary:{
                gte:ms
            },
        },
        // take:pagesize,
        // skip:(page-1)*pagesize


    }) 
    return  NextResponse.json({
        success:true,
        data:searchData,
    })
}