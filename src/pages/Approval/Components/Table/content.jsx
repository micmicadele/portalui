import CRDModal from "@components/Approval/Modal/CRDModal";
import LeaveModal from "@components/Approval/Modal/LeaveModal";
import OBLModal from "@components/Approval/Modal/OBLModal";
import OBTModal from "@components/Approval/Modal/OBTModal";
import OverTimeModal from "@components/Approval/Modal/OverTimeModal";
import UnderTimeModal from "@components/Approval/Modal/UnderTimeModal";
import WFHModal from "@components/Approval/Modal/WFHModal";
import ConfirmModal from "@components/ui/Modal/ConfirmModal";
import Button from "@components/Approval/Button";
import { useContext, useEffect, useState } from "react";
import useApproval from "@pages/Approval/hooks/useApproval";
import useToggle from "@hooks/useToggle";
import Table from "../Table";
import { getColumn } from "@pages/Approval/constants/columns";
import { title } from "@pages/Approval/constants/column";
import { NotificationContextStore } from "@pages/Notification/context/NotificationContext";

const TableContent = ({
  type,
  data,
  noDataText,
  handleApprove,
  handleDisapprove,
}) => {
  const [open, setOpen] = useToggle(false);
  const [confirm, setConfirm] = useToggle(false);
  const [list, setList] = useState({});
  const [message, setMessage] = useState("");
  const [selectableRows, setSelectedRows] = useState([]);
  const [clearSelectedRows, setClearSelectedRows] = useState(false);
  const [view, setView] = useState(false);
  const [recordno, setRecordNo] = useState("");
  const userid = localStorage.getItem("empId");
  const { dispatch, state } = useContext(NotificationContextStore);

  let applicationModal = "";

  const {
    getMessage,
    approveCrd,
    approveLT,
    approveLv,
    approveOBT,
    approveOBL,
    approveOT,
    approveUT,
    approveWFH,
    disapproveCrd,
    disapproveLT,
    disapproveLv,
    disapproveOBT,
    disapproveOBL,
    disapproveOT,
    disapproveUT,
    disapproveWFH,
  } = useApproval();

  const handleOpenConfirm = () => {
    console.log("test");
    setMessage(getMessage(1, type));
    setConfirm(true);
    setOpen(false);
  };

  const handleSelectedRow = (row) => {
    setSelectedRows(row);
  };

  const handleApproveSelected = async () => {
    const formdata = {
      userid: userid,
      records: selectableRows,
    };

    // console.log("Approving with form data:", formdata, type);
    console.log(state);

    const payload = {
      notifType: type,
      count: selectableRows.length,
    };

    dispatch({
      type: "REMOVE_APPROVALS_NOTIFICATION",
      payload: payload,
    });

    if (type === "crd") {
      await approveCrd(formdata);
    } else if (type === "late") {
      await approveLT(formdata);
    } else if (type === "lv") {
      await approveLv(formdata);
    } else if (type === "obt") {
      await approveOBT(formdata);
    } else if (type === "obl") {
      await approveOBL(formdata);
    } else if (type === "ot") {
      await approveOT(formdata);
    } else if (type === "ut") {
      await approveUT(formdata);
    } else if (type === "wfh") {
      await approveWFH(formdata);
    }
  };

  const handleDisapproveSelected = async () => {
    const formdata = {
      userid: userid,
      records: selectableRows,
    };

    const payload = {
      notifType: type,
      count: selectableRows.length,
    };

    dispatch({
      type: "REMOVE_APPROVALS_NOTIFICATION",
      payload: payload,
    });

    if (type === "crd") {
      await disapproveCrd(formdata);
    } else if (type === "late") {
      await disapproveLT(formdata);
    } else if (type === "lv") {
      await disapproveLv(formdata);
    } else if (type === "obt") {
      await disapproveOBT(formdata);
    } else if (type === "obl") {
      await disapproveOBL(formdata);
    } else if (type === "ot") {
      await disapproveOT(formdata);
    } else if (type === "ut") {
      await disapproveUT(formdata);
    } else if (type === "wfh") {
      await disapproveWFH(formdata);
    }
  };

  const handleViewApproval = () => {
    const selected = data.find((file) => {
      return file.RecordNo == recordno;
    });
    setList(selected);

    setOpen(true);
  };

  if (type === "crd") {
    applicationModal = <CRDModal open={open} setOpen={setView} data={list} />;
  } else if (type === "lv") {
    applicationModal = <LeaveModal open={open} setOpen={setView} data={list} />;
  } else if (type === "obl") {
    applicationModal = <OBLModal open={open} setOpen={setView} data={list} />;
  } else if (type === "obt") {
    applicationModal = <OBTModal open={open} setOpen={setView} data={list} />;
  } else if (type === "ot") {
    applicationModal = (
      <OverTimeModal open={open} setOpen={setView} data={list} />
    );
  } else if (type === "ut") {
    applicationModal = (
      <UnderTimeModal open={open} setOpen={setView} data={list} />
    );
  } else if (type == "wfh") {
    applicationModal = <WFHModal open={open} setOpen={setView} data={list} />;
  }

  useEffect(() => {
    if (view) {
      handleViewApproval();
    } else {
      setOpen(false);
    }
  });

  useEffect(() => {
    setSelectedRows([]);
    setClearSelectedRows((prev) => !prev);
  }, [type, data]);

  return (
    <div className="bg-white p-4 rounded-md">
      <div className="dark:bg-dark dark:text-dark p-4 mx-auto">
        <div className="text-sm font-semibold">{title[type]} Approvals</div>
      </div>
      <div className="max-h-[270px] overflow-y-auto">
        <Table
          columns={getColumn(type)}
          row={data}
          noDataText={noDataText}
          setSelectedRows={handleSelectedRow}
          clearSelectedRows={clearSelectedRows}
        />
      </div>

      <ConfirmModal
        open={confirm}
        handleModal={handleOpenConfirm}
        handleApprove={handleApprove}
        handleDisapprove={handleDisapprove}
        content={message}
      />

      {applicationModal}
      {data.length > 0 && (
        <Button
          approve={handleApproveSelected}
          disapprove={handleDisapproveSelected}
        />
      )}
    </div>
  );
};

export default TableContent;
