import React from "react";
import { DefaultDateToday, TimeFormatter } from "@utils/DateFormatter";
import ClickToLog from "./ClickToLog";

const Logs = ({ logs, time }) => {
  return (
    <div className="w-full px-3 pb-3 py-1">
      <div className="px-3 w-full bg-gray-50 dark:bg-dark-light rounded-3xl mt-2">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold p-2">Today's Logs</h3>
          <span className=" text-[12px] rounded-full bg-sky-600 px-2 py-1 text-white font-bold tracking-wide">
            {DefaultDateToday("normal")}
          </span>
        </div>

        <div
          className="p-2 flex justify-between items-center"
          data-tut="user-log"
        >
          <div className="flex gap-2 mr-2">
            <div className="flex-1 w-[50px]">In 1:</div>
            <div>{logs?.in1 ? TimeFormatter(logs?.in1) : "--:--:--"}</div>
          </div>
          <div className="flex gap-2">
            <div className="flex-1 w-[50px]">Out 1:</div>
            <div>{logs?.out1 ? TimeFormatter(logs?.out1) : "--:--:--"}</div>
          </div>
        </div>

        <div className="h-[1px] w-full bg-gray-200 dark:border-dark"></div>

        <div className="p-2 flex justify-between items-center">
          <div className="flex gap-2 mr-2">
            <div className="flex-1 w-[50px]">In 2:</div>
            <div>{logs?.in2 ? TimeFormatter(logs?.in2) : "--:--:--"}</div>
          </div>
          <div className="flex gap-2">
            <div className="flex-2 w-[50px]">Out 2:</div>
            <div>{logs?.out2 ? TimeFormatter(logs?.out2) : "--:--:--"}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Logs;
