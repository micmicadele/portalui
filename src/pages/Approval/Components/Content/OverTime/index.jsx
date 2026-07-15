import moment from "moment/moment";
import Visibility from "@mui/icons-material/Visibility";
import OverTimeModal from "@components/Approval/Modal/OverTimeModal";
import { useState } from "react";
import { status } from "@pages/Approval/constants/column";
import useToggle from "@hooks/useToggle";
const OverTime = ({ data }) => {
  const [open, setOpen] = useToggle(false);
  const [list, setList] = useState({});
  let body = "";

  const handleViewApproval = (RecordNo) => {
    const selected = data.find((ot) => {
      return ot.RecordNo == RecordNo;
    });

    setList(selected);
    setOpen(true);
  };

  if (data.length != 0) {
    body = data.map((ot) => {
      return (
        <tr key={ot.RecordNo}>
          <td className="p-2">{moment(ot.DateFiled).format("Y-MM-DD")}</td>
          <td className="p-2">{ot.cName}</td>
          <td className="p-2">{status[ot.FinalStatus]}</td>
          <td className="p-2">
            <button onClick={() => handleViewApproval(ot.RecordNo)}>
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
          NO OVERTIME FOR APPROVAL!
        </td>
      </tr>
    );
  }

  return (
    <>
      <tbody className="text-sm">{body}</tbody>

      <OverTimeModal open={open} setOpen={setOpen} data={list} />
    </>
  );
};

export default OverTime;
