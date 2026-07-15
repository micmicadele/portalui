import React from "react";
import useToggle from "@hooks/useToggle";
import VehicleRequestModal from "../../Modals/VehicleRequestModal";
import CCTVRequestModal from "../../Modals/CCTVRequestModal";

const Admin = ({ logo, name, id }) => {
  const [open, setOpen] = useToggle(false);

  let modalContent = "";
  if (id === 1) {
    modalContent = open && (
      <VehicleRequestModal open={open} onClose={setOpen} />
    );
  } else if (id === 2) {
    modalContent = open && <CCTVRequestModal open={open} onClose={setOpen} />;
  }
  return (
    <>
      <div className="px-3 py-2 block" onClick={() => setOpen(true)}>
        <div
          className="h-[45px] rounded-md bg-gray-200 dark:bg-dark-light flex justify-between cursor-pointer hover:scale-[1.03] duration-200 relative"
          data-tut={name}
        >
          <div className="max-w-[200px] absolute top-0 left-0"></div>
          <div></div>
          <div className="flex flex-col justify-end px-3 py-2">
            <h1 className="font-bold text-[20px] align-middle tracking-wide">
              {name}
            </h1>
          </div>
        </div>
      </div>
      {modalContent}
    </>
  );
};

export default Admin;
