import Input from "@components/ui/Input";
import FormButton from "@components/ui/FormButton";
import { useAddWfhApplicationMutation } from "@pages/Applications/Services/applicationSlice";
import { DateToday } from "@utils/DateFormatter";
import React from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import useWFH from "./Hooks/useWFH";
import ConfirmModal from "@components/ui/ConfirmModal";
import useToggle from "@hooks/useToggle";

const FormWFH = ({ closeModal }) => {
  const {
    dateFromRef,
    dateToRef,
    reasonRef,
    user,
    projectNameRef,
    approverId,
    approverName,
    projectCodeRef,
    approverRef,
    errorDateFrom,
    errorDateTo,
    handleChangeDateFrom,
    handleChangeDateTo,
    projectCodeValue,
  } = useWFH();

  const [open, setOpen] = useToggle(false);
  const [addFile, { isLoading, isSuccess, data, isError, error }] =
    useAddWfhApplicationMutation();

  useEffect(() => {
    if (data?.status === 201) {
      toast.success(`${data.message}`);

      // BROADCAST via Pusher

      closeModal();
    }

    if (isError) toast.error(`${error?.data?.message}`);
  }, [data, error]);

  const handleSubmit = () => {
    setOpen((val) => !val);

    if (errorDateFrom)
      return toast.error(
        "This application already exists, please check duplicate application!",
      );
    if (errorDateTo) return toast.error("Invalid Date Range");

    const data = {
      EmpId: user?.EmpID,
      StartTime: dateFromRef.current?.value,
      EndTime: dateToRef.current?.value,
      Reason: reasonRef.current?.value,
      Projcode: projectCodeRef.current?.value,
      Projname: projectNameRef.current?.value
        ? projectNameRef.current?.value
        : "",
      forwardto: approverId,
      DateFiled: DateToday("datetime"),
      wfhDate: dateFromRef.current?.value,
    };

    addFile(data);
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    setOpen(true);
  };

  return (
    <>
      <ConfirmModal
        open={open}
        onConfirm={handleSubmit}
        loading={isLoading}
        onCancel={() => setOpen((val) => !val)}
      />
      <form onSubmit={handleConfirm}>
        <div className="flex items-center gap-3">
          <Input
            label="Date From"
            id="date-from"
            ref={dateFromRef}
            type="date"
            onChange={handleChangeDateFrom}
            required
          />
          <Input
            label="Date To"
            id="date-to"
            ref={dateToRef}
            type="date"
            min={dateFromRef.current?.value}
            error={errorDateTo}
            onChange={handleChangeDateTo}
            required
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
            label="Reason"
            id="reason"
            ref={reasonRef}
            textarea="true"
            required
            type="text"
          />
        </div>

        <div className="mt-2 flex items-center gap-3">
          <Input
            label="Project Name"
            id="projectName"
            ref={projectNameRef}
            type="text"
            required
          />
          <Input
            label="Project Code"
            id="projectCode"
            ref={projectCodeRef}
            type="text"
            defaultValue={projectCodeValue}
            readOnly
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

export default FormWFH;
