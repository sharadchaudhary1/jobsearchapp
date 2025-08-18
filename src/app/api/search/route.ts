//@ts-nocheck
import prismaClient from "@/services/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("query");
  const ms = searchParams.get("ms") ? parseInt(searchParams.get("ms")) : 0;
  const job_type = searchParams.get("jt");
  const employment_type = searchParams.get("et");
  // const page=searchParams.get('page')

  // const pagesize=10
 try{

 
  const searchData = await prismaClient.openings.findMany({
    where: {
      // title: {
      //   contains: query,
      //   mode: "insensitive",
      // },


      OR: [
        {
          title: {
            contains: query,
            mode: "insensitive",
          },
        },
        {
          company: {
            name: {
              contains: query,
              mode: "insensitive",
            },
          },
        },
      ],
      job_type: {
        contains: job_type,
        mode: "insensitive",
      },
      employment_type: {
        contains: employment_type,
        mode: "insensitive",
      },
      salary: {
        gte: ms,
      },
    },
    // take:pagesize,
    // skip:(page-1)*pagesize
  });
  return NextResponse.json({
    success: true,
    data: searchData,
  });
}
catch(err){
  console.log(err.message)
}
}
