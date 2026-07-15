import { instance } from "@lib/axios";
import { useRef, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useReactToPrint } from "react-to-print";

const useLoans = () => {
  const { user } = useSelector((state) => state.user);

  const [data, setData] = useState([]);
  const [loanid, setLoanID] = useState();
  const [isPrinting, setIsPrinting] = useState(false);
  const printRef = useRef(null);
  const promiseResolveRef = useRef(null);

  useEffect(() => {
    if (isPrinting && promiseResolveRef.current) {
      promiseResolveRef.current();
    }
  }, [isPrinting, loanid]);

  const printLoan = useReactToPrint({
    content: () => printRef.current,
    onBeforeGetContent: () => {
      return new Promise(async (resolve) => {
        const response = await instance.get(
          `api/loans/extract/${user.EmpID}/${loanid}`,
        );

        if (response.status === 200) {
          setData(response.data);
          promiseResolveRef.current = resolve;
          setIsPrinting(true);
        } else {
          setData([]);
        }
      });
    },
    onAfterPrint: () => {
      promiseResolveRef.current = null;
      setIsPrinting(false);
    },
  });

  const handlePrint = (loan) => {
    setLoanID(loan);
    console.log(loan);
    printLoan();
  };

  return { printRef, data, setLoanID, handlePrint };
};

export default useLoans;
