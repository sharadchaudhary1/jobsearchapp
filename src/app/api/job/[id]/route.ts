//@ts-nocheck
import { getUserFromCookies } from "@/helper";
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }) {
  const { id } = params;

  try {
    const job = await prismaClient.openings.findUnique({
      where: {
        id: id,
      },
      include: {
        company: true,
      },
    });

    if (!job) {
      return NextResponse.json(
        { success: false,
           message: "Job not found" },
     
      );
    }

    return NextResponse.json({
      success: true,
      data: job,
    });
  } catch (err) {
    console.log(err.message);
    return NextResponse.json({
      success: false,
      message: "server error on details page",
    });
  }
}



export async function DELETE(req, { params }) {
  const{id} = params;
   

 try {
    await prismaClient.application.deleteMany({
      where: {
        job_id: id,
      }
     
    })}
     catch(err){
        console.log(err.message)
      }
   
  try {
    const res = await prismaClient.openings.delete({
      where: {
        id: id,
      },
    });

    return NextResponse.json({
      success: true,
      data:res,
    
    });
  } catch (err) {
    console.log(err.message);
    return NextResponse.json({
      success: false,
    });
  }
}

export async function POST(req: NextRequest, { params }) {
  const { id } = params;

  const body = await req.json();

  

  try {
    const res = await prismaClient.openings.update({
      where: {
        id: id,
      },
      data: body,
    });
    return NextResponse.json({
      success: true,
      data: res,
    });
  } catch (err) {
    console.log(err.message);
  }
}
