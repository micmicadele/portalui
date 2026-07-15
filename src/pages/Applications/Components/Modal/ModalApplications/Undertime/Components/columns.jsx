import { DateFormatter, DateTimeDisplay } from "@utils/DateFormatter";
import {
  getStatusRemarks,
  getStatusClass,
  convertDays,
} from "../../hooks/useColumn";

const columns = [
  {
    name: "Record#",
    required: true,
    label: "Record#",
    field: "RecordNo",
    width: "95px",
    selector: (row) => row.RecordNo,
    sortable: true,
  },
  {
    name: "Date Filed",
    required: true,
    label: "Date Filed",
    field: "DateFiled",
    width: "115px",
    selector: (row) => DateFormatter(row.DateFiled, "short"),
    sortable: true,
  },
  {
    name: "From",
    required: true,
    label: "From",
    field: "StartDate",
    width: "120px",
    cell: (row) => (
      <td className="text-center">{DateTimeDisplay(row.StartDate)}</td>
    ),
    sortable: true,
  },
  {
    name: "To",
    required: true,
    label: "To",
    field: "EndDate",
    width: "120px",
    cell: (row) => (
      <td className="text-center">{DateTimeDisplay(row.EndDate)}</td>
    ),
    sortable: true,
  },
  {
    name: "Purpose/Reason",
    required: true,
    label: "Purpose/Reason",
    field: "Purpose",
    width: "375px",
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
