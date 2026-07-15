import React from "react";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";

const Header = ({ title, handleCloseModal }) => {
  return (
    <div className="py-5 rounded-xl flex justify-between mx-4">
      <div className="flex justify-between items-center w-full">
        <div className="flex gap-4 items-center">
          <h2 className="font-bold">{title}</h2>
        </div>
        <div>
          <div className=" cursor-pointer" onClick={handleCloseModal}>
            <button className="btn hover:bg-gray-400">
              <CloseOutlinedIcon sx={{ fontSize: 14 }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
