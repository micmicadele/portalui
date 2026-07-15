import React, { useEffect, useMemo } from "react";
import Image from "../components/ImageContainer/Image";

const useImage = (images, onRemoveClick) => {
  useEffect(() => {
    if (images?.length === 0 || typeof images === undefined) return;
  }, [images]);

  const isOneImage = images?.length === 1 ? true : false;

  const firstColumnContent = useMemo(() => {
    return images?.map((image, index) => {
      if (index === 0 || index === 5 || index === 6 || index === 7) {
        return (
          <Image
            isOneImage={isOneImage}
            image={image}
            key={image.lastModified}
            onRemoveClick={onRemoveClick}
          />
        );
      }
    });
  }, [images]);

  const secondColumnContent = useMemo(() => {
    return images?.map((image, index) => {
      if (index === 1 || index === 2 || index === 3 || index === 4) {
        return (
          <Image
            isOneImage={isOneImage}
            image={image}
            key={image.lastModified}
            onRemoveClick={onRemoveClick}
          />
        );
      }
    });
  }, [images]);

  return { isOneImage, firstColumnContent, secondColumnContent };
};

export default useImage;
