import useToggle from "@hooks/useToggle";
import React from "react";
import ModalLeave from "./ModalLeave";

const Leave = ({ data }) => {
  const [open, setOpen] = useToggle(false);
  let count = data?.length;

  if (count === 0) return;
  return (
    <>
      <div className="px-4 py-2">
        <div
          className="p-4 border cursor-pointer hover:scale-[1.02] duration-100 text-sm border-gray-300 rounded-md"
          onClick={() => setOpen(true)}
        >
          <p className="font-bold">{count} Leave Application Approval</p>
        </div>
      </div>

      {open && <ModalLeave open={open} setOpen={setOpen} data={data} />}
    </>
  );
};

export default Leave;
