 // @ts-nocheck

import React from 'react';
import { Result } from "@components/data";
import Details from './detailsbtn';
import Link from 'next/link';

const JobCard = ({ jobs }) => {
  return (
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 p-4 sm:p-6">
  {jobs.map((job) => (
    <div
      key={job.id}
      className="relative flex flex-col bg-white rounded-3xl p-6 shadow-md hover:shadow-2xl transition-all duration-300 border border-gray-100 group"
    >
      {/* Company badge */}
      {job.company && (
        <Link
          href={`/company/${job.company.id}`}
          className="absolute right-6 top-6 z-10"
        >
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full shadow-sm group-hover:bg-blue-200 transition">
            {job.company.name}
          </span>
        </Link>
      )}

      {/* Job Title */}
      <h3 className="text-2xl font-bold text-blue-800 mb-2 truncate group-hover:text-blue-600 transition">
        {job.title}
      </h3>

      {/* Description */}
      <p className="text-gray-600 text-sm mb-4 line-clamp-3 min-h-[54px]">
        {job.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-gray-500 mb-4">
        <span className="bg-gray-100 px-2 py-1 rounded-lg">{job.location}</span>
        <span className="bg-green-50 text-green-700 px-2 py-1 rounded-lg">{job.job_type}</span>
      </div>

      {/* Salary */}
      <div className="text-lg font-bold text-green-600 mb-6">
        ₹{job.salary?.toLocaleString?.() || job.salary}
      </div>

      <Details id={job.id}/>
    </div>
  ))}
</div>
  );
};

export default JobCard;
