import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import useDarkMode from "@hooks/useDarkMode";

const Table = ({
  columns,
  row,
  noDataText,
  setSelectedRows,
  clearSelectedRows,
}) => {
  const [pending, setPending] = useState(true);
  const [rows, setRows] = useState([]);
  const { isDarkMode } = useDarkMode();

  const handleChange = ({ selectedRows }) => {
    setSelectedRows(selectedRows);
  };

  useEffect(() => {
    setPending(true);
    const timeout = setTimeout(() => {
      setRows(row);
      setPending(false);
    }, 500);
    return () => clearTimeout(timeout);
  }, [row]);

  const customStyles = {
    table: {
      style: {
        width: "100%",
      },
    },
    tableWrapper: {
      style: {
        width: "100%",
      },
    },
    headCells: {
      style: {
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
    cells: {
      style: {
        whiteSpace: "normal",
        wordBreak: "break-word",
      },
    },
  };

  return (
    <>
      <div className="relative overflow-x-auto sm:rounded-lg p-2 w-full">
        <DataTable
          columns={columns}
          data={rows}
          progressPending={pending}
          selectableRows
          paginationPerPage={50}
          paginationRowsPerPageOptions={[50]}
          onSelectedRowsChange={handleChange}
          clearSelectedRows={clearSelectedRows}
          theme={isDarkMode ? "dark" : "default"}
          customStyles={customStyles}
          noDataComponent={
            <div className="p-[20px] text-red">{noDataText}</div>
          }
        />
      </div>
    </>
  );
};

export default Table;
