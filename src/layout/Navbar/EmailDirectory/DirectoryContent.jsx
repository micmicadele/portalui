import { useGetEmailDirectoryQuery } from "./services/emaildirectorySlice";
import Table from "@components/ui/Table";
import { columns } from "./constants/columns";
import { useState } from "react";

const DirectoryContent = () => {
  const { data, isLoading } = useGetEmailDirectoryQuery();
  const [pageOption, setPageOption] = useState([5, 10, 20]);
  const [perPage, setPerPage] = useState(5);

  if (!isLoading) {
    return (
      <Table
        columns={columns}
        row={data}
        paginationPerPage={perPage}
        paginationRowsPerPageOptions={pageOption}
      />
    );
  }
};

export default DirectoryContent;
