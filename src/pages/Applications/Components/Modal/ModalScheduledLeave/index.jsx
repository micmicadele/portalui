import Modal from "@components/ui/Modal";
import React, { useState } from "react";
import Header from "./Header";
import Title from "./Header/Title";
import FormIndex from "./FormIndex";
import ViewSchedLeave from "./ViewSchedLeave";
import FAQs from "./FAQs";
import Edit from "./FormIndex/Edit";

const ModalSchedLeave = ({ open, onClose }) => {
  const [mode, setMode] = useState("");
  const [data, setData] = useState([]);
  const [leave, setLeave] = useState([]);

  let content = "";

  if (mode == "") {
    content = <FormIndex />;
  } else if (mode == "view") {
    content = (
      <ViewSchedLeave data={data} setMode={setMode} setLeave={setLeave} />
    );
  } else if (mode == "FAQs") {
    content = <FAQs />;
  } else if (mode == "edit") {
    content = <Edit leave={leave} />;
  }

  return (
    <Modal open={open} onClose={onClose}>
      <div
        className={`bg-white w-full rounded-xl dark:bg-dark dark:text-dark ${"max-w-[1200px]"} ${"max-h-[700px]"}`}
      >
        <Header title="Scheduled Vacation Leave" handleCloseModal={onClose} />
        <div className="flex gap-4 justify-between px-4 pb-4">
          <Title mode={mode} setMode={setMode} setData={setData} />
        </div>
        <div className={`px-4 pb-7 ${"max-h-[500px]"} overflow-auto`}>
          {content}
        </div>
      </div>
    </Modal>
  );
};

export default ModalSchedLeave;
