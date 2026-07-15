import { DateFormatter } from "@utils/DateFormatter";
import { ParseCurrency } from "@utils/ParseCurrency";
import { StatusRemarks } from "@utils/StatusRemarks";
import React from "react";

const Row = ({
  LoanID,
  LDate,
  Descript,
  LoanAmt,
  LoanDue,
  LoanBal,
  Reason,
  Remarks,
  Done,
}) => {
  const status = { 0: "ON-GOING", 1: "DONE" };
  const status_color = {
    0: "px-3 py-1 max-w-[140px] font-semibold text-orange-600",
    1: "px-3 py-1 max-w-[140px] font-semibold text-green-600",
  };
  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
      <td className="px-3 py-1 w-[100px]">{LoanID}</td>
      <td
        scope="row"
        className="p-2 font-medium  whitespace-nowrap dark:text-white"
      >
        {DateFormatter(LDate, "short")}
      </td>
      <td className="px-3 py-1">{Descript}</td>
      <td className="px-3 py-1">{ParseCurrency(LoanAmt)}</td>
      <td className="px-3 py-1">{ParseCurrency(LoanDue)}</td>
      <td className="px-3 py-1">{ParseCurrency(LoanBal)}</td>
      <td className={status_color[Done]}>{status[Done]}</td>
    </tr>
  );
};

export default Row;
