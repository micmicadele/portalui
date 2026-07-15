import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import useDarkMode from "@hooks/useDarkMode";

const Table = ({
  columns,
  row,
  paginationPerPage,
  paginationRowsPerPageOptions,
  subHeaderComponent,
}) => {
  const [pending, setPending] = useState(true);
  const [rows, setRows] = useState([]);
  const { isDarkMode } = useDarkMode();
  useEffect(() => {
    const timeout = setTimeout(() => {
      setRows(row);
      setPending(false);
    }, 500);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <>
      <div className="relative dark:bg-dark dark:text-dark overflow-x-auto sm:rounded-lg p-2">
        <DataTable
          columns={columns}
          data={rows}
          progressPending={pending}
          highlightOnHover
          striped
          pagination
          theme={isDarkMode ? "dark" : "default"}
          subHeader={true}
          subHeaderComponent={subHeaderComponent}
          paginationPerPage={paginationPerPage}
          paginationRowsPerPageOptions={paginationRowsPerPageOptions}
        />
      </div>
    </>
  );
};

export default Table;
