import React from "react";
import PropTypes from "prop-types";
import useImage from "@components/Posts/hooks/useImage";
import ImageModal from "./ImageModal";

const ImageContainer = ({ images }) => {
  const {
    isOneImage,
    open,
    setOpen,
    imageOpenedId,
    firstColumnContent,
    secondColumnContent,
  } = useImage(images);

  return (
    <>
      <div
        className={`w-full max-h-[670px] overflow-hidden mt-3 ${
          !isOneImage ? "flex gap-2" : ""
        } `}
      >
        <div className="flex flex-col gap-2 basis-0 grow">
          {firstColumnContent}
        </div>
        <div className="flex flex-col gap-2 basis-0 grow">
          {secondColumnContent}
        </div>
      </div>

      {open && (
        <ImageModal
          open={open}
          setOpen={setOpen}
          images={images}
          imageOpenedId={imageOpenedId}
        />
      )}
    </>
  );
};

ImageContainer.propTypes = {
  images: PropTypes.array,
};

export default ImageContainer;
