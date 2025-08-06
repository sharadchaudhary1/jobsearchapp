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
        <button onClick={viewdetails} className='bg-red-400 px-3 py-2 rounded'>Details</button>
    </div>
  )
}

export default Details;