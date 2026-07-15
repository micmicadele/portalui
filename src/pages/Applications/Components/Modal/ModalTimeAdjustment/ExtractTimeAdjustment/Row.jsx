import { DateFormatter } from "@utils/DateFormatter";
import { StatusRemarks } from "@utils/StatusRemarks";
import React from "react";

const Row = ({
  RecordNo,
  adjDate,
  Descript,
  Details,
  Mins,
  Days,
  Reason,
  HrRemarks,
  Status,
}) => {
  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
      <td className="px-3 py-1 w-[100px]">{RecordNo}</td>
      <td
        scope="row"
        className="p-2 font-medium  whitespace-nowrap dark:text-white"
      >
        {DateFormatter(adjDate, "short")}
      </td>
      <td className="px-3 py-1">{Descript}</td>
      <td className="px-3 py-1">{Details}</td>
      <td className="px-3 py-1">{Mins}</td>
      <td className="px-3 py-1">{Days}</td>
      <td className="px-3 py-1">{Reason}</td>
      <td className="px-3 py-1 max-w-[140px]">{HrRemarks}</td>
      <td className="px-3 py-1">{Status}</td>
    </tr>
  );
};

export default Row;
