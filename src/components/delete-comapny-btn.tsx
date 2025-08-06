//@ts-nocheck
"use client"
export default function DeleteCompanyButton({id}){
    async function handleDelete(){
        const res=await fetch("/api/company"+id ,{
            method :"POST"
        })
        const data=await res.json()
        if(data.success){
            alert("company deleted")
        }

    }
    return (
        <button onClick={handleDelete}>
            Delete company
        </button>
    )
}