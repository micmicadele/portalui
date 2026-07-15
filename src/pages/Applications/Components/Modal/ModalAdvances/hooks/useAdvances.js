import { instance } from "@lib/axios";
import { useRef, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useReactToPrint } from "react-to-print";

const useAdvances = () => {
  const { user } = useSelector((state) => state.user);

  const [data, setData] = useState([]);
  const [advnum, setAdvnum] = useState();
  const [isPrinting, setIsPrinting] = useState(false);
  const printRef = useRef(null);
  const promiseResolveRef = useRef(null);

  useEffect(() => {
    if (isPrinting && promiseResolveRef.current) {
      promiseResolveRef.current();
    }
  }, [isPrinting]);

  const print = useReactToPrint({
    content: () => printRef.current,
    onBeforeGetContent: () => {
      return new Promise(async (resolve) => {
        const empid = user?.EmpID;
        const response = await instance.post(`api/advances/extract`, {
          empid,
          advnum,
        });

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

  const handlePrint = (setadv) => {
    if (setadv != "") {
      console.log(setadv);
      setAdvnum(setadv);
      print();
    }
  };

  return { printRef, data, handlePrint, setAdvnum };
};

export default useAdvances;
