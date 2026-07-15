import Input from "@components/ui/Input";
import React, { useEffect, useRef, useState } from "react";
import useTimeAdjusments from "../Hooks/useTimeAdjusments";
import { toast } from "react-toastify";
import { usePostTimeAdjustmentsMutation } from "../services/timeadjusmentSlice";
import Printing from "../Printing";
import { useReactToPrint } from "react-to-print";
import { instance } from "@lib/axios";
import LoadingSpinner from "@components/ui/LoadingSpinner";

const FormIndex = ({ handleExtractButton }) => {
  const {
    user,
    dateToAdjustRef,
    purposeRef,
    approverRef,
    approverId,
    approverName,
    errorDate,
    in1,
    in2,
    out1,
    out2,
    editin1,
    editin2,
    editout1,
    editout2,
    handleDateChange,
  } = useTimeAdjusments();

  const [data, setData] = useState();
  const [formdata, setFormdata] = useState();
  const [labelin1, setLabelin1] = useState("In 1:");
  const [labelin2, setLabelin2] = useState("In 2:");
  const [labelout1, setLabelout1] = useState("Out 1:");
  const [labelout2, setLabelout2] = useState("Out 2:");
  const [isPrinting, setIsPrinting] = useState(false);
  const printRef = useRef(null);
  const promiseResolveRef = useRef(null);

  const [postTimeAdjusment, { isLoading }] = usePostTimeAdjustmentsMutation();

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
    onBeforeGetContent: () => {
      return new Promise(async (resolve) => {
        const form = {
          emp_id: user?.EmpID,
        };

        const response = await instance.post("/api/printAdj", form);
        if (response?.status === 200) {
          setData(response?.data);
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

  const handleSubmitTimeAdj = async (e) => {
    e.preventDefault();

    if (
      dateToAdjustRef.current?.value == "" ||
      dateToAdjustRef.current?.value == null
    ) {
      toast.warning("No date to inputed!");
      return;
    }

    if (errorDate) {
      toast.warning("Invalid date selected!");
      return;
    }

    const form = {
      emp_id: user?.EmpID,
      dateToAdjust: dateToAdjustRef.current?.value,
      reason: purposeRef.current?.value,
      approver: approverId,
      in1: in1,
      in2: in2,
      out1: out1,
      out2: out2,
      editin1: editin1?.current?.value,
      editin2: editin2?.current?.value,
      editout1: editout1?.current?.value,
      editout2: editout2?.current?.value,
    };

    if (
      form.in1 == form.editin1 &&
      form.in2 == form.editin2 &&
      form.out1 == form.editout1 &&
      form.out2 == form.editout2
    ) {
      toast.warning(
        "There is no seen changes from requested adjustment to current time log.",
      );
    } else {
      const result = await postTimeAdjusment(form);
      if (result?.data?.status == 201) {
        setFormdata(result?.data?.adjustment);
        toast.success(result?.data?.message);
        handlePrint();
      }
    }
  };

  const handleNewTimeAdj = (e) => {
    e.preventDefault();

    if (errorDate) {
      setLabelin1("In 1:");
      setLabelin2("In 2:");
      setLabelout1("Out 1:");
      setLabelout2("Out 2:");
    } else if (errorDate == false) {
      setLabelin1("Edit In 1:");
      setLabelin2("Edit In 2:");
      setLabelout1("Edit Out 1:");
      setLabelout2("Edit Out 2:");
    }
  };

  useEffect(() => {
    if (isPrinting && promiseResolveRef.current) {
      promiseResolveRef.current();
    }
  }, [isPrinting]);

  return (
    <>
      <form>
        <div className="flex flex-col gap-4">
          <Input
            label="Date to Adjust"
            id="start-date"
            ref={dateToAdjustRef}
            onChange={handleDateChange}
            type="date"
          />
          {errorDate ? (
            <span className="text-red-500 text-sm -mt-4 mx-2">
              Invalid date selected!
            </span>
          ) : (
            <></>
          )}
          <div className="flex flex-row gap-4">
            <Input label={labelin1} type="time" ref={editin1} />
            <Input label={labelout1} type="time" ref={editout1} />
          </div>
          <div className="flex flex-row gap-4">
            <Input label={labelin2} type="time" ref={editin2} />
            <Input label={labelout2} type="time" ref={editout2} />
          </div>
          <Input label="Reason" id="reason" ref={purposeRef} type="text" />
          <Input
            label="Forward To"
            id="approver"
            ref={approverRef}
            type="text"
            readOnly
            defaultValue={approverName}
          />
        </div>
        <div className="flex justify-center items-center gap-10 mt-5">
          {/* <button
            className="px-4 py-2 bg-green-600 rounded-md text-white"
            onClick={handleNewTimeAdj}
            disable={!errorDate}
          >
            New
          </button> */}
          <button
            className="px-4 py-2 bg-green-600 rounded-md text-white"
            type="button"
            onClick={handleSubmitTimeAdj}
            disable={!errorDate || isLoading}
          >
            {isLoading && <LoadingSpinner />}
            Save
          </button>
        </div>
      </form>

      <div hidden>
        <Printing reference={printRef} data={data} />
      </div>
    </>
  );
};

export default FormIndex;
