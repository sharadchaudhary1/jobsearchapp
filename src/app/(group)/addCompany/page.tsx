//@ts-nocheck
"use client"
import { redirect } from 'next/navigation'
import React, { useState } from 'react'

const AddCompany = () => {
    const[name,setName]=useState("")
    const [description,setDescription]=useState("")

   async function handlecompany(e){
    e.preventDefault()

    const res=await fetch("/api/company",{
        method:"POST",   headers: {
    "Content-Type": "application/json",
  },

        body:JSON.stringify({
            name,
            description,
        })
    })

    const data= await res.json()

    if(data.success){
      alert("company created successfully")
      redirect('/')
    }
    else{
      alert("company is not created ")
    }
    }
  return (
    <div>
        <form className='flex flex-col mt-5 gap-10 mx-5' >
      <input type='text' className='border px-3 py-2' value={name} onChange={(e)=>{setName(e.target.value)}} placeholder='add company Name'/>
     
      <input type='text '  className='border px-3 py-2 rounded ' value={description} onChange={(e)=>{setDescription(e.target.value)}} placeholder='add description about your company '/>
      <button className='bg-green-500 rounded px-3 py-2 w-auto h-10' onClick={handlecompany}> register a company </button>
     
    </form>


    </div>
  )
}

export default AddCompany