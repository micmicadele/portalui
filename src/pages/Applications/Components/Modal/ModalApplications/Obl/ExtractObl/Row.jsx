import { DateFormatter, DateTimeDisplay } from "@utils/DateFormatter";
import { StatusRemarks } from "@utils/StatusRemarks";
import React from "react";

const Row = ({
  RecordNo,
  DateFiled,
  OBDate,
  Purpose,
  Remarks,
  FinalStatus,
}) => {
  //Datetime and start time and end time
  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
      <td className="px-3 py-1 w-[100px]">{RecordNo}</td>
      <td
        scope="row"
        className="p-2 font-medium  whitespace-nowrap dark:text-white"
      >
        {DateFormatter(DateFiled, "short")}
      </td>
      <td className="px-3 py-1">{DateTimeDisplay(OBDate, "short")}</td>
      <td className="px-3 py-1 max-w-[200px]">{Purpose}</td>
      <td className="px-3 py-1 max-w-[120px]">
        {StatusRemarks(FinalStatus, Remarks)}
      </td>
    </tr>
  );
};

export default Row;
