import { DateFormatter } from "@utils/DateFormatter";
const status = (done) => {
  const status = {
    0: "For BM APPROVAL",
    1: "For H.R APPROVAL",
    2: "For ERM APPROVAL",
    3: "For RSD APPROVAL",
    6: "FINALIZED DTR ALREADY",
    7: "DISAPPROVED",
    8: "LATE APPROVAL",
  };

  return status[done];
};

const status_color = (done) => {
  const status_color = {
    0: "px-3 py-1 m-1 max-w-[140px] font-semibold bg-orange-600 text-white rounded-md",
    1: "px-3 py-1 m-1 max-w-[140px] font-semibold bg-orange-600 text-white rounded-md",
    2: "px-3 py-1 m-1 max-w-[140px] font-semibold bg-orange-600 text-white rounded-md",
    3: "px-3 py-1 m-1 max-w-[140px] font-semibold bg-orange-600 text-white rounded-md",
    6: "px-3 py-1 m-1 max-w-[140px] font-semibold bg-green-600 text-white rounded-md",
    7: "px-3 py-1 m-1 max-w-[140px] font-semibold bg-red-600 text-white rounded-md",
    8: "px-3 py-1 m-1 max-w-[140px] font-semibold bg-red-600 text-white rounded-md",
  };

  return status_color[done];
};

const columns = [
  {
    name: "Record#",
    required: true,
    label: "Record#",
    field: "adjid",
    width: "100px",
    selector: (row) => row.adjid,
    sortable: true,
  },
  {
    name: "Adj Date",
    required: true,
    label: "Adj Date",
    field: "dateencode",
    width: "120px",
    selector: (row) => DateFormatter(row.adjdate, "short"),
    sortable: true,
  },
  {
    name: "Description",
    required: true,
    label: "Description",
    field: "Description",
    selector: (row) => row.Description,
  },
  {
    name: "Details",
    required: true,
    label: "Details",
    field: "otdetails",
    selector: (row) => row.otdetails,
  },
  {
    name: "Minutes",
    required: true,
    label: "Minutes",
    field: "min",
    width: "100px",
    selector: (row) => row.min,
    sortable: true,
  },
  {
    name: "Days",
    required: true,
    label: "Days",
    field: "day",
    width: "90px",
    selector: (row) => row.day,
    sortable: true,
  },
  {
    name: "Reason",
    required: true,
    label: "Reason",
    field: "reason",
    cell: (row) => <td className="max-w-[140px]">{row.reason}</td>,
  },
  {
    name: "Remarks",
    required: true,
    label: "Remarks",
    field: "remarks",
    cell: (row) => <td className="max-w-[140px]">{row.remarks}</td>,
  },
  {
    name: "Status",
    required: true,
    label: "Status",
    field: "status",
    cell: (row) => (
      <td className={status_color(row.status)}>{status(row.status)}</td>
    ),
    sortable: true,
  },
];
export default columns;
