import React from "react";
import PropTypes from "prop-types";
import useImage from "../../hooks/useImage";

const ImageContainer = ({ images, onRemoveClick, type }) => {
  const { isOneImage, firstColumnContent, secondColumnContent } = useImage(
    images,
    onRemoveClick
  );

  return (
    <>
      <div
        className={`w-full ${
          type === "comment" ? "max-h-[260px]" : "max-h-[670px]"
        } overflow-hidden ${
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
    </>
  );
};

ImageContainer.propTypes = {
  images: PropTypes.array,
};

export default ImageContainer;
