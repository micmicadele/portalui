import Input from "@components/ui/Input";
import {
  DateTimeFormatter,
  DateToday,
  DefaultDateToday,
} from "@utils/DateFormatter";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import useUT from "../../WFH/FormWFH/Hooks/useUT";
import FormButton from "@components/ui/FormButton";
import ConfirmModal from "@components/ui/ConfirmModal";
import useToggle from "@hooks/useToggle";
import { useApplication } from "../../hooks/useApplication";

const FormUndertime = ({ closeModal }) => {
  const {
    user,
    dateFromRef,
    reasonRef,
    approverRef,
    approverId,
    approverName,
    errorDateFrom,
    handleChangeDateFrom,
  } = useUT();

  const [status, setStatus] = useState(0);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useToggle(false);
  const [isLoading, setLoading] = useToggle(false);
  const { handleApplication } = useApplication();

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
    const data = {
      EmpId: user?.EmpID,
      type: "UT",
      UtTime: DateTimeFormatter(dateFromRef.current?.value),
      UtDate: dateFromRef.current?.value.split("T")[0],
      DateFiled: DateToday("datetime"),
      Reason: reasonRef.current?.value,
      forwardto: approverId,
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
            label="Date and Time"
            id="date-and-time"
            ref={dateFromRef}
            type="datetime-local"
            onBlur={handleChangeDateFrom}
          />
          <Input
            label="Date Filed"
            id="date-filed"
            type="date"
            disabled
            defaultValue={DefaultDateToday("normal")}
          />
        </div>

        <div className="flex gap-3">
          {errorDateFrom && (
            <span className="text-red-500 text-sm flex-1">
              Already Filed in this date
            </span>
          )}
        </div>

        <div className="mt-2">
          <Input label="Reason" id="reason" ref={reasonRef} textarea="true" />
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

export default FormUndertime;
