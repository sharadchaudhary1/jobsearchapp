//@ts-nocheck

export default async function JobApplyButton({job}){
    function handleSubmit(){
     const res=await fetch("/api/job/apply"+job?.id)
     const data=await res.json();

     if(data.success){
        alert("applied successfully")
     }

     else{
        alert("some error occur try again for apply")
     }
    }

    return(
        <button className="bg-blue-500" onClick={handleSubmit}>
            Apply
        </button>
    )
}