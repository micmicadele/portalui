import Input from "@components/ui/Input";
import { DateTimeFormatter, DateToday } from "@utils/DateFormatter";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useOT from "../../WFH/FormWFH/Hooks/useOT";
import FormButton from "@components/ui/FormButton";
import ConfirmModal from "@components/ui/ConfirmModal";
import useToggle from "@hooks/useToggle";
import { useApplication } from "../../hooks/useApplication";

const FormOvertime = ({ closeModal }) => {
  const {
    user,
    dateFromRef,
    dateToRef,
    purposeRef,
    effectivityDateRef,
    approverRef,
    approverId,
    approverName,
    errorDateFrom,
    errorDateTo,
    handleChangeDateFrom,
    handleChangeDateTo,
  } = useOT();

  const [status, setStatus] = useState(0);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useToggle(false);
  const [isLoading, setLoading] = useToggle(false);
  const { handleApplication } = useApplication();

  // const [addFile, { isLoading, isSuccess, data, isError, error }] =
  //   useAddOtApplicationMutation();

  useEffect(() => {
    if (status != 0) setLoading(false);
    if (status === 200) {
      toast.success(message);
      closeModal();
    }

    if (status === 400) {
      setStatus(0);
      toast.error(message);
    }
  }, [status, message]);

  const handleSubmit = async () => {
    setOpen((val) => !val);

    if (errorDateFrom)
      return toast.error(
        "This application already exists, please check duplicate application!",
      );
    if (errorDateTo) return toast.error("Invalid Date Range");

    const data = {
      EmpId: user?.EmpID,
      type: "OT",
      StartTime: DateTimeFormatter(dateFromRef.current?.value),
      EndTime: DateTimeFormatter(dateToRef.current?.value),
      trdate: effectivityDateRef.current?.value,
      Purpose: purposeRef.current?.value,
      DateFiled: DateToday("datetime"),
      OtDate: dateFromRef.current?.value.split("T")[0],
      UserId: approverId,
    };

    setLoading(true);
    const { message: messageRequest, status: statusRequest } =
      await handleApplication(data);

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
            label="Start Time"
            id="date-from"
            ref={dateFromRef}
            type="datetime-local"
            onChange={handleChangeDateFrom}
          />
          <Input
            label="End Time"
            id="date-to"
            ref={dateToRef}
            type="datetime-local"
            onChange={handleChangeDateTo}
          />
        </div>

        <div className="flex gap-3">
          {errorDateFrom && (
            <span className="text-red-500 text-sm flex-1">
              Already Filed in this date
            </span>
          )}

          {errorDateTo && (
            <span className="text-red-500 text-sm flex-1">
              Invalid Date Range
            </span>
          )}
        </div>

        <div className="mt-2">
          <Input
            label="Overtime Effectivity Date"
            id="effectivity-date"
            ref={effectivityDateRef}
            type="date"
          />
        </div>

        <div className="mt-2">
          <Input
            label="Purpose"
            id="purpose"
            ref={purposeRef}
            textarea="true"
          />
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
    </>
  );
};

export default FormOvertime;
