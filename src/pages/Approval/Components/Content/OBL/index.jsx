import moment from "moment/moment";
import Visibility from "@mui/icons-material/Visibility";
import OBLModal from "@components/Approval/Modal/OBLModal";
import { useState } from "react";
import { status } from "@pages/Approval/constants/column";
import useToggle from "@hooks/useToggle";

const OBL = ({ data }) => {
  const [open, setOpen] = useToggle(false);
  const [list, setList] = useState({});

  const handleViewApproval = (RecordNo) => {
    const selected = data.find((obl) => {
      return obl.RecordNo == RecordNo;
    });

    setList(selected);
    setOpen(true);
  };

  let body = "";
  if (data.length != 0) {
    body = data.map((obl) => {
      return (
        <tr>
          <td className="p-2">{moment(obl.DateFiled).format("Y-MM-DD")}</td>
          <td className="p-2">{obl.cName}</td>
          <td className="p-2">{status[obl.FinalStatus]}</td>
          <td className="p-2">
            <button onClick={() => handleViewApproval(obl.RecordNo)}>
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
          NO OFFICAL BUSINESS LUNCH FOR APPROVAL!
        </td>
      </tr>
    );
  }
  return (
    <>
      <tbody className="text-sm">{body}</tbody>

      <OBLModal open={open} setOpen={setOpen} data={list} />
    </>
  );
};

export default OBL;
