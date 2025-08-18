//@ts-nocheck
"use client"
export default function DeleteCompanyButton({id}){
    console.log(id)
    async function handleDelete(){
        const res=await fetch("/api/company/"+id ,{
            method :"DELETE"
        })
        const data=await res.json()
        console.log(data)
        if(data.success){
            alert("company deleted")
        }

    }
    return (
        <button className="bg-red-400 px-2 py-1 rounded hover:bg-red-500 " onClick={handleDelete}>
            Delete company
        </button>
    )
}