//@ts-nocheck
"use client"
import { useRouter } from 'next/navigation'
import React from 'react'

const Details = ({id}) => {
    const router=useRouter()
   
    function viewdetails(){
   router.push(`/jobs/${id}` )
    }

  return (
    <div>
        <button onClick={viewdetails} 
        className="inline-block bg-blue-700 text-white text-sm px-4 py-2 rounded-xl font-semibold shadow-sm hover:bg-blue-800 transition">Details</button>
    </div>
  )
}

export default Details;