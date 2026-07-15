import React, { useEffect, useState } from "react";
import { timeSince } from "@utils/TimeSince";

const Header = ({ posted_by, username, created_at }) => {
  return (
    <>
      <div className="flex gap-2 items-center justify-between">
        <div className={`flex gap-2 items-center `}>
          <p className="font-bold text-primary-green">{posted_by}</p>
          <p className="text-gray-400 text-sm tracking-tighter">
            {timeSince(created_at)}
          </p>
        </div>
      </div>
      <p className="text-gray-400 mb-2">@{username}</p>
    </>
  );
};

export default Header;
