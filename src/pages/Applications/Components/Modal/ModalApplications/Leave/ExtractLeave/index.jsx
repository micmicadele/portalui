import { DateFormatter } from "@utils/DateFormatter";
import { useReactToPrint } from "react-to-print";
import { useExtractLeaveApplicationMutation } from "@pages/Applications/Services/applicationSlice";
import React, { useEffect, useState, useRef } from "react";
import Table from "@components/ui/Table";
import PrintIcon from "@mui/icons-material/Print";
import PrintPage from "../PrintPage";
import columns from "../Components/columns";

const ExtractLeave = ({ startDate, endDate, handleCloseModal, emp_id }) => {
  const [perPage, setPerPage] = useState(3);
  const [pageOption, setPageOption] = useState([3]);
  const formData = { startDate, endDate, emp_id };
  const printRef = useRef(null);
  const [ExtractLeave, { isLoading, data }] =
    useExtractLeaveApplicationMutation();

  useEffect(() => {
    ExtractLeave(formData);
  }, []);

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });

  if (!isLoading) {
    return (
      <>
        <div className="bg-white dark:bg-dark max-w-[1100px] rounded-md">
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
          <PrintPage reference={printRef} data={data} formData={formData} />
        </div>
      </>
    );
  }
};

export default ExtractLeave;
