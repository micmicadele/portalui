import { DateFormatter, DateTimeDisplay } from "@utils/DateFormatter";
import PrintIcon from "@mui/icons-material/Print";
import {
  getStatusRemarks,
  getStatusClass,
  convertDays,
} from "../../hooks/useColumn";

const TableColumns = (handlePrint) => {
  return [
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
      name: "Origin",
      required: true,
      label: "Origin",
      field: "Origin",
      selector: (row) => row.Origin,
      sortable: true,
    },
    {
      name: "Destination",
      required: true,
      label: "Destination",
      field: "Destination",
      selector: (row) => row.Destination,
      sortable: true,
    },
    {
      name: "No. Day(s)",
      required: true,
      label: "No. Day(s)",
      field: "NoOfDays",
      width: "90px",
      selector: (row) => convertDays(row.NoOfDays),
    },
    {
      name: "Purpose",
      required: true,
      label: "Purpose",
      field: "Purpose",
      width: "80px",
      selector: (row) => row.Purpose,
    },
    {
      name: "OB DATE",
      required: true,
      label: "OB DATE",
      field: "EndDate",
      width: "115px",
      selector: (row) => DateFormatter(row.StartDate, "short"),
      sortable: true,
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
    {
      name: "Print",
      label: "Print",
      width: "70px",
      cell: (row) => (
        <button
          className="bg-transparent"
          onClick={async () => await handlePrint(row.RecordNo)}
        >
          <PrintIcon />
        </button>
      ),
    },
  ];
};

// const columns = [
//   {
//     name: "Record#",
//     required: true,
//     label: "Record#",
//     field: "RecordNo",
//     selector: (row) => row.RecordNo,
//     sortable: true,
//   },
//   {
//     name: "Date Filed",
//     required: true,
//     label: "Date Filed",
//     field: "DateFiled",
//     selector: (row) => DateFormatter(row.DateFiled, "short"),
//     sortable: true,
//   },
//   {
//     name: "Origin",
//     required: true,
//     label: "Origin",
//     field: "Origin",
//     selector: (row) => row.Origin,
//     sortable: true,
//   },
//   {
//     name: "Destination",
//     required: true,
//     label: "Destination",
//     field: "Destination",
//     selector: (row) => row.Destination,
//     sortable: true,
//   },
//   {
//     name: "No. Day(s)",
//     required: true,
//     label: "No. Day(s)",
//     field: "NoOfDays",
//     width: "90px",
//     selector: (row) => convert_days(row.NoOfDays),
//   },
//   {
//     name: "Purpose",
//     required: true,
//     label: "Purpose",
//     field: "Purpose",
//     width: "60px",
//     selector: (row) => row.Purpose,
//   },
//   {
//     name: "OB DATE AND TIME",
//     required: true,
//     label: "OB DATE AND TIME",
//     field: "EndDate",
//     selector: (row) => DateFormatter(row.EndDate, "short"),
//     sortable: true,
//   },
//   {
//     name: "Status",
//     required: true,
//     label: "Status",
//     field: "FinalStatus",
//     width: "200px",
//     cell: (row) => (
//       <td className={status_color(row.FinalStatus)}>
//         {status(row.FinalStatus, row.Remarks)}
//       </td>
//     ),
//     sortable: true,
//   },
//   {
//     name: "Action",
//     label: "Action",
//   },
// ];

export default TableColumns;
