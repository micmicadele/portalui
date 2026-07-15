import React from "react";
const ConcernSkeleton = () => {
  return (
    <div className="py-1">
      <div className="animate-pulse flex gap-2 mx-2">
        <div className="rounded-full w-[50px] animate-pulse"></div>
        <div className="flex flex-col max-w-[500px] animate-pulse">
          <div className="text-lg font-semibold animate-pulse"></div>
          <div className="text-black text-sm font-sans font-bold bg-gray-300 rounded-lg p-2 mt-1 text-justify animate-pulse"></div>
        </div>
      </div>
    </div>
  );
};

export default ConcernSkeleton;
