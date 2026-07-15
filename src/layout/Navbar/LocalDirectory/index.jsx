import Modal from "@components/ui/Modal";
import { records } from "./constants/records";
import useToggle from "@hooks/useToggle";
import ContactContainer from "./ContactContainer";

const LocalDirectory = () => {
  const [open, setOpen] = useToggle(false);
  return (
    <>
      <div
        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
        onClick={() => setOpen(true)}
      >
        Local Directory
      </div>
      <Modal open={open} onClose={() => setOpen(false)}>
        <div className="bg-white max-w-[1200px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
          <div className="font-semibold text-black dark:text-white px-3 leading-7 text-xl">
            <p>Record List</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 p-2 max-h-[500px] overflow-y-auto">
            <ContactContainer records={records} />
          </div>
        </div>
      </Modal>
    </>
  );
};

export default LocalDirectory;
