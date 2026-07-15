import React from "react";
import { createPortal } from "react-dom";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import { useSelector } from "react-redux";

const Overlay = ({ children, onClose, open, darkMode, zIndex = 5000 }) => {
  return (
    <div className={`${darkMode ? "dark" : ""}`}>
      <div
        className={`${
          open ? "fixed" : "hidden"
        } w-full h-full top-0 left-0 bg-black/50 dark:bg-[#252D34] dark:bg-opacity-60 flex justify-center items-center overflow-hidden`}
        style={{ zIndex }}
        onClick={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        {children}
      </div>
    </div>
  );
};

const Modal = ({ children, onClose, open, zIndex }) => {
  const { darkMode } = useSelector((state) => state.ui);
  const content = (
    <Overlay onClose={onClose} open={open} darkMode={darkMode} zIndex={zIndex}>
      {children}
    </Overlay>
  );

  return createPortal(content, document.getElementById("portal"));
};

export default Modal;
