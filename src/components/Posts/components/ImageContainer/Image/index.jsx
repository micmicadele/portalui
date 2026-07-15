import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import Modal from "@components/ui/Modal";
import useToggle from "@hooks/useToggle";

const Image = ({ id, isOneImage, image_url, onImageClick }) => {
  return (
    <>
      <div
        className={`relative ${
          !isOneImage ? "min-h-[150px] basis-0 grow" : ""
        }`}
      >
        <div
          className="absolute top-0 w-full h-full bg-black/5 rounded-2xl cursor-pointer"
          onClick={() => onImageClick(id)}
        ></div>
        <img
          src={image_url}
          alt=""
          loading="lazy"
          className={`block w-full h-full object-cover rounded-2xl -z-1 ${
            isOneImage ? "max-h-[670px]" : ""
          }`}
        />
      </div>
      {/* <Modal open={open} onClose={() => setOpen(false)}>
        <img src={image_url} alt="" className="max-w-[900px] object-cover" />
      </Modal> */}
    </>
  );
};

Image.propTypes = {
  src: PropTypes.string,
  isOneImage: PropTypes.bool,
};

export default Image;
