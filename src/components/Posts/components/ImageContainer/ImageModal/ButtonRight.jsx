import React from "react";
import ChevronRightOutlinedIcon from "@mui/icons-material/ChevronRightOutlined";

const ButtonRight = ({ maxItem, handleSlideRight }) => {
  return (
    <div
      className={`${
        !maxItem ? "absolute" : "hidden"
      } top-[50%] right-2 -translate-y-[50%] z-[2000] cursor-pointer`}
    >
      <button
        type="button"
        className=" ml-2 mt-2 p-1 bg-black rounded-full hover:bg-black/50 duration-200 z-[2000] cursor-pointer"
        onClick={() => handleSlideRight()}
      >
        <ChevronRightOutlinedIcon sx={{ color: "white", fontSize: 24 }} />
      </button>
    </div>
  );
};

export default ButtonRight;
