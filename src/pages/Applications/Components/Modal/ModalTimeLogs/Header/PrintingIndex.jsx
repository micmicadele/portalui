import eg_logo from "@assets/logo/eg_logo.png";
import { DateFormatSlash, TimeLogsParse } from "../utils";
import React from "react";

const PrintingIndex = React.forwardRef((props, ref) => {
  const { data } = props;
  return (
    <>
      <div className="flex">
        <div className="w-[10%] bg-gray-400"></div>
        <div className="w-[90%] bg-gray-200 indent-4 py-1">
          <h1 className="font-bold text-md">
            DAILY TIME RECORD - Per Employees
          </h1>
        </div>
      </div>

      <div className="flex justify-between px-4">
        <div className="w-[200px] -mt-[55px]">
          <img src={eg_logo} alt="" className="object-cover" />
        </div>
        <div className="p-10 -mt-[4px]">
          <p>{data?.user?.Division}</p>
        </div>
      </div>

      <div className="flex justify-between px-4 -mt-10">
        <div>
          <div className="flex">
            <p className="w-[50px]">ID</p>:
            <p className="font-bold indent-3">{data?.user?.EmpID}</p>
          </div>
          <div className="flex">
            <p className="w-[50px]">Name</p>:
            <p className="font-bold indent-3 uppercase">
              {data?.user?.Wname.trim()}
            </p>
          </div>
        </div>
        <div>
          <div className="flex">
            <p className="w-[50px]">From</p>:
            <p className="font-bold indent-3">{DateFormatSlash(data?.from)}</p>
          </div>
          <div className="flex">
            <p className="w-[50px]">To</p>:
            <p className="font-bold indent-3 uppercase">
              {DateFormatSlash(data?.to)}
            </p>
          </div>
        </div>
      </div>
    </>
  );
});

export default PrintingIndex;
