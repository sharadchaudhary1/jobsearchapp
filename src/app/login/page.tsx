

//@ts-nocheck
"use client"

import Link from 'next/link'
import { redirect } from 'next/navigation'
import React, { useState } from 'react'

const Login = () => {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")

    
    async function handlelogin(e){
        e.preventDefault()

        const res=await fetch("http://localhost:3000/api/login",{
            method:"POST",
            body:JSON.stringify({
                email,
                password,
            })
        })
        const data = await res.json()
        if(data.success){
            alert("authorized user ")
            redirect("/")
        }
        else{
            alert("unauthorized")
        }
     
    }

  return (  
    <div className="flex justify-center items-center min-h-screen bg-slate-700">

        
      <form onSubmit={handlelogin} className="bg-gray-400 shadow-lg rounded-lg p-8 w-full max-w-sm space-y-6">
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
          className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
        >
          Login
        </button>

        <p className="text-center text-sm text-gray-600">
          Don&apos;t have an account?{' '}
          <Link href="/signup" className="text-blue-600 hover:underline">
            Signup
          </Link>
        </p>
      </form>
    </div>
  )
}

export default Login
