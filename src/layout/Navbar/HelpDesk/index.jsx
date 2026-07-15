import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import HelpdeskContainer from "./HelpdeskContainer";
import Modal from "@components/ui/Modal";
import useToggle from "@hooks/useToggle";

const HelpDesk = () => {
  const [open, setOpen] = useToggle(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-block p-3 hover:bg-gray-200 dark:hover:bg-dark-light hover:rounded-full duration-150 mt-1 relative w-full text-left"
        data-tut="Helpdesk"
      >
        <div className="flex items-center">
          <HelpOutlineIcon className="text-2xl cursor-pointer -mb-[2px]" />
          <p className="hidden xl:block mx-4 text-xl">Helpdesk</p>
        </div>
      </button>

      <Modal open={open} onClose={() => setOpen(false)}>
        <HelpdeskContainer />
      </Modal>
    </>
  );
};

export default HelpDesk;
