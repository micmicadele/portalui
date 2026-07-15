import React from "react";

const SkeletonCreds = () => {

return (
        
    <div className="w-full px-3 pb-3 py-1 animate-pulse">
    <div className="px-3 w-full bg-gray-200 rounded-3xl dark:bg-gray-600">
    <div className="h-2.5 bg-gray-200 rounded-full dark:bg-gray-700 w-48 mb-4"></div>
        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[480px] mb-2.5"></div>
        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 mb-2.5"></div>
        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[440px] mb-2.5"></div>
        <div className="h-2 bg-gray-200 rounded-full dark:bg-gray-700 max-w-[460px] mb-2.5"></div>
    </div>
  </div>
    );
 
};

export default SkeletonCreds;
