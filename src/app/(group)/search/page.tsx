// @ts-nocheck
import React from 'react'
import Result from "@/components/data"
import Link from 'next/link';
import prismaClient from '@/services/prisma';

const Search = async ({ searchParams }) => {
  let query = searchParams.query||'';
  // const jt=searchParams.jt ||'remote';
  //  const et=searchParams.et ||'fulltime';
    const ms=searchParams.ms ? Number.parseInt(searchParams.ms):0
    // const page=searchParams.page || 1;

  // const searchjob = Result.filter((job) =>
  //   job.job_title.toLowerCase().includes(query.toLowerCase())
  // );

  // const searchjob=await prismaClient.job.findMany({
  //   where:{
  //     title:{
  //       contains:query,
  //     mode:"insensitive"
  //   },                                   //server side
   
  //    salary:{
  //     gte:ms
  //    }

  // }
  // })
  

    const res = await fetch(`http://localhost:3000/api/search?query=${query}&ms=${ms}`);
    const data = await res.json();
    const searchjob = data.data;


 
  return (
  <div className="flex gap-4 p-6 bg-gray-50  min-h-screen">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">

    {searchjob.map((job, index) => (
      <div
        key={index}
        className="bg-white shadow-md hover:shadow-xl rounded-xl p-5 border border-gray-200 transition duration-300"
      >
        <div className="mb-3">
          <h2 className="text-xl font-bold text-gray-800">{job.title}</h2>
          <p className="text-sm text-blue-600 font-medium mt-1">{job.job_type}</p>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-3">{job.description}</p>

        <div className="flex justify-between items-center mt-4 text-sm text-gray-700">
          <span className="bg-gray-100 px-3 py-1 rounded-full">{job.location}</span>
          <span className="text-green-600 font-semibold">₹ {job.salary}</span>
        </div>

        <div className="mt-3 text-sm">
          <p className="text-gray-500">Employment Type: <span className="text-gray-700 font-medium">{job.employment_type}</span></p>
        </div>
      </div>
    ))}
  </div>
</div>

  );
};

export default Search;
