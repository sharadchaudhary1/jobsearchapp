//@ts-nocheck
"use client"
import React, { useState } from 'react';
import { MapPin, DollarSign, Clock, Briefcase, Heart, Share2, ExternalLink } from 'lucide-react';
import JobApplyButton from './job-apply-btn';


export default function OpeningsCard({ job, name }) {
  const [isSaved, setIsSaved] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  // Mock job data if not provided
  const mockJob = {
    title: "Senior Frontend Developer",
    description: "We are looking for a talented Senior Frontend Developer to join our dynamic team. You will be responsible for building scalable web applications using modern technologies like React, TypeScript, and Node.js. The ideal candidate should have 5+ years of experience and a passion for creating exceptional user experiences.",
    employment_type: "Full-time",
    location: "San Francisco, CA",
    salary: "$120,000 - $160,000",
    job_type: "Remote",
    company: name || "TechCorp",
    posted: "2 days ago",
    applicants: "24 applicants"
  };

  const currentJob = job || mockJob;
  const companyName = name || currentJob.company;

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  const handleApply = () => {
    // Mock apply functionality
    alert(`Applied to ${currentJob.title} at ${companyName}!`);
  };

  const handleShare = () => {
    // Mock share functionality
    alert("Job link copied to clipboard!");
  };

  const truncateDescription = (text, maxLength = 150) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden group">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-6 py-4">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-white text-lg font-semibold mb-1">
              Openings at {companyName}
            </h1>
            <p className="text-blue-100 text-sm">{currentJob.posted} • {currentJob.applicants}</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className={`p-2 rounded-full transition-colors duration-200 ${
                isSaved 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white/20 text-white hover:bg-white/30'
              }`}
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={handleShare}
              className="p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors duration-200"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Job Title */}
        <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-200">
          {currentJob.title}
        </h2>

        {/* Job Details Grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2 text-gray-600">
            <Briefcase className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium">{currentJob.employment_type}</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600">
            <Clock className="w-4 h-4 text-green-500" />
            <span className="text-sm font-medium">{currentJob.job_type}</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="w-4 h-4 text-red-500" />
            <span className="text-sm font-medium">{currentJob.location}</span>
          </div>
          
          <div className="flex items-center gap-2 text-gray-600">
            <DollarSign className="w-4 h-4 text-yellow-500" />
            <span className="text-sm font-medium">{currentJob.salary}</span>
          </div>
        </div>

        {/* Description */}
        <div className="mb-6">
          <p className="text-gray-700 leading-relaxed">
            {isExpanded ? currentJob.description : truncateDescription(currentJob.description)}
          </p>
          
          {currentJob.description.length > 150 && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-blue-600 hover:text-blue-800 text-sm font-medium mt-2 flex items-center gap-1"
            >
              {isExpanded ? 'Show less' : 'Read more'}
              <ExternalLink className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-25">
         <JobApplyButton  job={job} />
          
          <button className="px-6 py-3 border-2 border-gray-200 hover:border-blue-500 text-gray-700 hover:text-blue-600 font-semibold rounded-xl transition-all duration-200 hover:bg-blue-50">
            Learn More
          </button>
        </div>

        {/* Quick Stats */}
        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex justify-between items-center text-sm text-gray-500">
            <span>Quick Apply Available</span>
            <div className="flex items-center gap-4">
              <span>✓ Remote Friendly</span>
              <span>✓ Benefits Included</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}