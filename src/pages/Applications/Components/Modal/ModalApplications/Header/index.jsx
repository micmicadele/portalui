import React from "react";
import ArrowBackIosNewOutlinedIcon from "@mui/icons-material/ArrowBackIosNewOutlined";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";

const Header = ({ title, type, handleCloseModal, handleBack }) => {
  const titles = {
    "": "",
    crd: "Change Rest Day ",
    late: "Late Arrival Consideration ",
    leave: "Leave ",
    obl: "Official Business Lunch ",
    obt: "Official Business Trip ",
    overtime: "Overtime ",
    undertime: "Undertime ",
    wfh: "Work From Home ",
  };
  return (
    <div className="py-5 rounded-xl flex justify-between mx-4">
      <div className="flex justify-between items-center w-full">
        <div className="flex gap-4 items-center">
          {type === "" && (
            <div className=" cursor-pointer" onClick={handleCloseModal}>
              <button className="btn hover:bg-gray-400">
                <CloseOutlinedIcon sx={{ fontSize: 14 }} />
              </button>
            </div>
          )}

          {type != "" && (
            <div className=" cursor-pointer" onClick={handleBack}>
              <button className="btn hover:bg-gray-400">
                <ArrowBackIosNewOutlinedIcon sx={{ fontSize: 14 }} />
              </button>
            </div>
          )}

          <h2 className="font-bold">{titles[type] + title}</h2>
        </div>
        <div>
          {type != "" && (
            <div className=" cursor-pointer" onClick={handleCloseModal}>
              <button className="btn hover:bg-gray-400">
                <CloseOutlinedIcon sx={{ fontSize: 14 }} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Header;
