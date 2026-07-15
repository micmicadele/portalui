import Table from "@components/ui/Table";
import PrintPage from "./../components/PrintPage";
import useAdvances from "../hooks/useAdvances";
import PrintComponents from "../components/PrintComponents";
import React, { useEffect, useState } from "react";
import { useGetAdvancesQuery } from "../services/advancesSlice";
import { useSelector } from "react-redux";

const TableAdvances = () => {
  const { printRef, data, handlePrint } = useAdvances();
  const [pageOption, setPageOption] = useState([5, 10]);
  const [perPage, setPerPage] = useState(5);
  const print = (advnum) => {
    handlePrint(advnum);
  };
  const { user } = useSelector((state) => state.user);
  const { columns } = PrintComponents(print);
  const { data: advances, isLoading: fetchingAdvances } = useGetAdvancesQuery(
    user.EmpID,
  );
  if (!fetchingAdvances) {
    return (
      <>
        <div className=" bg-white dark:bg-dark max-w-[1100px] rounded-md">
          <div className="relative overflow-x-auto  sm:rounded-lg ">
            <div className="relative overflow-x-auto  sm:rounded-lg p-2">
              <Table
                columns={columns}
                row={advances}
                paginationPerPage={perPage}
                paginationRowsPerPageOptions={pageOption}
              />
            </div>
          </div>
        </div>
        <div hidden>
          <PrintPage reference={printRef} data={data} />
        </div>
      </>
    );
  }
};

export default TableAdvances;
