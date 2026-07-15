import Modal from "@components/ui/Modal";
import useToggle from "@hooks/useToggle";
import Slides from "./components/slides";

const welcome_banner = () => {
  const [open, setOpen] = useToggle(false);
  return (
    <>
      <div
        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
        onClick={() => setOpen(true)}
      >
        Welcome Banner
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <Slides />
      </Modal>
    </>
  );
};

export default welcome_banner;
