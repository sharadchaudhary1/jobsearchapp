// //@ts-nocheck



"use client";
import {Button, Card, RadioGroup, Slider, Text } from "@radix-ui/themes";
import { useSearchParams } from "next/navigation";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
// import { Button } from "@/components/ui/button";
// import { RadioGroup, RadioGroupItem } from "@radix-ui/react-radio-group";
// import { Label } from "@/components/ui/label";
// import { Slider } from "@/components/ui/slider";
import { MapPin, Clock, IndianRupee, Filter } from "lucide-react";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SideBar() {
  const searchParams = useSearchParams();
  // const jt = searchParams.get("jt");
  // const et = searchParams.get("et");
  const query = searchParams.get("query");
  const ms = searchParams.get("ms");

  const router = useRouter();

  // const [jobType, setJobType] = useState(jt || 'remote');
  const [jobType, setJobType] = useState('remote');

  // const [employmentType, setEmploymentType] = useState(et || "fulltime");
  const [employmentType, setEmploymentType] = useState("fulltime");

  const [minSalary, setMinSalary] = useState(ms || "100000");

  function handleSubmit(){
    // const url = "/search?q=${q}&jt=${jobType}&et=${employmentType}&ms=${minSalary};
    const url = `/search?query=${query}&ms=${minSalary}`;
    
    router.push(url)
  }

  // function handleTypeChange(e) {
  //   console.log(e);
  // }
  return (

    <div className="w-full max-w-sm border-r border-gray-200 bg-gray-50/50 p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-6">
        <Filter className="h-5 w-5 text-blue-600" />
        <h2 className="text-lg font-semibold text-gray-900">Job Filters</h2>
      </div>

      {/* Job Type Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="h-4 w-4 text-blue-500" />
          <h3 className="text-sm font-medium text-gray-700">Work Location</h3>
        </div>
        
        <div className="space-y-3">
          {[
            { value: "Remote", label: "Remote", desc: "Work from anywhere" },
            { value: "On-site", label: "On-site", desc: "Office-based work" },
            { value: "Hybrid", label: "Hybrid", desc: "Mix of remote & office" }
          ].map((option) => (
            <div key={option.value} className="flex items-start space-x-3">
              <input
                type="radio"
                id={`job-${option.value}`}
                name="job_type"
                value={option.value}
                checked={jobType === option.value}
                onChange={(e) => setJobType(e.target.value)}
                className="mt-1 h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <div className="flex-1">
                <label 
                  htmlFor={`job-${option.value}`}
                  className="text-sm font-medium text-gray-900 cursor-pointer block"
                >
                  {option.label}
                </label>
                <p className="text-xs text-gray-500 mt-0.5">{option.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Employment Type Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="h-4 w-4 text-green-500" />
          <h3 className="text-sm font-medium text-gray-700">Employment Type</h3>
        </div>
        
        <div className="space-y-3">
          {[
            { value: "full-time", label: "Full-time", desc: "40+ hours/week" },
            { value: "part-time", label: "Part-time", desc: "Less than 40 hrs/week" },
            { value: "contractor", label: "Contractor", desc: "Project-based work" }
          ].map((option) => (
            <div key={option.value} className="flex items-start space-x-3">
              <input
                type="radio"
                id={`emp-${option.value}`}
                name="employment_type"
                value={option.value}
                checked={employmentType === option.value}
                onChange={(e) => setEmploymentType(e.target.value)}
                className="mt-1 h-4 w-4 text-green-600 border-gray-300 focus:ring-green-500"
              />
              <div className="flex-1">
                <label 
                  htmlFor={`emp-${option.value}`}
                  className="text-sm font-medium text-gray-900 cursor-pointer block"
                >
                  {option.label}
                </label>
                <p className="text-xs text-gray-500 mt-0.5">{option.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Salary Range Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="flex items-center gap-2 mb-4">
          <IndianRupee className="h-4 w-4 text-purple-500" />
          <h3 className="text-sm font-medium text-gray-700">Salary Range (per annum)</h3>
        </div>
        
        <div className="space-y-4">
          <input
            type="range"
            min="100000"
            max="2000000"
            step="100000"
            value={minSalary}
            onChange={(e)=>setMinSalary(e.target.value)}
       
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          />
          
          <div className="flex justify-between text-xs text-gray-500 font-medium">
            <span className="bg-gray-100 px-2 py-1 rounded">₹1L</span>
            <span className="bg-gray-100 px-2 py-1 rounded">₹20L</span>
          </div>
          
          <div className="text-center">
            <span className="text-sm text-gray-600">
              Selected: <span className="font-semibold text-purple-600">₹{minSalary} - ₹2000000</span>
            </span>
          </div>
        </div>
      </div>

      {/* Apply Filters Button */}
      <button 
        onClick={handleSubmit}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2 shadow-sm"
      >
        <Filter className="h-4 w-4" />
        Apply Filters
      </button>

      {/* Clear Filters */}
      <button 
        className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 font-medium py-2.5 px-4 rounded-lg transition-colors duration-200 bg-white"
        onClick={() => {
          setJobType("");
          setEmploymentType("");
      
        }}
      >
        Clear All Filters
      </button>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #8b5cf6;
          cursor: pointer;
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #8b5cf6;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}
