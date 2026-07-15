import { DateFormatter, DateTimeDisplay } from "@utils/DateFormatter";
import { getStatusRemarks, getStatusClass } from "../../hooks/useColumn";

const columns = [
  {
    name: "Record#",
    required: true,
    label: "Record#",
    field: "RecordNo",
    selector: (row) => row.RecordNo,
    sortable: true,
  },
  {
    name: "Date Filed",
    required: true,
    label: "Date Filed",
    field: "DateFiled",
    selector: (row) => DateFormatter(row.DateFiled, "short"),
    sortable: true,
  },
  {
    name: "Start Date",
    required: true,
    label: "Start Date",
    field: "StartTime",
    cell: (row) => <td>{DateTimeDisplay(row.StartTime)}</td>,
    sortable: true,
  },
  {
    name: "End Date",
    required: true,
    label: "End Date",
    field: "EndTime",
    cell: (row) => <td>{DateTimeDisplay(row.EndTime)}</td>,
    sortable: true,
  },
  {
    name: "Purpose/Reason",
    required: true,
    label: "Purpose/Reason",
    field: "Purpose",
    width: "275px",
    cell: (row) => <td>{row.Purpose}</td>,
    selector: (row) => row.Purpose,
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
