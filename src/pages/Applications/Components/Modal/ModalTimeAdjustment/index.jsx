import Modal from "@components/ui/Modal";
import useStepper from "@pages/Applications/Hooks/useStepper";
import React, { useState } from "react";
import ExtractTimeAdjustment from "./ExtractTimeAdjustment";
import FormIndex from "./FormIndex";
import Header from "./Header";

const ModalTimeAdjustments = ({ open, onClose }) => {
  const { mode, handleBack, props } = useStepper();

  let content = "";
  if (mode === "") {
    content = <FormIndex {...props} />;
  } else if (mode === "Extract") {
    content = <ExtractTimeAdjustment />;
  }

  return (
    <Modal open={open} onClose={() => {}}>
      <div
        className={`bg-white w-full rounded-xl dark:bg-dark dark:text-dark ${
          mode === "" ? "max-w-[600px]" : "max-w-[1100px]"
        }`}
      >
        <Header
          title="Time Record Adjustment"
          handleCloseModal={onClose}
          handleBack={handleBack}
          mode={mode}
        />
        <div className="px-4 pb-7">{content}</div>
      </div>
    </Modal>
  );
};

export default ModalTimeAdjustments;
