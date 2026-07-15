import Table from "@components/ui/Table";
import { useExtractLTConsiderationApplicationMutation } from "@pages/Applications/Services/applicationSlice";
import React, { useEffect, useState } from "react";
import columns from "../Components/columns";
import { DateFormatter } from "@utils/DateFormatter";

const ExtractLT = ({ startDate, endDate, emp_id }) => {
  const [perPage, setPerPage] = useState(3);
  const [pageOption, setPageOption] = useState([3]);
  const formData = { startDate, endDate, emp_id };

  const [extractApplication, { data, isLoading }] =
    useExtractLTConsiderationApplicationMutation();

  useEffect(() => {
    extractApplication(formData);
  }, []);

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
          </div>
          <Table
            columns={columns}
            row={data}
            paginationPerPage={perPage}
            paginationRowsPerPageOptions={pageOption}
          />
        </div>
      </>
    );
  }
};

export default ExtractLT;
