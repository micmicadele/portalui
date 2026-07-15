import { DateFormatter } from "@utils/DateFormatter";
import { getStatusRemarks, getStatusClass } from "../../hooks/useColumn";

const columns = [
  {
    name: "Record#",
    required: true,
    label: "Record#",
    field: "RecordNo",
    width: "100px",
    selector: (row) => row.RecordNo,
    sortable: true,
  },
  {
    name: "Date Filed",
    required: true,
    label: "Date Filed",
    field: "DateFiled",
    width: "140px",
    cell: (row) => <td>{DateFormatter(row.DateFiled, "short")}</td>,
    sortable: true,
  },
  {
    name: "Date",
    required: true,
    label: "Date",
    field: "trdate",
    width: "140px",
    cell: (row) => <td>{DateFormatter(row.trdate, "short")}</td>,
    sortable: true,
  },
  {
    name: "Reason",
    required: true,
    label: "Reason",
    field: "reason",
    cell: (row) => <td>{row.reason}</td>,
  },
  {
    name: "Status",
    required: true,
    label: "Status",
    field: "FinalStatus",
    width: "220px",
    cell: (row) => (
      <td className={getStatusClass(row.FinalStatus)}>
        {getStatusRemarks(row.FinalStatus, row.Remarks)}
      </td>
    ),
    sortable: true,
  },
];

export default columns;
