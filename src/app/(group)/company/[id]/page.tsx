 //@ts-nocheck

import DeleteCompanyButton from "@/components/delete-comapny-btn";
import JobCard from "@/components/jobcard";

export default async function Page({ params }) {
  const id = params.id;

  const res = await fetch(`http://localhost:3000/api/company/${id}`);
  const data = await res.json();
  const company = data.data;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      {/* Company Info */}
      <div className="bg-white shadow-md p-6 rounded-md">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-blue-700">{company.name}</h1>
          <DeleteCompanyButton id={company.id} />
        </div>
        <p className="text-gray-600 mt-2">{company.description}</p>

        <div className="mt-4 text-sm text-gray-500">
          <span className="font-semibold">Owner: </span>
          {company.owner.email}
        </div>
      </div>
  


      <div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Openings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {company.openings && company.openings.length > 0 ? (
            company.openings.map((job) => (
              <JobCard key={job.id} job={job} />
            ))
          ) : (
            <p className="text-gray-500">No openings posted yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
