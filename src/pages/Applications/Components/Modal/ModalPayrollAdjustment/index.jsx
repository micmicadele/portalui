import Modal from "@components/ui/Modal";
import useStepper from "@pages/Applications/Hooks/useStepper";
import React from "react";
import FormIndex from "./FormIndex";
import Header from "./Header";
import ExtractPayrollAdjustment from "./ExtractPayrollAdjustment";

const ModalPayrollAdjustment = ({ open, onClose }) => {
  const { mode, handleBack, props } = useStepper();
  let content = "";
  if (mode === "") {
    content = <FormIndex {...props} />;
  } else if (mode === "Extract") {
    content = <ExtractPayrollAdjustment />;
  }

  return (
    <Modal open={open} onClose={() => {}}>
      <div
        className={`bg-white w-full rounded-xl dark:bg-dark dark:text-dark ${
          mode === "" ? "max-w-[600px]" : "max-w-[1100px]"
        }`}
      >
        <Header
          title="Payroll Adjustment"
          handleCloseModal={onClose}
          handleBack={handleBack}
          mode={mode}
        />
        <div className="px-4 pb-7">{content}</div>
      </div>
    </Modal>
  );
};

export default ModalPayrollAdjustment;
