import React from "react";
import { ParseNumber } from "@utils/ParseNumber";

const CredentialContainers = ({ cred, year }) => {
  return (
    <>
      <div className="text-center bg-sky-600 rounded-lg text-white font-bold py-1 mt-2">
        For the year of {year}
      </div>
      <div className="p-2 grid grid-flow-row-col grid-cols-2 place-items-center">
        <div className="col">
          <div>Vacation Leave</div>
        </div>
        <div className="col">
          <div>Sick Leave</div>
        </div>
      </div>

      <div className="h-[1px] w-full bg-gray-200 dark:border-dark"></div>

      <div className="p-2 grid grid-flow-row-col grid-cols-2 place-items-center">
        <div className="col">
          <span className=" text-[15px] rounded-full bg-green-600 px-2 py-1 text-white font-bold tracking-wide">
            {ParseNumber(cred?.vl ? cred.vl : 0)}
          </span>
        </div>

        <div className="col">
          <span className=" text-[15px] rounded-full bg-green-600 px-2 py-1 text-white font-bold tracking-wide">
            {ParseNumber(cred?.sl ? cred.sl : 0)}
          </span>
        </div>
      </div>
    </>
  );
};

export default CredentialContainers;
