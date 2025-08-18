//@ts-nocheck
export default async function ViewApplicants({params}){
   
    const {id}=await params
   

    const res=await fetch(`http://localhost:3000/api/view-applicants/`+id)
    const data=await res.json()
    console.log(data)


         const applicants=data.data
  
     
    console.log(applicants)

    
    return (
  <div className="max-w-3xl mx-auto mt-6 space-y-4">
    <h1 className="text-center font-bold"> Total applicants: {applicants.length} </h1>
    {applicants.map((applicant) => (
      <div
        key={applicant.id}
        className="bg-white shadow-md rounded-xl p-4 border border-gray-200 hover:shadow-lg transition"
      >
        <p className="text-sm text-gray-500">User ID</p>
        <p className="text-lg font-semibold text-gray-800">{applicant.user_id}</p>

        <div className="mt-2 border-t border-gray-100 pt-2">
          <p className="text-sm text-gray-500">Job ID</p>
          <p className="text-lg font-medium text-gray-700">{applicant.job_id}</p>
        </div>
      </div>
    ))}
  </div>
);

}