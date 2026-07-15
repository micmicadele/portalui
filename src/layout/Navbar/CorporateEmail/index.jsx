import Modal from "@components/ui/Modal";
import useToggle from "@hooks/useToggle";
import { useGetCorporateEmailQuery } from "@pages/Admin/services/librarySlice";

const CorporateEmail = () => {
  const [open, setOpen] = useToggle(false);
  const { data } = useGetCorporateEmailQuery();

  return (
    <>
      <div
        className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white cursor-pointer"
        onClick={() => setOpen(true)}
      >
        Corporate Emails
      </div>
      <Modal open={open} onClose={() => setOpen(false)}></Modal>
    </>
  );
};

export default CorporateEmail;
