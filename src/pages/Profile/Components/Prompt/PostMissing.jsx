import React from "react";
import iconPost from "@assets/post_missing.svg";

const PostMissing = () => {
  return (
    <div className="h-[500px]  flex  justify-center overflow-hidden">
      <div className="flex flex-col mt-5">
        <img src={iconPost} alt="" className="w-[400px]" />
        <h2 className="text-center font-bold text-xl mt-10">
          <span className="text-indigo-600">User</span> has no
          <span className="text-indigo-600"> post.</span>
        </h2>
      </div>
    </div>
  );
};

export default PostMissing;
