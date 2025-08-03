// @ts-nocheck
import React from 'react';
import {Result} from "@components/data"
import Details from './detailsbtn';
import Link from 'next/link';

const JobCard = ({ result }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-6">
      {result.map((job, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300"
        >
          {/* {job.employer_logo ? (
            <img
              src={job.employer_logo}
              alt={job.employer_name}
              className="h-16 w-16 object-contain mb-4"
            />
          ) : (
            <div className="h-16 w-16 bg-gray-200 rounded flex items-center justify-center text-gray-400 text-sm font-semibold mb-4">
              N/A
            </div>
          )} */}

     

          <h3 className="text-md text-blue-600 truncate font-medium mb-1">
            {job.title}
          </h3>
          <p className='line-clamp-3'>{job.description} </p>
          <p className="text-sm text-gray-500 mb-3">
            {job.location}
          </p>

          {/* Details section */}
          <Details id={job.id} />
        </div>
      ))}
    </div>
  );
};

export default JobCard;
