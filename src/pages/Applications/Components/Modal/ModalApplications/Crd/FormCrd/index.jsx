import Input from "@components/ui/Input";
import React, { useEffect, useState } from "react";
import useCRD from "../../WFH/FormWFH/Hooks/useCRD";
import ConfirmModal from "@components/ui/ConfirmModal";
import FormButton from "@components/ui/FormButton";
import { toast } from "react-toastify";
import PrintSolo from "../PrintPage/PrintSolo";
import { useReactToPrint } from "react-to-print";
import { DateToday } from "@utils/DateFormatter";
import useToggle from "@hooks/useToggle";
import { useApplication } from "../../hooks/useApplication";

const FormCrd = ({ closeModal }) => {
  const {
    user,
    reasonRef,
    scheduleRef,
    noOfDaysRef,
    reference,
    newRestDayRef,
    approverRef,
    approverId,
    approverName,
    errorDateFrom,
    setRestDay,
    handleChangeDateFrom,
  } = useCRD();

  const [status, setStatus] = useState(0);
  const [data, setData] = useState([]);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useToggle(false);
  const [isLoading, setLoading] = useToggle(false);

  const { handleApplication } = useApplication();

  const handlePrint = useReactToPrint({
    content: () => reference.current,
  });

  useEffect(() => {
    if (status != 0) setLoading(false);
    if (status === 200) {
      toast.success(message);
      // handlePrint();
      closeModal();
    }

    if (status === 400) toast.error(message);
  }, [status, message]);

  const handleSubmit = async () => {
    setOpen((val) => !val);

    if (errorDateFrom)
      return toast.error(
        "This application already exists, please check duplicate application!",
      );

    const DataForm = {
      EmpId: user?.EmpID,
      type: "CRD",
      Date1: scheduleRef.current?.value,
      Date2: newRestDayRef.current?.value,
      numdays: noOfDaysRef.current?.value,
      Reason: reasonRef.current?.value,
      UserId: approverId,
      DateFiled: DateToday("datetime"),
    };

    setLoading(true);
    const { message: messageRequest, status: statusRequest } =
      await handleApplication(DataForm);

    setMessage(messageRequest);
    setStatus(statusRequest);
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    setOpen(true);
  };
  return (
    <>
      <ConfirmModal
        open={open}
        loading={isLoading}
        onConfirm={handleSubmit}
        onCancel={() => setOpen((val) => !val)}
      />
      <form onSubmit={handleConfirm}>
        <div className="flex items-center gap-3">
          <Input
            label="Scheduled Rest Day"
            id="schedule"
            ref={scheduleRef}
            type="date"
            onChange={handleChangeDateFrom}
          />
        </div>
        <div className="flex gap-3">
          {errorDateFrom && (
            <span className="text-red-500 text-sm flex-1">
              Already Filed in this date
            </span>
          )}
        </div>

        <div className="mt-2 flex items-center gap-3">
          <Input
            label="New Rest Day"
            id="new-rest-day"
            ref={newRestDayRef}
            type="date"
            onChange={(e) => setRestDay(e.target.value)}
          />
        </div>

        <div className="mt-2 flex items-center gap-3">
          <Input
            label="No Of Days."
            id="numDays"
            ref={noOfDaysRef}
            type="number"
            defaultValue={1}
            readOnly={true}
          />
        </div>

        <div className="mt-2">
          <Input label="Reason" id="date-to" ref={reasonRef} textarea="true" />
        </div>

        <div className="mt-2">
          <Input
            label="Forward To"
            id="approver"
            ref={approverRef}
            type="text"
            readOnly
            defaultValue={approverName}
          />
        </div>

        <FormButton isLoading={isLoading} title="Create" />
      </form>

      <div hidden>
        <PrintSolo reference={reference} data={data?.datalist} />
      </div>
    </>
  );
};

export default FormCrd;
