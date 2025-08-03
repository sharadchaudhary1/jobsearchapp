//@ts-nocheck
import Sidebar from "@/components/sidebar";




export default function Layout({children}) {
  return (
    <html lang="en">
      <body>
        <div className="flex gap-5">
        <Sidebar/>
        {children}
        </div>
        
      </body>
    </html>
  );
}
