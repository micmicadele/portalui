import Table from "@pages/Applications/Components/Form/Table";
import { useGetCertificatesQuery } from "../../Services/coeSlice";
import columns from "../../Columns/columns";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import SubHeader from "../../SubHeader";
const ModalIndex = ({ setMode }) => {
  const [pageOption, setPageOption] = useState([5, 10, 20]);
  const [perPage, setPerPage] = useState(5);
  const { user } = useSelector((state) => state.user);

  const insertMode = () => {
    setMode("insert");
  };

  const updateList = (newList) => {
    setList(newList);
  };

  const {
    data: certificate,
    isLoading: fetchingCertificate,
    isError: errorFetching,
    error: errorCerificate,
  } = useGetCertificatesQuery(user?.EmpID);

  const [list, setList] = useState(certificate);

  const content = (
    <SubHeader mode={insertMode} setData={updateList} data={certificate} />
  );

  if (errorFetching) {
    return <div>Error: {errorCerificate}</div>;
  }

  if (!fetchingCertificate) {
    return (
      <div className="dark:bg-dark dark:text-dark">
        <Table
          columns={columns}
          row={certificate}
          paginationPerPage={perPage}
          paginationRowsPerPageOptions={pageOption}
          subHeaderComponent={content}
        />
      </div>
    );
  }
};

export default ModalIndex;
