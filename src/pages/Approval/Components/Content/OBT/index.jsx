import moment from "moment/moment";
import Visibility from "@mui/icons-material/Visibility";
import OBTModal from "@components/Approval/Modal/OBTModal";
import { useState } from "react";
import { status } from "@pages/Approval/constants/column";
import useToggle from "@hooks/useToggle";

const OBT = ({ data }) => {
  const [open, setOpen] = useToggle(false);
  const [list, setList] = useState({});

  const handleViewApproval = (RecordNo) => {
    const selected = data.find((obt) => {
      return obt.RecordNo == RecordNo;
    });

    setList(selected);
    setOpen(true);
  };

  let body = "";
  if (data.length != 0) {
    body = data.map((obt) => {
      return (
        <tr>
          <td className="p-2">{moment(obt.DateFiled).format("Y-MM-DD")}</td>
          <td className="p-2">{obt.cName}</td>
          <td className="p-2">{status[obt.FinalStatus]}</td>
          <td className="p-2">
            <button onClick={() => handleViewApproval(obt.RecordNo)}>
              <Visibility className="cursor-pointer" />
            </button>
          </td>
        </tr>
      );
    });
  } else {
    body = (
      <tr>
        <td colSpan="4" className="text-center text-sm font-bold p-4 ">
          NO OFFICAL BUSINESS TRIP FOR APPROVAL!
        </td>
      </tr>
    );
  }
  return (
    <>
      <tbody className="text-sm">{body}</tbody>

      <OBTModal open={open} setOpen={setOpen} data={list} />
    </>
  );
};

export default OBT;
