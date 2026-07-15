import { useEffect, useMemo, useState } from "react";

const useCarousel = ({ images: data = [], imageOpenedId: selectedItemId }) => {
  const [width, setWidth] = useState(window.innerWidth);

  const itemContainerWidth = width;
  const [currentItemIndex, setCurrentItemIndex] = useState(0);

  const minItem = currentItemIndex === 0;
  const maxItem = data?.length === currentItemIndex + 1;

  const sliderSize = useMemo(() => {
    if (currentItemIndex != 0) return -itemContainerWidth * currentItemIndex;
    else return 0;
  }, [currentItemIndex]);

  useEffect(() => {
    const indexOfSelectedItem = data
      ?.map((item) => item.id)
      .indexOf(selectedItemId);

    setCurrentItemIndex(indexOfSelectedItem);
  }, []);

  const handleSlideLeft = () => {
    if (minItem) return;
    setCurrentItemIndex((prevIndex) => prevIndex - 1);
  };

  const handleSlideRight = () => {
    // console.log("right");
    if (maxItem) return;
    setCurrentItemIndex((prevIndex) => prevIndex + 1);
  };

  window.addEventListener("resize", function () {
    setWidth(window.innerWidth);
  });

  return {
    minItem,
    maxItem,
    itemContainerWidth: `${itemContainerWidth}px`,
    sliderSize: `${sliderSize}px`,
    handleSlideLeft,
    handleSlideRight,
  };
};

export default useCarousel;
