import React, { useId } from "react";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";

const ButtonUpload = ({ images, onImageChange }) => {
  // unique id per button, so the reply box and the main post box don't share one
  const inputId = useId();

  return (
    <>
      <label
        htmlFor={inputId}
        className="text-green-500 px-2 py-2 rounded-full active:bg-accent-light duration-100 cursor-pointer"
      >
        <ImageOutlinedIcon sx={{ color: "inherit" }} />
      </label>
      <input
        type="file"
        id={inputId}
        multiple
        onChange={onImageChange}
        className="hidden"
        accept="image/*, video/*"
      />
    </>
  );
};

export default ButtonUpload;
