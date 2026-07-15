import React from "react";
import iconUser from "@assets/user_missing.svg";

const UserMissing = () => {
  return (
    <div className="h-[full]  flex items-center justify-center overflow-hidden">
      <div className="flex flex-col -mt-[150px]">
        <img src={iconUser} alt="" className="w-[400px]" />
        <h2 className="text-center font-bold text-xl mt-10">
          <span className="text-indigo-600">User</span> do not
          <span className="text-indigo-600">exist</span>
        </h2>
      </div>
    </div>
  );
};

export default UserMissing;
