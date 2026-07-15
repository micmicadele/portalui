import { DateFormatter } from "@utils/DateFormatter";
import { PayrollStatus } from "@utils/PayrollStatus";
import { StatusRemarks } from "@utils/StatusRemarks";
import React from "react";

const Row = ({
  adjid,
  adjdate,
  Description,
  adjDescription,
  min,
  day,
  reason,
  remarks,
  status,
}) => {
  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
      <td className="px-3 py-1 w-[100px]">{adjid}</td>
      <td
        scope="row"
        className="p-2 font-medium  whitespace-nowrap dark:text-white"
      >
        {DateFormatter(adjdate, "short")}
      </td>
      <td className="px-3 py-1">{Description}</td>
      <td className="px-3 py-1">{adjDescription}</td>
      <td className="px-3 py-1">{min}</td>
      <td className="px-3 py-1">{day}</td>
      <td className="px-3 py-1">{reason}</td>
      <td className="px-3 py-1 max-w-[140px]">{remarks}</td>
      <td className="px-3 py-1">{PayrollStatus(status)}</td>
    </tr>
  );
};

export default Row;
