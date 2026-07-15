import { DateFormatter } from "@utils/DateFormatter";
import { LvParse } from "@utils/LvParse";
import React from "react";

const Row = ({
  Division,
  Lname,
  Fname,
  Positn,
  StartDate,
  EndDate,
  DateFiled,
  Reason,
  RecordNo,
  NoOfDays,
  LeaveType,
}) => {
  return (
    <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
      <td
        scope="row"
        className="p-2 font-medium  whitespace-nowrap dark:text-white"
      >
        {DateFormatter(DateFiled, "short")}
      </td>
      <td className="px-3 py-1">{Division}</td>
      <td className="px-3 py-1 text-center">
        <p className="text-black">
          {Lname}, {Fname}
        </p>
        <span className="text-[11px]">{Positn}</span>
      </td>
      <td className="px-3 py-1">{LvParse(LeaveType)}</td>
      <td className="px-3 py-1">{Reason}</td>

      <td className="px-3 py-1">{DateFormatter(StartDate)}</td>
      <td className="px-3 py-1">{DateFormatter(EndDate)}</td>
      <td className="px-3 py-1 text-center">{NoOfDays}</td>
      <td className="px-3 py-1 text-right" data-recordno={RecordNo}>
        <div className="flex gap-2 items-center">
          <input
            type="radio"
            name={`radio-button-${RecordNo}`}
            className="test"
            id="disapprove"
            value="disapprove"
          />
          <label htmlFor="disapprove">Disapprove</label>
        </div>
        <div className="flex gap-2 items-center">
          <input
            type="radio"
            name={`radio-button-${RecordNo}`}
            id="pending"
            className="test"
            value="pending"
          />
          <label htmlFor="pending">Pending</label>
        </div>
        <div className="flex gap-2 items-center">
          <input
            type="radio"
            name={`radio-button-${RecordNo}`}
            id="approve"
            className="test"
            value="approve"
          />
          <label htmlFor="approve">Approve</label>
        </div>
      </td>
    </tr>
  );
};

export default Row;
