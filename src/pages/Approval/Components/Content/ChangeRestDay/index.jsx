import moment from "moment/moment";
import Visibility from "@mui/icons-material/Visibility";
import { useEffect, useState } from "react";
import CRDModal from "@components/Approval/Modal/CRDModal";
import useToggle from "@hooks/useToggle";
import { status } from "@pages/Approval/constants/column";
import Table from "@pages/Approval/Components/Table";
import { getColumn } from "@pages/Approval/constants/columns";
const ChangeRestDay = ({ data }) => {
  const [open, setOpen] = useToggle(false);
  const [list, setList] = useState({});
  const [view, setView] = useState(false);
  const [recordno, setRecordNo] = useState("");
  const [pageOption, setPageOption] = useState([50, 100]);
  const [perPage, setPerPage] = useState(50);

  const handleViewApproval = () => {
    const selected = data.find((crd) => {
      return crd.RecordNo == recordno;
    });

    setList(selected);
    setOpen(true);
  };

  useEffect(() => {
    if (view) {
      handleViewApproval();
    }
  });

  return (
    <>
      <Table
        columns={getColumn(setRecordNo, setView)}
        row={data.crd}
        paginationPerPage={perPage}
        noDataText="NO CHANGE REST DAY FOR APPROVAL!"
        paginationRowsPerPageOptions={pageOption}
      />
      {/* <CRDModal open={open} setOpen={setOpen} data={list} /> */}
    </>
  );
};

export default ChangeRestDay;
