import Modal from "@components/ui/Modal";
import Header from "./Header";
import Table from "@pages/Admin/Components/Form/Table";
import ModalContent from "./ModalContent";
import AddRequest from "./ModalContent/add";
import useAddRequest from "./hooks/useAddRequest";

const ModalApplications = ({ open, onClose }) => {
  const { mode, setMode } = useAddRequest("");

  let content = "";

  if (mode === "") {
    content = <ModalContent closeModal={onClose} setMode={setMode} />;
  } else if (mode === "New") {
    content = <AddRequest />;
  }
  return (
    <>
      <Modal open={open} onClose={onClose}>
        <div
          className={`bg-white rounded-xl dark:bg-dark dark:text-dark overflow-y-auto max-h-[600px] ${"max-w-[1200px]"}`}
        >
          {content}
        </div>
      </Modal>
      ;
    </>
  );
};

export default ModalApplications;
