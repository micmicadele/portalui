import { instance } from "@lib/axios";
import React, { useRef } from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useReactToPrint } from "react-to-print";
import Test from "./Test";

const Messages = () => {
  const componentRef = useRef();
  const promiseResolveRef = useRef();
  const [data, setData] = useState({});
  const [isPrinting, setIsPrinting] = useState(false);

  useEffect(() => {
    if (isPrinting && promiseResolveRef.current) {
      promiseResolveRef.current();
    }
  }, [isPrinting]);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onBeforeGetContent: () => {
      return new Promise(async (resolve) => {
        const response = await instance.post("/api/timelogs", {
          emp_id: 1298,
          from: "2022-10-01",
          to: "2022-10-31",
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

  return (
    <>
      {data && <Test ref={componentRef} data={data} />}

      <button onClick={handlePrint}>Print me</button>
    </>
  );
};

export default Messages;
