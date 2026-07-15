import React from "react";
import Modal from "@components/ui/Modal";
import useCarousel from "@hooks/useCarousel";
import ButtonLeft from "./ButtonLeft";
import ButtonRight from "./ButtonRight";
import useEventListener from "@hooks/useEventListener";
import CloseIcon from "@mui/icons-material/Close";

const ImageModal = ({ open, setOpen, images, imageOpenedId }) => {
  const {
    minItem,
    maxItem,
    itemContainerWidth,
    sliderSize,
    handleSlideLeft,
    handleSlideRight,
  } = useCarousel({ images, imageOpenedId });

  const test = (e) => {
    const keyEscape = e.keyCode === 27;
    const keyArrowRight = e.keyCode === 39;
    const keyArrowLeft = e.keyCode === 37;

    if (keyEscape) setOpen(false);
    else if (keyArrowRight) handleSlideRight();
    else if (keyArrowLeft) handleSlideLeft();
  };
  useEventListener("keydown", test);
  const listImages = images.map((img, index) => (
    <li
      key={index}
      className={`slider-item`}
      style={{ minWidth: `${itemContainerWidth}` }}
    >
      <div className="flex justify-center items-center h-full slider-item  flex-1">
        <img
          src={img.image}
          loading="lazy"
          alt=""
          className="max-w-[300px] max-h-[350px] sm:max-w-[450px] lg:max-w-[600px] lg:max-h-[500px] xl:max-h-[600px] xl:max-w-[800px] rounded-md"
        />
      </div>
    </li>
  ));

  return (
    <Modal open={open} onClose={() => console.log("asdas")}>
      <button
        className=" absolute top-0 right-2 ml-2 mt-2 p-1 bg-black rounded-full hover:bg-black/50 duration-200 z-[2000] cursor-pointer text-white"
        onClick={() => setOpen(false)}
      >
        <CloseIcon />
      </button>
      <ButtonLeft minItem={minItem} handleSlideLeft={handleSlideLeft} />
      <ButtonRight maxItem={maxItem} handleSlideRight={handleSlideRight} />
      <div className={`w-[${itemContainerWidth}] h-full overflow-hidden`}>
        <ul
          className={`flex h-full w-full`}
          style={{ transform: `translate3d(${sliderSize},0px,0px)` }}
        >
          {listImages}
        </ul>
      </div>
    </Modal>
  );
};

export default ImageModal;
