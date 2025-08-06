//@ts-nocheck
"use client"
// import { cookies } from 'next/headers'
import React from 'react'
import { handleLogout } from './action'

const Logout = () => {

//   async function handlelogout(){
      
//     const res=await fetch("/api/logout")

//    }
  return (
    <div>
      <button onClick={handleLogout} className='bg-blue-500 px-2 py-1 cursor-pointer rounded '>
         Logout
      </button>
    </div>
  )
}

export default Logout