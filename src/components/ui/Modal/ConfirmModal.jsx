import React from "react";
import Modal from "@components/ui/Modal";
import CloseModal from "@components/ui/Modal/CloseModal";
import Button from "@components/Approval/Button";

const ConfirmModal = ({
  open,
  handleModal,
  handleApprove,
  handleDisapprove,
  content,
}) => {
  return (
    <Modal open={open} onClose={() => !open}>
      <div className="bg-white max-w-[650px] w-full m-10 p-2 rounded-xl dark:bg-dark dark:text-dark">
        <CloseModal close={() => !open} title="Confirmation" />
        {content}
        <Button approve={handleApprove} disapprove={handleDisapprove} />
      </div>
    </Modal>
  );
};

export default ConfirmModal;
