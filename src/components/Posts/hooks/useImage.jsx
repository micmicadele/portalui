import useToggle from "@hooks/useToggle";
import React, { useEffect, useMemo, useState } from "react";
import Image from "../components/ImageContainer/Image";

const useImage = (images, onRemoveClick) => {
  const [open, setOpen] = useToggle(false);
  const [imageOpenedId, setImageOpenedId] = useState("");
  useEffect(() => {
    if (images?.length === 0 || typeof images === undefined) return;
  }, [images]);

  // const testImages = ["image1", "image2", "image3", "image4"];
  // // 4 images
  // // 1 2
  // // 4 3

  // const newOrderImages = testImages?.map((image, index, array) => {
  //   if (testImages.length === 4) {
  //     if (index != 3 || index != 2) {
  //       return array[index];
  //     } else if (index === 3) {
  //       return array[2];
  //     } else if (index === 2) {
  //       return array[3];
  //     }
  //   }
  // });

  // console.log(newOrderImages);

  const isOneImage = images?.length === 1 ? true : false;

  const handleImageClick = (e) => {
    setOpen(true);
    setImageOpenedId(e);
  };

  const firstColumnContent = useMemo(() => {
    return images?.map((image, index) => {
      if (index === 0 || index === 5 || index === 6 || index === 7) {
        return (
          <Image
            isOneImage={isOneImage}
            image_url={image.image}
            id={image.id}
            key={index}
            onImageClick={handleImageClick}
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
            image_url={image.image}
            id={image.id}
            key={index}
            onImageClick={handleImageClick}
          />
        );
      }
    });
  }, [images]);

  return {
    open,
    setOpen,
    isOneImage,
    imageOpenedId,
    images,
    firstColumnContent,
    secondColumnContent,
  };
};

export default useImage;
