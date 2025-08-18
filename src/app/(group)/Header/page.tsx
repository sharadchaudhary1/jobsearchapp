// @ts-nocheck
"use client"
// import { getUserFromCookies } from '@/helper';
// import { useRouter } from 'next/navigation';
// import React, { useContext, useEffect, useState } from 'react';
// import { UserContext } from '../layout';
// import Logout from '@/components/logout/logout';

// const Header = () => {
//   const [input,setInput]=useState("")
//   const [suggestion,setSuggestion]=useState([])
//   const router=useRouter()
    
//    const {user,setUser}=useContext(UserContext)
//    console.log(user)

//   useEffect(()=>{
//      async function getSuggestion(){
//       const res=await fetch("http://localhost:3000/api/search/suggestion?query="+input)
//       const data=await res.json()

//       if(data.success){
//         setSuggestion(data.suggestion)
//       }
//     }
//     if(input){
//       getSuggestion()
//     }
//     else{
//       setSuggestion([])
//     }

//   },[input])

//      function handlelogin(){
        
//       router.push("/login")
//      }

//      function handleAddJob(){
      
//       router.push("/add-job")
//      }

//      function handleCompany(){
//       router.push('/addCompany')
//      }

//   return (
//     <div className="bg-blue-600 h-20 w-full ">
//       <div className="flex items-center justify-between max-w-6xl mx-auto h-full px-6">
//         <form action="/search" className="flex items-center">
//           <input
//             type="text"
//             name="query"
//             value={input}
//             onChange={(e)=>{setInput(e.target.value)}}
//             placeholder="Search jobs here..."
//             className="border border-gray-300 rounded-md px-4 py-2  focus:ring-2 focus:ring-blue-300 transition"
//           />
//         </form>


//        { !user? <button onClick={handlelogin} className="bg-white text-blue-600 font-semibold px-5 py-2 pointer rounded-md hover:bg-blue-100 transition">
//           Login
//         </button> :<Logout/>}
//           {user?.role=="Businessman" && (user.company)?<button onClick={handleAddJob} className='bg-green-500 pointer rounded px-3 py-1 '> Add JOb </button>:""}
//           {user?.role=="Businessman" && (!user.company)?  <button onClick={handleCompany} className=' px-3 py-2 rounded bg-red-500'>add company</button>:''}
//       </div>
//     </div>
//   );
// };

// export default Header;



import { getUserFromCookies } from '@/helper';
import { useRouter } from 'next/navigation';
import React, { useContext, useEffect, useState } from 'react';
import { UserContext } from '../layout';
import Logout from '@/components/logout/logout';
import Link from 'next/link';
import Companies from '@/components/comapnies-btn';

const Header = () => {
  const [input, setInput] = useState('');
  const [suggestion, setSuggestion] = useState([]);
  const router = useRouter();

  const { user, setUser } = useContext(UserContext);

  useEffect(() => {
    async function getSuggestion() {
      const res = await fetch(`http://localhost:3000/api/search/suggestion?query=${input}`);
      const data = await res.json();
      console.log(data)

      if (data.success) {
        setSuggestion(data.suggestion);
      }
    }

    if (input) {
      getSuggestion();
    } else {
      setSuggestion([]);
    }
  }, [input]);

  const handleLogin = () => router.push('/login');
  const handleAddJob = () => router.push('/add-job');
  const handleCompany = () => router.push('/addCompany');

  return (
    <header className="bg-blue-600 shadow-md sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">
    
        <Link href="/" className="text-white text-xl font-bold tracking-wide">
          JobPortal
        </Link>

      
        <form action="/search" className="relative w-full bg-gray-100 max-w-md mx-4">
          <input
            type="text"
            name="query"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search jobs..."
            className="w-full px-4 py-2 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
          />  
    
       
          {suggestion.length > 0 && (
            <ul className="absolute bg-white shadow-md mt-1 rounded-md max-h-48 overflow-y-auto z-10 w-full">
              {suggestion.map((sug, i) => (
                <li key={i} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  {sug}
                </li>
              ))}
            </ul>
          )}
         </form>

      
        <div className="flex items-center gap-3">
          {!user ? (
            <button
              onClick={handleLogin}
              className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-md hover:bg-blue-100 transition"
            >
              Login
            </button>
          ) : (
            <>
           
              <Logout />

          

            
              {user.role === "Businessman" && (
                <>
                  {user.company ? (
                    <button
                      onClick={handleAddJob}
                      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                    >
                      Add Job
                    </button>
                  ) : (
                    <button
                      onClick={handleCompany}
                      className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 transition"
                    >
                      Add Company
                    </button>
                  )}
                </>
              )}
            </>
          )}
        </div>
                 <Companies/>
      </div>
    </header>
  );
};

export default Header;
