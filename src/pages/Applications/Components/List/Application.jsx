import useToggle from "@hooks/useToggle.jsx";
import React, { useState } from "react";
import CCTVRequestModal from "@pages/Admin/Modals/CCTVRequestModal/index.jsx";
import ModalAdvances from "../Modal/ModalAdvances/index.jsx";
import ModalApplications from "../Modal/ModalApplications/index.jsx";
import ModalLoansLedger from "../Modal/ModalLoansLedger/index.jsx";
import ModalPayrollAdjustment from "../Modal/ModalPayrollAdjustment/index.jsx";
import ModalPaySlip from "../Modal/ModalPaySlip/index.jsx";
import ModalTimeAdjustments from "../Modal/ModalTimeAdjustment/index.jsx";
import ModalTimeLogs from "../Modal/ModalTimeLogs/index.jsx";
import ModalSchedLeave from "../Modal/ModalScheduledLeave/index.jsx";
import ModalCertificateOfEmployment from "../Modal/ModalCertificateOfEmployment";
import VehicleRequestModal from "@pages/Admin/Modals/VehicleRequestModal/index.jsx";

const Application = ({ icon, link, name, id }) => {
  const [open, setOpen] = useToggle(false);
  const userid = localStorage.getItem("empId");

  const handleOpenModal = () => {
    if (id == 10)
      return (window.location.href =
        "http://10.128.0.177:9000/human-resource/#/login/" + userid);
    return setOpen(true);
  };

  let modalContent = "";
  if (id === 1) {
    modalContent = <ModalApplications open={open} onClose={setOpen} />;
  } else if (id === 2) {
    modalContent = open && <ModalTimeLogs open={open} onClose={setOpen} />;
  } else if (id === 3) {
    modalContent = open && (
      <ModalTimeAdjustments open={open} onClose={setOpen} />
    );
  } else if (id === 4) {
    modalContent = open && (
      <ModalPayrollAdjustment open={open} onClose={setOpen} />
    );
  } else if (id === 5) {
    modalContent = open && <ModalPaySlip open={open} onClose={setOpen} />;
  } else if (id === 6) {
    modalContent = open && <ModalLoansLedger open={open} onClose={setOpen} />;
  } else if (id === 7) {
    modalContent = open && <ModalAdvances open={open} onClose={setOpen} />;
  } else if (id === 8) {
    modalContent = open && (
      <VehicleRequestModal open={open} onClose={setOpen} />
    );
  } else if (id === 9) {
    modalContent = open && <CCTVRequestModal open={open} onClose={setOpen} />;
  } else if (id === 10) {
    modalContent = open && <ModalSchedLeave open={open} onClose={setOpen} />;
  } else if (id === 11) {
    modalContent = open && (
      <ModalCertificateOfEmployment open={open} onClose={setOpen} />
    );
  }

  return (
    <>
      <div className="px-3 py-2 block" onClick={handleOpenModal}>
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

export default Application;
