"use client"
import { useRouter } from "next/navigation"


export default function Companies(){
    const router=useRouter()

    function handleCompanies(){
        router.push('/company')
    }

    return (
        <div>
           <button
  onClick={handleCompanies}
  className="px-4 py-2 rounded-lg bg-green-500 hover:bg-green-600 active:scale-95 text-white font-medium shadow-md transition-all duration-200 ease-in-out w-full sm:w-auto"
>
  Companies
</button>

        </div>
    )
}