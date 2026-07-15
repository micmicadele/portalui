import VisibilityIcon from "@mui/icons-material/Visibility";
import { Tooltip } from "@mui/material";

const user_columns = (handleUpdateUser, setUserData) => {
  const handleUser = (data) => {
    handleUpdateUser();
    setUserData(data);
  };
  const columns = [
    {
      name: "Name",
      required: true,
      label: "Name",
      cell: (row) => <div>{row.wname}</div>,
      sortable: true,
    },
    {
      name: "Department",
      required: true,
      label: "Department",
      cell: (row) => <div>{row.department}</div>,
      sortable: true,
    },
    {
      name: "Division",
      required: true,
      label: "Division",
      cell: (row) => <div>{row.division}</div>,
      sortable: true,
    },
    {
      name: "Action",
      required: true,
      cell: (row) => (
        <Tooltip title="View">
          <button
            onClick={() => {
              handleUser(row);
            }}
          >
            <VisibilityIcon />
          </button>
        </Tooltip>
      ),
    },
  ];

  return { columns };
};

export default user_columns;
