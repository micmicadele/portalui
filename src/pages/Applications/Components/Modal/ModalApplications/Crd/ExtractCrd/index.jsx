import { useReactToPrint } from "react-to-print";
import React, { useState, useEffect, useRef } from "react";
import { DateFormatter } from "@utils/DateFormatter";
import { useExtractCrdApplicationMutation } from "@pages/Applications/Services/applicationSlice";
import Table from "@components/ui/Table";
import PrintIcon from "@mui/icons-material/Print";
import TableColumn from "../Components/TableColumn";
import PrintExtract from "../PrintPage/PrintExtract";
import PrintSolo from "../PrintPage/PrintSolo";

const ExtractObt = ({ startDate, endDate, handleCloseModal, emp_id }) => {
  const [perPage, setPerPage] = useState(3);
  const [pageOption, setPageOption] = useState([3]);
  const formData = { startDate, endDate, emp_id };
  const printRef = useRef(null);
  const printComponent = useRef(null);
  const [ExtractCrd, { isLoading, data }] = useExtractCrdApplicationMutation();
  const { columns, list } = TableColumn(printComponent);

  useEffect(() => {
    ExtractCrd(formData);
  }, []);

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });

  if (!isLoading) {
    return (
      <>
        <div className=" bg-white dark:bg-dark max-w-[1100px] rounded-md">
          <div className="flex">
            <div className="flex mb-4 gap-2 items-center w-[80%]">
              <h2 className="text-sm text-gray-800 dark:text-gray">
                Extraction Date Range:
              </h2>
              <h2 className="text-sm text-gray-800 dark:text-gray">
                {DateFormatter(startDate)} - {DateFormatter(endDate)}
              </h2>
            </div>
            <div className="w-[20%] px-4">
              <button className="float-right" onClick={handlePrint}>
                <PrintIcon />
              </button>
            </div>
          </div>
          <Table
            columns={columns}
            row={data}
            paginationPerPage={perPage}
            paginationRowsPerPageOptions={pageOption}
          />
        </div>
        <div hidden>
          <PrintExtract reference={printRef} data={data} formData={formData} />
        </div>
        <div hidden>
          <PrintSolo reference={printComponent} data={list?.data} />
        </div>
      </>
    );
  }
};

export default ExtractObt;
