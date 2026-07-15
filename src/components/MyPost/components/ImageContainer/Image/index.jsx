import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import Modal from "@components/ui/Modal";
import useToggle from "@hooks/useToggle";

const Image = ({ isOneImage, image, onRemoveClick }) => {
  const id = image?.lastModified;
  const [src, setSrc] = useState("");
  const [open, setOpen] = useToggle(false);

  useEffect(() => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setSrc(reader.result);
    };
    reader.readAsDataURL(image);
  }, [image]);

  return (
    <>
      <div
        className={`relative ${
          !isOneImage ? "min-h-[150px] basis-0 grow" : ""
        }`}
      >
        <div
          className="absolute top-0 w-full h-full bg-black/5 rounded-2xl cursor-pointer"
          onClick={() => setOpen(true)}
        >
          <button
            type="button"
            className=" ml-2 mt-2 p-1 bg-black rounded-full hover:bg-black/50 duration-200"
            onClick={() => onRemoveClick(id)}
          >
            <CloseOutlinedIcon sx={{ color: "white", fontSize: 24 }} />
          </button>
        </div>
        <img
          src={src}
          alt=""
          className={`block w-full h-full object-cover rounded-2xl -z-1 ${
            isOneImage ? "max-h-[670px]" : ""
          }`}
        />
      </div>
      <Modal open={open} onClose={() => setOpen(false)}>
        <img src={src} alt="" className="max-w-[900px] object-cover" />
      </Modal>
    </>
  );
};

Image.propTypes = {
  src: PropTypes.string,
  isOneImage: PropTypes.bool,
};

export default Image;
