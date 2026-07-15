import { DateFormatter } from "@utils/DateFormatter";
import { StatusRemarks } from "@utils/StatusRemarks";
import React from "react";

const Row = ({
  RecordNo,
  DateFiled,
  Projname,
  StartTime,
  EndTime,
  Reason,
  Remarks,
  FinalStatus,
}) => {
  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
      <td className="px-3 py-1 w-[100px]">{RecordNo}</td>
      <td
        scope="row"
        className="p-2 font-medium  whitespace-nowrap dark:text-white"
      >
        {DateFormatter(DateFiled, "short")}
      </td>
      <td className="px-3 py-1">{Projname}</td>
      <td className="px-3 py-1">{DateFormatter(StartTime, "short")}</td>
      <td className="px-3 py-1">{DateFormatter(EndTime, "short")}</td>
      <td className="px-3 py-1">{Reason}</td>
      <td className="px-3 py-1 max-w-[140px]">
        {StatusRemarks(FinalStatus, Remarks)}
      </td>
    </tr>
  );
};

export default Row;
