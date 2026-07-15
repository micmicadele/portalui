import moment from "moment/moment";
import Visibility from "@mui/icons-material/Visibility";
import LeaveModal from "@components/Approval/Modal/LeaveModal";
import { useState } from "react";
import { status } from "@pages/Approval/constants/column";
import useToggle from "@hooks/useToggle";
const Leave = ({ data }) => {
  const [open, setOpen] = useToggle(false);
  const [list, setList] = useState({});
  let body = "";

  const handleViewApproval = (RecordNo) => {
    const selected = data.find((lv) => {
      return lv.RecordNo == RecordNo;
    });

    setList(selected);
    setOpen(true);
  };

  if (data.length != 0) {
    body = data.map((lv) => {
      return (
        <tr key={lv.RecordNo}>
          <td className="p-2">{moment(lv.DateFiled).format("Y-MM-DD")}</td>
          <td className="p-2">{lv.cName}</td>
          <td className="p-2">{status[lv.FinalStatus]}</td>
          <td className="p-2">
            <button onClick={() => handleViewApproval(lv.RecordNo)}>
              <Visibility className="cursor-pointer" />
            </button>
          </td>
        </tr>
      );
    });
  } else {
    body = (
      <tr>
        <td colSpan="4" className="text-center text-sm font-bold p-4">
          NO LEAVE FOR APPROVAL YET!
        </td>
      </tr>
    );
  }

  return (
    <>
      <tbody className="text-sm">{body}</tbody>

      <LeaveModal open={open} setOpen={setOpen} data={list} />
    </>
  );
};

export default Leave;
