import React from "react";
import { DateFormatter, DateTimeDisplay } from "@utils/DateFormatter";
const Row = ({
  RecordNo,
  DateFiled,
  NoOfDays,
  type,
  StartDate,
  EndDate,
  Purpose,
  FinalStatus,
  Remarks,
}) => {
  const status = (done, remarks) => {
    const status = { 0: "Waiting for approval", 1: remarks, 2: remarks };

    return status[done];
  };

  const convert_days = (day) => {
    return day == "n/a" ? "0" : day;
  };

  return (
    <tr className="bg-white">
      <td width="70" className="text-center">
        {RecordNo}
      </td>
      <td width="90" className="px-2 py-1 text-center">
        {DateFormatter(DateFiled, "short")}
      </td>
      <td width="80" className="text-center">
        {DateTimeDisplay(StartDate, "long")}
      </td>
      <td width="80" className="text-center">
        {DateTimeDisplay(EndDate, "long")}
      </td>
      <td width="90" className="px-2 py-1 text-center">
        {convert_days(NoOfDays)}
      </td>
      <td width="220" className="text-left">
        {Purpose}
      </td>
      <td width="200" className="text-left">
        {status(FinalStatus, Remarks)}
      </td>
    </tr>
  );
};

export default Row;
