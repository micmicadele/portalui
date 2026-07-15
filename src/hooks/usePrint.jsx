import React, { useState } from "react";
import { useEffect } from "react";
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";

const usePrint = ({ api, postData }) => {
  const [data, setData] = useState([]);
  const [isPrinting, setIsPrinting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const printRef = useRef(null);
  const promiseResolveRef = useRef(null);

  useEffect(() => {
    if (isPrinting && promiseResolveRef.current) {
      promiseResolveRef.current();
    }
  }, [isPrinting]);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onBeforeGetContent: () => {
      return new Promise(async (resolve) => {
        setIsLoading(true);
        const response = await instance.post(api, postData);

        if (response.status === 200) {
          if (!response.data?.isFinalized) {
            if (response.data?.data.length === 0) {
              alert("No Records Found");
              setIsPrinting(false);
            }
            setIsLoading(false);
            setData(response.data);
            promiseResolveRef.current = resolve;
            setIsPrinting(true);
          } else {
            alert("Record Already Posted");
            setData([]);
            setIsPrinting(false);
          }
        } else {
          setData([]);
        }
        // startDateRef.current.value = "";
        // endDateRef.current.value = "";
      });
    },
    onAfterPrint: () => {
      promiseResolveRef.current = null;
      setIsPrinting(false);
    },
  });

  const submitToPrint = () => {};

  return <div>usePrint</div>;
};

export default usePrint;
