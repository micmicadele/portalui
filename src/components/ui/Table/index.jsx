import { useState, useEffect } from "react";
import DataTable from "react-data-table-component";
import useDarkMode from "@hooks/useDarkMode";

const Table = ({
  columns,
  row,
  paginationPerPage,
  paginationRowsPerPageOptions,
}) => {
  const [pending, setPending] = useState(true);
  const [rows, setRows] = useState([]);
  const [filterRow, setFilterRow] = useState([]);
  const { isDarkMode } = useDarkMode();

  const [filterText, setFilterText] = useState("");

  const FilterComponent = (
    <input
      type="text"
      placeholder="Search..."
      value={filterText}
      onChange={(e) => setFilterText(e.target.value)}
      className="p-2 max-w-[250px] rounded-lg border-2 my-2"
    />
  );

  useEffect(() => {
    const timeout = setTimeout(() => {
      setRows(row);
      setFilterRow(row);
      setPending(false);
    }, 500);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const filteredItems = rows.filter((obj) =>
      Object.values(obj).some((value) => String(value).includes(filterText)),
    );
    setFilterRow(filteredItems);
  }, [filterText]);

  return (
    <>
      <div className="relative overflow-x-auto sm:rounded-lg p-2">
        <DataTable
          columns={columns}
          data={filterRow}
          progressPending={pending}
          pagination
          theme={isDarkMode ? "dark" : "default"}
          paginationPerPage={paginationPerPage}
          paginationRowsPerPageOptions={paginationRowsPerPageOptions}
          subHeader
          subHeaderComponent={FilterComponent}
        />
      </div>
    </>
  );
};

export default Table;
