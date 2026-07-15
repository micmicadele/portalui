import { red } from "@mui/material/colors";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { usePostDeleteLeaveMutation } from "../Services/leaveSlice";
import { useState } from "react";

const TableData = () => {
  const [postDeleteLeave] = usePostDeleteLeaveMutation();
  const [mode, setMode] = useState("view");
  const [leave, setLeave] = useState([]);

  const content = (row) => {
    const isRescheduled = row.isRescheduled;
    if (isRescheduled == 0) {
      return (
        <>
          <button onClick={() => deleteLeave(row)} title="delete">
            <DeleteIcon sx={{ color: red[400] }} />
          </button>
        </>
      );
    } else if (isRescheduled == 2 || isRescheduled == 1) {
      // -- if Finalized
      return (
        <>
          <button onClick={() => updateLeave(row)} title="Edit">
            <EditIcon />
          </button>
        </>
      );
    }
  };

  const updateLeave = (row) => {
    setMode("edit");
    setLeave(row);
  };

  const deleteLeave = async (row) => {
    // -- For Calling delete api
    await postDeleteLeave(row);
  };

  const columns = [
    {
      name: "Leave From",
      required: true,
      label: "Leave From",
      field: "leaveFrom",
      format: (val) => `${val.leaveFrom}`,
      selector: (row) => row.leaveFrom,
      sortable: true,
    },
    {
      name: "Leave To",
      required: true,
      label: "Leave To",
      field: "leaveTo",
      format: (val) => `${val.leaveTo}`,
      selector: (row) => row.leaveTo,
      sortable: true,
    },
    {
      name: "Year",
      required: true,
      label: "Year",
      field: "nyear",
      format: (val) => `${val.nyear}`,
      selector: (row) => row.nyear,
      sortable: true,
    },
    {
      name: "Days",
      required: true,
      label: "Days",
      field: "totalLeave",
      format: (val) => `${val.totalLeave}`,
      selector: (row) => row.totalLeave,
      sortable: true,
    },
    {
      name: "Action",
      cell: (row) => content(row),
      button: true,
    },
  ];

  return { columns, mode, leave };
};

export default TableData;
