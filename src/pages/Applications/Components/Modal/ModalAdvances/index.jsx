import Modal from "@components/ui/Modal";
import React from "react";
import Header from "./Header";
import TableAdvances from "./TableAdvances";

const ModalAdvances = ({ open, onClose }) => {
  return (
    <Modal open={open} onClose={onClose}>
      <div
        className={`bg-white w-full -mt-40 rounded-xl dark:bg-dark dark:text-dark ${"max-w-[1100px]"}`}
      >
        <Header title="Advances" handleCloseModal={onClose} />
        <div className="px-4 pb-7">
          <TableAdvances />
        </div>
      </div>
    </Modal>
  );
};

export default ModalAdvances;
