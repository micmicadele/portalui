import Modal from "@components/ui/Modal";
import React from "react";
import PrintPage from "./components/PrintPage";
import Header from "./Header";
import TableLoans from "./TableLoans";
import useLoans from "./hooks/useLoans";

const ModalLoansLedger = ({ open, onClose }) => {
  const { printRef, data, setLoanID, handlePrint } = useLoans();
  return (
    <Modal open={open} onClose={onClose}>
      <div
        className={`bg-white w-full -mt-40 rounded-xl dark:bg-dark dark:text-dark ${"max-w-[1100px]"}`}
      >
        <Header title="Loans Ledger" handleCloseModal={onClose} />
        <div className="px-4 pb-7">
          <TableLoans setLoanID={setLoanID} handlePrint={handlePrint} />
        </div>
        <div hidden>
          <PrintPage reference={printRef} data={data} />
        </div>
      </div>
    </Modal>
  );
};

export default ModalLoansLedger;
