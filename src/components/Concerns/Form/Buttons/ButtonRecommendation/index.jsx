import ContactSupportIcon from "@mui/icons-material/ContactSupport";
import { Tooltip } from "@mui/material";

const ButtonRecommendation = ({ setOpen }) => {
  const handleRecommedationModal = () => {
    setOpen(true);
  };

  return (
    <>
      <Tooltip title="Recommedation">
        <button
          className="w-full hover:bg-gray-200 p-2 rounded-md flex justify-center gap-4 dark:hover:bg-dark-light"
          onClick={handleRecommedationModal}
        >
          <ContactSupportIcon />
          Recommedation
        </button>
      </Tooltip>
    </>
  );
};

export default ButtonRecommendation;
