import Modal from "@components/ui/Modal";
import DirectoryContent from "./DirectoryContent";
import useToggle from "@hooks/useToggle";

const EmailDirectory = () => {
  const [open, setOpen] = useToggle(false);

  return (
    <>
      <div
        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
        onClick={() => setOpen(true)}
      >
        Corporate Emails
      </div>

      <Modal open={open} onClose={() => setOpen(false)}>
        <div className="bg-white max-w-[1200px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
          <div className="font-semibold text-black dark:text-white px-3 leading-7 text-xl">
            <p>Record List</p>
          </div>
          <DirectoryContent />
        </div>
      </Modal>
    </>
  );
};

export default EmailDirectory;
