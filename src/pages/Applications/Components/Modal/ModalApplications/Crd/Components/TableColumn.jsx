import { DateFormatter, DateTimeDisplay } from "@utils/DateFormatter";
import { useState } from "react";
import PrintIcon from "@mui/icons-material/Print";
import { instance } from "@lib/axios";
import { useReactToPrint } from "react-to-print";
import { getStatusRemarks, getStatusClass } from "../../hooks/useColumn";

const TableColumn = (printComponent) => {
  const [list, setList] = useState("");
  const status = (done, remarks) => {
    const status = { 0: "Waiting for approval", 1: remarks, 2: remarks };

    return status[done];
  };

  const print = useReactToPrint({
    content: () => printComponent.current,
  });

  const handlePrint = async (empid, refno) => {
    const response = await instance.get(`api/extractCrd/${empid}/${refno}`);
    setList(response);
    await print();
  };

  const status_color = (done) => {
    const status_color = {
      0: "px-3 py-1 m-1 max-w-[140px] font-semibold bg-orange-600 text-white rounded-md",
      1: "px-3 py-1 m-1 max-w-[140px] font-semibold bg-green-600 text-white rounded-md",
      2: "px-3 py-1 m-1 max-w-[140px] font-semibold bg-red-600 text-white rounded-md",
    };

    return status_color[done];
  };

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
      cell: (row) => <td>{DateFormatter(row.DateFiled, "short")}</td>,
      sortable: true,
    },
    {
      name: "Scheduled Date",
      required: true,
      label: "Scheduled Date",
      field: "StartDate",
      width: "120px",
      cell: (row) => (
        <td className="text-center">
          {DateTimeDisplay(row.StartDate, "long")}
        </td>
      ),
    },
    {
      name: "New Rest Day",
      required: true,
      label: "New Rest Day",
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
    {
      name: "Action",
      label: "Action",
      width: "80px",
      cell: (row) => (
        <PrintIcon
          onClick={() => handlePrint(row.EmpId, row.RecordNo)}
          className="hover:cursor-pointer"
        />
      ),
    },
  ];

  return { columns, list };
};

export default TableColumn;
