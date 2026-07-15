import useToggle from "@hooks/useToggle";
import React from "react";
import ModalWfh from "./ModalWfh";

const Wfh = ({ data }) => {
  const [open, setOpen] = useToggle(false);
  let count = data?.length;

  if (count === 0) return;
  return (
    <>
      <div className="px-4 py-2">
        <div
          className="p-4 border cursor-pointer hover:scale-[1.02] duration-100 text-sm"
          onClick={() => setOpen(true)}
        >
          <p>{count} Work from Home Application Approval</p>
        </div>
      </div>

      {open && <ModalWfh open={open} setOpen={setOpen} data={data} />}
    </>
  );
};

export default Wfh;
