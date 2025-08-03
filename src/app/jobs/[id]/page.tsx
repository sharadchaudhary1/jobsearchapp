//@ts-nocheck
import React from 'react'
const Detail =async ({params}) => {
     
    const {id}=params

    const res=await fetch(`http://localhost:3000/api/job/${id}`)
    const data=await res.json()
    
      
    const job=data.data;
 

  return (
    <div>
    <h2>{job.title} </h2>
    <p>{job.location} </p>
          

    </div>
  )
}

export default Detail