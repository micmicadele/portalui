import React from "react";
import ChevronLeftOutlinedIcon from "@mui/icons-material/ChevronLeftOutlined";

const ButtonLeft = ({ minItem, handleSlideLeft }) => {
  return (
    <div
      className={`${
        !minItem ? "absolute" : "hidden"
      }  top-[50%] left-1 -translate-y-[50%] z-[2000] cursor-pointer`}
    >
      <button
        type="button"
        className=" ml-2 mt-2 p-1 bg-black rounded-full hover:bg-black/50 duration-200 z-[2000] cursor-pointer"
        onClick={() => handleSlideLeft()}
      >
        <ChevronLeftOutlinedIcon sx={{ color: "white", fontSize: 24 }} />
      </button>
    </div>
  );
};

export default ButtonLeft;
