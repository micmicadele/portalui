import Input from "@components/ui/Input";
import { useAddOblApplicationMutation } from "@pages/Applications/Services/applicationSlice";
import { ConvertDateTime, DateToday } from "@utils/DateFormatter";
import React, { useState } from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import useOBL from "../../WFH/FormWFH/Hooks/useOBL";
import FormButton from "@components/ui/FormButton";
import ConfirmModal from "@components/ui/ConfirmModal";
import useToggle from "@hooks/useToggle";
import { useApplication } from "../../hooks/useApplication";

const FormObl = ({ closeModal }) => {
  const {
    user,
    dateFromRef,
    purposeRef,
    approverRef,
    approverId,
    approverName,
    errorDateFrom,
    handleChangeDateFrom,
  } = useOBL();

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
      type: "OBL",
      DateFiled: DateToday("datetime"),
      OBDate: ConvertDateTime(dateFromRef.current?.value),
      Purpose: purposeRef.current?.value,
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
            label="Date"
            id="date-and-time"
            ref={dateFromRef}
            type="datetime-local"
            onBlur={handleChangeDateFrom}
            required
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
          <Input
            label="Purpose"
            id="purpose"
            ref={purposeRef}
            textarea="true"
            required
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

export default FormObl;
