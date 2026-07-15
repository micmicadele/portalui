import React from "react";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";

const Header = ({ title, handleCloseModal }) => {
  return (
    <div className="py-5 flex justify-between px-4 bg-blue-500 rounded-t-lg">
      <div className="flex justify-between items-center w-full">
        <div className="flex gap-4 items-center">
          <h2 className="font-bold text-white text-lg">{title}</h2>
        </div>
        <div>
          <div className=" cursor-pointer" onClick={handleCloseModal}>
            <button className="btn hover:bg-blue-700 text-white">
              <CloseOutlinedIcon sx={{ fontSize: 20 }} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
