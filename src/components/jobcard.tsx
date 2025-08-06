 // @ts-nocheck

import React from 'react';
import { Result } from "@components/data";
import Details from './detailsbtn';
import Link from 'next/link';

const JobCard = ({ jobs }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {jobs.map((job, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition duration-300 border border-gray-100"
        >
       
          <h3 className="text-xl font-semibold text-blue-700 mb-2 truncate">
            {job.title}
          </h3>

        
         
          <p className="text-gray-600 text-sm mb-3 line-clamp-3">{job.description}</p>

        
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-500 mb-3">
            <span className="bg-gray-100 px-2 py-1 rounded">{job.location}</span>
            <span className="bg-gray-100 px-2 py-1 rounded">{job.job_type}</span>
          </div>

        
          <div className="text-green-600 font-semibold mb-4">
            ₹{job.salary?.toLocaleString?.() || job.salary}
          </div>

           <div className='flex justify-between'>


          <Details id={job.id} />

             <Link href={`/company/${job.company.id}`}>
            <div className="mb-3">
              <p className="text-sm font-bold text-gray-700">{job?.company?.name}</p>
         
            </div>
          </Link>

            </div>
        </div>
      ))}
    </div>
  );
};

export default JobCard;
