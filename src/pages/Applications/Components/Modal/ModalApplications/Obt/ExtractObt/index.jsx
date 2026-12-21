import { useReactToPrint } from "react-to-print";
import React, { useState, useEffect, useRef } from "react";
import { DateFormatter } from "@utils/DateFormatter";
import { useExtractObApplicationMutation } from "@pages/Applications/Services/applicationSlice";
import Table from "@components/ui/Table";
import PrintIcon from "@mui/icons-material/Print";
import TableColumns from "../Components/TableColumns";
import PrintPage from "../PrintPage";

const ExtractObt = ({ startDate, endDate, handleCloseModal, emp_id }) => {
  const [perPage, setPerPage] = useState(3);
  const [pageOption, setPageOption] = useState([3]);
  const formData = { startDate, endDate, emp_id };
  const printRef = useRef(null);
  const [ExtractOb, { isLoading, data }] = useExtractObApplicationMutation();
  const userid = localStorage.getItem("empId");

  const printOBT = async (recorno) => {
    await window.open(
      `http://10.128.0.177:9000/hr-rest-api/api/reports/lvobotwfh-monitoring/print-filed-obt/${recorno}/${userid}`,
      "OBT Form",
      "width=1200,height=800,status=1,toolbar=1,menubar=1",
    );
  };

  useEffect(() => {
    ExtractOb(formData);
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
            columns={TableColumns(printOBT)}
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

export default ExtractObt;
