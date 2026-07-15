import Modal from "@components/ui/Modal";
import React, { useState } from "react";
import Header from "./Header";
import ModalIndex from "./ModalContents/ModalIndex";
import FormInsert from "./ModalContents/Add";

const CertificateOfEmployment = ({ open, onClose }) => {
  const [mode, setMode] = useState("");
  let content = "";
  if (mode == "") {
    content = <ModalIndex setMode={setMode} />;
  } else if (mode == "insert") {
    content = <FormInsert />;
  }
  return (
    <Modal open={open} onClose={onClose}>
      <div
        className={`bg-white w-full rounded-xl dark:bg-dark dark:text-dark ${"max-w-[1000px]"}`}
      >
        <Header title="Certificate Of Employment" handleCloseModal={onClose} />
        <div
          className={`px-4 pb-7 ${"max-h-[500px]"} dark:bg-dark dark:text-dark overflow-auto`}
        >
          {content}
        </div>
      </div>
    </Modal>
  );
};

export default CertificateOfEmployment;
