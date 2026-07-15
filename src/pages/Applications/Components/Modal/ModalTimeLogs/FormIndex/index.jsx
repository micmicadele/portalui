import Input from "@components/ui/Input";
import LoadingSpinner from "@components/ui/LoadingSpinner";
import { instance } from "@lib/axios";
import React, { useEffect } from "react";
import { useState } from "react";
import { useRef } from "react";
import { useSelector } from "react-redux";
import { useReactToPrint } from "react-to-print";
import { toast } from "react-toastify";
import Printing from "../Printing";

const FormIndex = () => {
  const { user } = useSelector((state) => state.user);
  const [errorDateTo, setErrorDateTo] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formIsValid, setFormIsValid] = useState(false);
  const [data, setData] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const startDateRef = useRef();
  const endDateRef = useRef();
  const componentRef = useRef(null);
  const promiseResolveRef = useRef(null);

  const isDateValid = () => {
    const dateFrom = new Date(startDateRef.current?.value);
    const dateTo = new Date(endDateRef.current?.value);

    const start = dateFrom.getTime();
    const end = dateTo.getTime();

    if (end < start) {
      setErrorDateTo(true);
      setFormIsValid(false);
    } else {
      setFormIsValid(true);

      setErrorDateTo(false);
    }
  };

  useEffect(() => {
    if (isPrinting && promiseResolveRef.current) {
      promiseResolveRef.current();
    }
  }, [isPrinting]);

  const handlePrint = useReactToPrint({
    content: () => componentRef.current,
    onBeforeGetContent: () => {
      return new Promise(async (resolve) => {
        const id = toast.loading("Please wait...");
        setIsLoading(true);
        const response = await instance.post("/api/timelogs", {
          emp_id: user?.EmpID,
          from: startDateRef.current?.value,
          to: endDateRef.current?.value,
        });

        const { status, data: res_data } = response;

        if (status === 200) {
          toast.update(id, {
            render:
              res_data?.data?.length === 0 ? "No Records Found" : "Data found.",
            type: res_data?.data?.length === 0 ? "error" : "success",
            isLoading: false,
            autoClose: 2000,
          });
          if (res_data?.data?.length === 0) {
            setIsPrinting(false);
          }

          if (res_data?.data?.length >= 1) {
            setData(response.data);
            console.log(from);
            console.log(to);

            promiseResolveRef.current = resolve;
            setIsPrinting(true);
          }
        } else {
          setData([]);
        }

        setIsLoading(false);

        startDateRef.current.value = "";
        endDateRef.current.value = "";
      });
    },
    onAfterPrint: () => {
      promiseResolveRef.current = null;
      setIsPrinting(false);
    },
  });

  const handleSubmitTimeLogs = (e) => {
    e.preventDefault();
    setFrom(startDateRef.current?.value);
    setTo(endDateRef.current?.value);
    handlePrint();
  };

  return (
    <>
      <form>
        <div className="flex gap-4">
          <Input
            label="Start Date"
            id="start-date"
            ref={startDateRef}
            type="date"
          />
          <Input
            label="End Date"
            id="end-date"
            ref={endDateRef}
            type="date"
            onChange={isDateValid}
          />
        </div>

        <div className="flex justify-between w-full gap-3">
          {errorDateTo && (
            <span className="text-red-500 text-sm flex-1 mt-2">
              Invalid Date Range
            </span>
          )}
        </div>

        <div className="flex justify-center items-center gap-10 mt-5">
          <button
            className="px-4 py-2 bg-green-600 rounded-md text-white flex disabled:opacity-60 items-center"
            onClick={handleSubmitTimeLogs}
            disabled={isLoading || !formIsValid}
          >
            {isLoading && <LoadingSpinner />}
            {isLoading ? "Processing" : "Create"}
          </button>
        </div>
      </form>

      <div className="hidden">
        <Printing ref={componentRef} data={data} />
      </div>
    </>
  );
};

export default FormIndex;
