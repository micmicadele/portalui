import moment from "moment/moment";
import Visibility from "@mui/icons-material/Visibility";
import UnderTimeModal from "@components/Approval/Modal/UnderTimeModal";
import { useEffect, useState } from "react";
import { status } from "@pages/Approval/constants/column";
import useToggle from "@hooks/useToggle";
import Table from "../../Table";
import { getColumn } from "@pages/Approval/constants/columns";

const UnderTime = ({ data }) => {
  const [open, setOpen] = useToggle(false);
  const [list, setList] = useState({});
  const [view, setView] = useState(false);
  const [recordno, setRecordNo] = useState("");
  const [pageOption, setPageOption] = useState([50, 100]);
  const [perPage, setPerPage] = useState(50);

  const handleViewApproval = () => {
    const selected = data.find((ut) => {
      return ut.RecordNo == recordno;
    });

    setList(selected);
    setOpen(true);
  };

  useEffect(() => {
    if (view) {
      handleViewApproval();
    } else {
      setOpen(false);
    }
  });

  return (
    <>
      <Table
        columns={getColumn(setRecordNo, setView)}
        row={data}
        paginationPerPage={perPage}
        noDataText="NO UNDERTIME FOR APPROVAL!"
        paginationRowsPerPageOptions={pageOption}
      />

      <UnderTimeModal open={open} setOpen={setView} data={list} />
    </>
  );
};

export default UnderTime;
