import React from "react";
import AddBoxIcon from "@mui/icons-material/AddBox";

const ButtonUpload = ({ onImageChange }) => {
  return (
    <>
      <label
        htmlFor="uploadImg"
        className="text-green-500 text-center rounded-full active:bg-accent-light duration-100 cursor-pointer"
      >
        <AddBoxIcon style={{ color: "inherit" }} fontSize="large" />
      </label>
      <input
        type="file"
        id="uploadImg"
        onChange={onImageChange}
        className="hidden"
        accept="image/*, application/*"
      />
    </>
  );
};

export default ButtonUpload;
