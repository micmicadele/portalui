import React from "react";
import { DateFormatter, TimeFormatter } from "@utils/DateFormatter";
const Row = ({
  RecordNo,
  DateFiled,
  NoOfDays,
  type,
  StartTime,
  EndTime,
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
        {TimeFormatter(StartTime)}
      </td>
      <td width="80" className="text-center">
        {TimeFormatter(EndTime)}
      </td>
      <td width="265" className="text-left">
        {Purpose}
      </td>
      <td width="240" className="text-left">
        {status(FinalStatus, Remarks)}
      </td>
    </tr>
  );
};

export default Row;
