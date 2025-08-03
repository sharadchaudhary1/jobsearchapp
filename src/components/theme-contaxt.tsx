//@ts-nocheck
import { Theme } from "@radix-ui/themes";
import { createContext, useState } from "react";

 export const context=createContext()

export default function ThemeContext({children}){

    const [isDark,setIsDark]=useState(false)

return(
    <Theme appearance="dark" value={{isDark,setIsDark}} >
        {children}
    </Theme>
)
}