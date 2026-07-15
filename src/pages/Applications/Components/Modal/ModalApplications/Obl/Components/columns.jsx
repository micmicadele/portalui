import { DateFormatter, DateTimeDisplay } from "@utils/DateFormatter";
import { getStatusRemarks, getStatusClass } from "../../hooks/useColumn";

const columns = [
  {
    name: "Record#",
    required: true,
    label: "Record#",
    field: "RecordNo",
    width: "120px",
    selector: (row) => row.RecordNo,
    sortable: true,
  },
  {
    name: "Date Filed",
    required: true,
    label: "Date Filed",
    field: "DateFiled",
    width: "115px",
    cell: (row) => <td>{DateFormatter(row.DateFiled, "short")}</td>,
    sortable: true,
  },
  {
    name: "Start Date",
    required: true,
    label: "Start Date",
    field: "StartDate",
    width: "120px",
    cell: (row) => (
      <td className="text-center">{DateTimeDisplay(row.StartDate, "long")}</td>
    ),
  },
  {
    name: "End Date",
    required: true,
    label: "End Date",
    field: "EndDate",
    width: "120px",
    cell: (row) => (
      <td className="text-center">{DateTimeDisplay(row.EndDate, "long")}</td>
    ),
  },
  {
    name: "Purpose",
    required: true,
    label: "Purpose",
    field: "Purpose",
    cell: (row) => <td>{row.Purpose}</td>,
  },
  {
    name: "Status",
    required: true,
    label: "Status",
    field: "FinalStatus",
    width: "200px",
    cell: (row) => (
      <td className={getStatusClass(row.FinalStatus)}>
        {getStatusRemarks(row.FinalStatus, row.Remarks)}
      </td>
    ),
    sortable: true,
  },
];

export default columns;
