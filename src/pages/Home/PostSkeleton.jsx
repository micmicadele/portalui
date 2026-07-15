import React from "react";
import { Avatar } from "@components/ui/Avatar";

const PostSkeleton = () => {
  return (
    <div className="p-4 flex text-[15px] animate-pulse cursor-pointer hover:bg-slate-100 dark:hover:bg-transparent duration-150 border-t dark:border-dark ">
      <div className="mr-3 shrink-0">
        <Avatar alt="Jess Profile Pic" />
      </div>
      <div className="w-full">
        <div className="flex gap-2 items-center justify-between">
          <div className="flex gap-2 items-center">
            <p className="font-bold text-primary-green bg-gray-300 dark:bg-gray-600 w-20 h-2.5"></p>
            <p className="text-gray-400 bg-gray-300 dark:bg-gray-600 w-20 h-2.5"></p>
            <p className="text-gray-400 bg-gray-300 dark:bg-gray-600 w-8 h-2.5"></p>
          </div>
        </div>

        <div className="mt-3">
          <p className="bg-gray-300 dark:bg-gray-600 w-[70%] h-2.5"></p>
          <p className="bg-gray-300 dark:bg-gray-600 w-[60%] h-2.5 mt-3"></p>
          <p className="bg-gray-300  dark:bg-gray-600 w-[45%] h-2.5 mt-3"></p>
        </div>

        {/* <div className="flex justify-around mt-3">
          <div className="flex items-center text-xs gap-2 cursor-pointer active:text-green-400 duration-250">
            <ModeCommentOutlinedIcon sx={{ fontSize: "15px" }} />
            <p>2,094</p>
          </div>
          <div className="flex items-center text-xs gap-2 cursor-pointer active:text-red-400 duration-250">
            <FavoriteBorderOutlinedIcon sx={{ fontSize: "15px" }} />
            <p>432</p>
          </div>
          <div className="flex items-center text-xs gap-2 cursor-pointer">
            <IosShareOutlinedIcon sx={{ fontSize: "15px" }} />
          </div>
        </div> */}
      </div>
    </div>
  );
};

export default PostSkeleton;
