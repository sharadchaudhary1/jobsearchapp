
"use client";

import AddData from "./action";




export default function AddDataButton() {


  const handleClick = async () => {
    const result = await AddData();

   
  };

  return (
    <div className="p-4">
      <button
        onClick={handleClick}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
      >
        Add Jobs to DB
      </button>
    
    </div>
  );
}
