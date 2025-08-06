//@ts-nocheck
"use server";
import Result from "@/components/data";
import prismaClient from "@/services/prisma";
import { NextResponse } from "next/server";

export default async function AddData() {
  const newdata = Result.map((job) => {
    return {
      title: job.job_title,
      description: job.job_description,
      salary: 100000,
      location: job.job_location,
      employement_type: "part-time",
    };
  });

  try {
    const adddata = await prismaClient.openings.createMany({
      data: newdata,
    });
    return NextResponse.json({
      success:true
    })
  } catch (err) {
    console.log(err.message);
    return NextResponse.json({
      success:false,
    })
  }
}
