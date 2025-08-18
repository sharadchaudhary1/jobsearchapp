//@ts-nocheck
import prismaClient from "@/services/prisma";
import { NextRequest } from "next/server";

export async function GET(req:NextRequest,{params}){

    const {id}=params

    const application= await prismaClient.application.findMany({
        where:{
            job_id:id
        }
    })
}