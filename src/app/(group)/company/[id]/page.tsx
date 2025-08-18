 //@ts-nocheck

import DeleteCompanyButton from "@/components/delete-comapny-btn";
import JobCard from "@/components/jobcard";
import OpeningsCard from "@/components/company-openings-card";
import { getUserFromCookies } from "@/helper";

export default async function Page({ params }) {
  const id = params.id;

  const res = await fetch(`http://localhost:3000/api/company/${id}`);
  const data = await res.json();
  const company = data.data;  
  console.log(data)
  
  const user=await getUserFromCookies()
  console.log(user)
   
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      {/* Company Info */}
      <div className="bg-white shadow-md p-6 rounded-md">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-blue-700">{company?.name}</h1>
          
          {
        user?.company?.id===id &&<DeleteCompanyButton id={company?.id} />
          
          }
        </div>
        <p className="text-gray-600 mt-2">{company?.description}</p>

        <div className="mt-4 text-sm text-gray-500">
          <span className="font-semibold">Owner: </span>
          {company.owner.email}
        </div>
      </div>
  


      <div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Openings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {company.jobs && company.jobs.length > 0 ? (
            company.jobs.map((job) => (
              
             <OpeningsCard
              key={job.id}
             job={job} name={company?.name} />
            ))
          ) : (
            <p className="text-gray-500">No openings posted yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
