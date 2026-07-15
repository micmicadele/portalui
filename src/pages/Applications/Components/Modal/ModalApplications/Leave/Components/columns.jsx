import { DateFormatter, DateTimeDisplay } from "@utils/DateFormatter";
import { getStatusRemarks, getStatusClass } from "../../hooks/useColumn";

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
    selector: (row) => DateFormatter(row.DateFiled, "short"),
    sortable: true,
  },
  {
    name: "Type",
    required: true,
    label: "Type",
    field: "type",
    width: "60px",
    selector: (row) => row.type,
  },
  {
    name: "From",
    required: true,
    label: "From",
    field: "StartDate",
    cell: (row) => <td>{DateTimeDisplay(row.StartDate)}</td>,
    sortable: true,
  },
  {
    name: "To",
    required: true,
    label: "To",
    field: "EndDate",
    cell: (row) => <td>{DateTimeDisplay(row.EndDate)}</td>,
    sortable: true,
  },
  {
    name: "Day(s)",
    required: true,
    label: "Day(s)",
    field: "NoOfDays",
    width: "70px",
    selector: (row) => row.NoOfDays,
  },
  {
    name: "Purpose/Reason",
    required: true,
    label: "Purpose/Reason",
    field: "Purpose",
    width: "240px",
    selector: (row) => row.Purpose,
  },
  {
    name: "Status",
    required: true,
    label: "Status",
    field: "FinalStatus",
    width: "250px",
    cell: (row) => (
      <td className={getStatusClass(row.FinalStatus)}>
        {getStatusRemarks(row.FinalStatus, row.Remarks)}
      </td>
    ),
    sortable: true,
  },
];

export default columns;
