import { DateFormatter } from "@utils/DateFormatter";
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
    width: "115px",
    selector: (row) => DateFormatter(row.DateFiled, "short"),
    sortable: true,
  },
  {
    name: "Project Name",
    required: true,
    label: "Project Name",
    field: "Destination",
    width: "200px",
    selector: (row) => row.Destination,
    cell: (row) => <td>{row.Destination}</td>,
  },
  {
    name: "From",
    required: true,
    label: "From",
    field: "StartDate",
    width: "115px",
    selector: (row) => DateFormatter(row.StartDate, "short"),
    sortable: true,
  },
  {
    name: "To",
    required: true,
    label: "To",
    field: "EndDate",
    width: "115px",
    selector: (row) => DateFormatter(row.EndDate, "short"),
    sortable: true,
  },
  {
    name: "Purpose/Reason",
    required: true,
    label: "Purpose/Reason",
    field: "Purpose",
    width: "200px",
    selector: (row) => row.Purpose,
    cell: (row) => <td>{row.Purpose}</td>,
  },
  {
    name: "Status",
    required: true,
    label: "Status",
    field: "FinalStatus",
    cell: (row) => (
      <td className={getStatusClass(row.FinalStatus)}>
        {getStatusRemarks(row.FinalStatus, row.Remarks)}
      </td>
    ),
    sortable: true,
  },
];

export default columns;
