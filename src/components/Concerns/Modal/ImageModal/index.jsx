import Modal from "@components/ui/Modal";
import useToggle from "@hooks/useToggle";
import { useState } from "react";
const ImageModal = ({ open, setOpen, image }) => {
  const [zoom, setZoom] = useToggle(false);
  const [width, setWidth] = useState(window.innerWidth);

  window.addEventListener("resize", function () {
    setWidth(window.innerWidth);
  });

  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <div className={`w-[${width}] h-full overflow-hidden`}>
        <div className="flex justify-center items-center h-full slider-item  flex-1">
          <img
            src={image}
            loading="lazy"
            alt=""
            onClick={() => setZoom(!zoom)}
            className={
              zoom
                ? "cursor-zoom-out max-w-full"
                : "cursor-zoom-in max-w-[300px] max-h-[350px] sm:max-w-[450px] lg:max-w-[600px] lg:max-h-[500px] xl:max-h-[600px] xl:max-w-[800px] rounded-md"
            }
          />
        </div>
      </div>
    </Modal>
  );
};

export default ImageModal;
