import Table from "@components/ui/Table";
import PrintComponents from "../components/PrintComponents";
import React, { useEffect } from "react";
import { useState } from "react";
import { useGetLoansQuery } from "../services/loansSlice";

const TableLoans = ({ setLoanID, handlePrint }) => {
  const userID = localStorage.getItem("empId");
  const [pageOption, setPageOption] = useState([5, 10]);
  const [perPage, setPerPage] = useState(5);

  const button = (LoanID) => {
    setLoanID(LoanID);
    handlePrint(LoanID);
  };

  const { columns } = PrintComponents(button);

  const { data: loans, isLoading: fetchingLoans } = useGetLoansQuery(userID);
  if (!fetchingLoans) {
    return (
      <>
        <div className=" bg-white dark:bg-dark max-w-[1100px] rounded-md">
          <div className="relative overflow-x-auto  sm:rounded-lg ">
            <div className="relative overflow-x-auto  sm:rounded-lg p-2">
              <Table
                columns={columns}
                row={loans}
                paginationPerPage={perPage}
                paginationRowsPerPageOptions={pageOption}
              />
            </div>
          </div>
        </div>
      </>
    );
  }
};

export default TableLoans;
