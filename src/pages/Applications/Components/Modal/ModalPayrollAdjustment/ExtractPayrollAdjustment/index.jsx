import { useGetPayrollQuery } from "../services/payrolladjustmentsSlice";
import React, { useState } from "react";
import Table from "@components/ui/Table";
import columns from "../components/columns";
import { useSelector } from "react-redux";

const ExtractPayrollAdjustment = () => {
  const [perPage, setPerPage] = useState(3);
  const [pageOption, setPageOption] = useState([3]);
  const { user } = useSelector((state) => state.user);
  const { data, isLoading } = useGetPayrollQuery(user?.EmpID);

  if (!isLoading) {
    return (
      <div className=" bg-white dark:bg-dark max-w-[1100px] rounded-md">
        <div className="relative overflow-x-auto  sm:rounded-lg ">
          <Table
            columns={columns}
            row={data}
            paginationPerPage={perPage}
            paginationRowsPerPageOptions={pageOption}
          />
        </div>
      </div>
    );
  }
};

export default ExtractPayrollAdjustment;
