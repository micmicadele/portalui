import Modal from "@components/ui/Modal";
import StarIcon from "@mui/icons-material/Star";
import { useState } from "react";

const RateModal = ({ open, setOpen, rateConcern }) => {
  const [hover, setHover] = useState(0);

  return (
    <>
      <Modal open={open} onClose={() => setOpen(false)} zIndex={5200}>
        <div className="bg-white max-w-[250px] w-full m-10 p-4 rounded-xl text-center dark:bg-dark dark:text-dark">
          <div className="text-[16px] mb-2 font-bold">RATE OUR RESPONSE</div>
          <div className="flex justify-center gap-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => rateConcern(star)}
                onMouseEnter={() => setHover(star)}
                onMouseLeave={() => setHover(0)}
                className="transition-transform hover:scale-110"
              >
                <StarIcon
                  className={`w-[20px] transition-colors ${
                    hover >= star ? "text-yellow-400" : "text-gray-300"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </>
  );
};

export default RateModal;
