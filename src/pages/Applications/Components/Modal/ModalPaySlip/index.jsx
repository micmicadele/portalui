import Modal from "@components/ui/Modal";
import React from "react";
import FormIndex from "./FormIndex";
import Header from "./Header";

const ModalPaySlip = ({ open, onClose }) => {
  return (
    <Modal open={open} onClose={onClose}>
      <div
        className={`bg-white w-full rounded-xl dark:bg-dark dark:text-dark ${"max-w-[600px]"}`}
      >
        <Header title="Payslip" handleCloseModal={onClose} />
        <div className="px-4 pb-7">
          <FormIndex />
        </div>
      </div>
    </Modal>
  );
};

export default ModalPaySlip;
