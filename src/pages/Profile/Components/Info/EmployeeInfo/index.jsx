import React from "react";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";

const EmployeeInfo = ({
  name,
  username,
  division,
  position,
  department,
  email,
}) => {
  return (
    <div className="flex flex-col">
      <div className="flex items-center gap-2 xs:bg-red-300">
        <h6 className="font-bold text-xl">{name}</h6>
        <span className="text-sm text-black/70 dark:text-dark dark:text-opacity-50">
          @{username}
        </span>
        <div className="flex gap-2 text-sm text-black/70 dark:text-dark dark:text-opacity-50">
          {email && (
            <>
              <div>
                <EmailOutlinedIcon sx={{ fontSize: "inherit" }} />
              </div>
              <span>{email}</span>
            </>
          )}
        </div>
      </div>
      <div className="flex gap-1 mt-1">
        <div className="text-[11px] rounded-full flex text-center justify-center items-center bg-indigo-600 px-2 py-1 text-white font-bold tracking-wide ">
          {division}
        </div>
        <div className="text-[11px] rounded-full flex text-center justify-center items-center bg-amber-600 px-2 py-1 text-white font-bold tracking-wide ">
          {department}
        </div>
        <div className="text-[11px] rounded-full flex text-center justify-center items-center bg-green-600 px-2 py-1 text-white font-bold tracking-wide ">
          {position}
        </div>
      </div>
      <div className="flex justify-between mt-1"></div>
    </div>
  );
};

export default EmployeeInfo;
