import { DateFormatter } from "@utils/DateFormatter";
import { LvParse } from "@utils/LvParse";
import { StatusRemarks } from "@utils/StatusRemarks";
import React from "react";

const Row = ({
  RecordNo,
  DateFiled,
  LeaveType,
  StartDate,
  EndDate,
  NoOfDays,
  Reason,
  LastApprover,
  FinalStatus,
}) => {
  console.log(LvParse(LeaveType));
  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
      <td className="px-3 py-1 w-[100px]">{RecordNo}</td>
      <td
        scope="row"
        className="p-2 font-medium  whitespace-nowrap dark:text-white"
      >
        {DateFormatter(DateFiled, "short")}
      </td>
      <td className="px-3 py-1">{LvParse(LeaveType)}</td>
      <td className="px-3 py-1">{DateFormatter(StartDate, "short")}</td>
      <td className="px-3 py-1">{DateFormatter(EndDate, "short")}</td>
      <td className="px-3 py-1 w-[100px]">{NoOfDays}</td>
      <td className="px-3 py-1">{Reason}</td>
      <td className="px-3 py-1 max-w-[140px]">
        {StatusRemarks(FinalStatus, LastApprover)}
      </td>
    </tr>
  );
};

export default Row;
