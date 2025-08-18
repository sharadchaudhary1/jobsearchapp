//@ts-nocheck
"use client";
import { createContext, useEffect, useState } from "react";
import Header from "./Header/page";

export const UserContext = createContext();

export default  function Layout({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    async function getUser() {
      const res = await fetch("/api/currentUser");
      const data = await res.json();
      
     
      if (data.success) {
        // setUser(data.user);
         setUser(data?.user);
      }
    }
    getUser();
  },[]);


  return (
    <div>
      <UserContext.Provider value={{ user, setUser }}>
        <Header/>
        {children}
      </UserContext.Provider>
    </div>
  );
}
