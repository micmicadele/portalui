import Table from "@pages/Applications/Components/Form/Table";
import TableData from "../Hooks/useColumn";
import { useState, useEffect } from "react";
import { usePatchFinalizeLeaveMutation } from "../Services/leaveSlice";
import { useSelector } from "react-redux";
const ViewSchedLeave = ({ data, setMode, setLeave }) => {
  const { user } = useSelector((state) => state.user);
  const [pageOption, setPageOption] = useState([5, 10, 20]);
  const [perPage, setPerPage] = useState(5);
  const rows = data;
  const [patchFinalizeLeave] = usePatchFinalizeLeaveMutation();

  const { columns, mode, leave } = TableData();

  useEffect(() => {
    setTimeout(() => {
      setMode(mode);
      setLeave(leave);
    }, 500);
  });

  const finalizeSched = async () => {
    await patchFinalizeLeave(user.EmpID);
  };

  return (
    <>
      <Table
        columns={columns}
        row={rows}
        paginationPerPage={perPage}
        paginationRowsPerPageOptions={pageOption}
      />
      <button
        className="float-right p-2 bg-green-400 hover:bg-green-500 active:bg-green-600 text-white rounded-md m-4"
        onClick={finalizeSched}
      >
        Finalized Scheduled
      </button>
    </>
  );
};

export default ViewSchedLeave;
