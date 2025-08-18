 //@ts-nocheck

import ApplyDeleteButton from '@/components/apply-delete-btn';
import EditDeleteJob from '@/components/delete-job'
import JobApplyButton from '@/components/job-apply-btn';
import { getUserFromCookies } from '@/helper';
import prismaClient from '@/services/prisma';

const Detail = async ({ params }) => {
  const  id  =  params.id;
  const user= await getUserFromCookies();
  
 

    let userHasApplied=false
   

    const application=await prismaClient.application.findMany({
      where:{
        job_id:id,
        user_id:user.id,
      }
    })
  

    if(application.length>0){
  userHasApplied=true
    }


    const res = await fetch(`http:localhost:3000/api/job/${id}`);
    const data = await res.json();
    const job = data.data;
  //  console.log(job)
  //  console.log(user)
  

 

  return (
    <div className="min-h-screen flex justify-center items-start pt-12 px-4">
      <div className=" bg-amber-200 max-w-2xl w-full rounded-2xl shadow-lg p-8 space-y-5">
   
        <h1 className="text-2xl font-bold text-blue-700">{job.title}</h1>

        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full">
            {job.location}
          </span>
          <span className="bg-green-50 text-green-600 px-3 py-1 rounded-full">
            {job.job_type}
          </span>
        </div>

      
        <div className="text-xl font-semibold text-green-700">
          ₹ {job.salary?.toLocaleString?.() || job.salary}
        </div>

      
        <div>
          <h3 className="text-lg font-medium mb-2 text-gray-700">Job Description</h3>
          <p className="text-gray-600 leading-relaxed">{job.description}</p>
        </div>

      
        <div className="pt-6 border-t border-gray-200">
          <EditDeleteJob job={job} />

           <ApplyDeleteButton  job={job} hasapplied={userHasApplied}  />
        </div>
      </div>
    </div>
  );
};

export default Detail;
