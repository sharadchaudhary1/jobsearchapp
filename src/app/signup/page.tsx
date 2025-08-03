


//@ts-nocheck
"use client"

import Link from 'next/link'
import React, { useState } from 'react'

const signup = () => {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")

    
    async function handleSignUp(e){
        e.preventDefault()

        const res=await fetch("http://localhost:3000/api/signup",{
            method:"POST",
            body:JSON.stringify({
                email,
                password,
            })
        })
        const data = await res.json()
        if(data.success){
            alert("authorized user ")
        }
        else{
            alert("unauthorized")
        }
     
    }

  return (  
    <div className="flex justify-center items-center min-h-screen bg-slate-700">

        
      <form onSubmit={handleSignUp} className="bg-white shadow-lg rounded-lg p-8 w-full max-w-sm space-y-6">
        <h2 className="text-2xl font-bold text-center text-gray-800">Login</h2>
        <input 
          type="email"
          name='email'
          value={email}
          onChange={(e)=>setEmail(e.target.value)}
          placeholder="Enter email or username"
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="password"
          name='password'
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          placeholder="Enter your password"
          className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
        >
        Signup
        </button>

        <p className="text-center text-sm text-gray-600">
          Already  have an account?{' '}
          <Link href="/login" className="text-blue-600 hover:underline">
            login
          </Link>
        </p>
      </form>
    </div>
  )
}

export default signup
