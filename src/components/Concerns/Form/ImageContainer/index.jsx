import React from "react";
import PropTypes from "prop-types";
import useImage from "@components/MyPost/hooks/useImage";

const ImageContainer = ({ images, onRemoveClick }) => {
  const { isOneImage, firstColumnContent } = useImage(images, onRemoveClick);

  return (
    <>
      <div
        className={`max-w-[100px] max-h-[200px] overflow-hidden mb-2 overflow-y-auto ${
          !isOneImage ? "flex gap-2" : ""
        } `}
      >
        <div className="flex flex-col gap-2 basis-0 grow">
          {firstColumnContent}
        </div>
      </div>
    </>
  );
};

ImageContainer.propTypes = {
  images: PropTypes.array,
};

export default ImageContainer;
