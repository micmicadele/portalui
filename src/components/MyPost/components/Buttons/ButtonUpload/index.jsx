import React from "react";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";

const ButtonUpload = ({ images, onImageChange }) => {
  return (
    <>
      <label
        htmlFor="uploadImg"
        className="text-green-500 px-2 py-2 rounded-full active:bg-accent-light duration-100 cursor-pointer"
      >
        <ImageOutlinedIcon sx={{ color: "inherit" }} />
      </label>
      <input
        type="file"
        id="uploadImg"
        multiple
        onChange={onImageChange}
        className="hidden"
        accept="image/*, video/*"
      />
    </>
  );
};

export default ButtonUpload;
