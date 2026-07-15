import { useState, useEffect } from "react";
import Table from "@pages/Admin/Components/Form/Table";
import { columns } from "../constants/column";
import { useGetTrDetailsQuery } from "@pages/Admin/services/trdetailsSlice";

const modalContent = () => {
  const [pageOption, setPageOption] = useState([5, 10, 20]);
  const [perPage, setPerPage] = useState(5);

  const { data: trdetails, isLoading: fetchingTRdetails } =
    useGetTrDetailsQuery();
  if (!fetchingTRdetails) {
    return (
      <Table
        columns={columns}
        row={trdetails}
        paginationPerPage={perPage}
        paginationRowsPerPageOptions={pageOption}
      />
    );
  }
};

export default modalContent;
