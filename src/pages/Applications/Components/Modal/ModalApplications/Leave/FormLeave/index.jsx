import moment from "moment/moment";
import { toast } from "react-toastify";
import Input from "@components/ui/Input";
import React, { useEffect, useState } from "react";
import useToggle from "@hooks/useToggle";
import { DateToday } from "@utils/DateFormatter";
import FormButton from "@components/ui/FormButton";
import ConfirmModal from "@components/ui/ConfirmModal";
import useLeave from "../../WFH/FormWFH/Hooks/useLeave";
import { useApplication } from "../../hooks/useApplication";

const femaleChoices = [
  { label: "-", value: "" },
  { label: "Vacation Leave", value: "VL" },
  { label: "Sick Leave", value: "SL" },
  { label: "Emergency Leave", value: "EL" },
  { label: "Bereavement Leave", value: "BL" },
  { label: "Maternity Leave", value: "ML" },
  { label: "Magna Carta Leave", value: "MCL" },
];

const maleChoices = [
  { label: "-", value: "" },
  { label: "Vacation Leave", value: "VL" },
  { label: "Sick Leave", value: "SL" },
  { label: "Emergency Leave", value: "EL" },
  { label: "Bereavement Leave", value: "BL" },
  { label: "Paternity Leave", value: "PL" },
];

const leaveChoices = { Male: maleChoices, Female: femaleChoices };

const FormLeave = ({ closeModal, leaveType, setLeaveType }) => {
  const {
    user,
    dateFromRef,
    dateToRef,
    reasonRef,
    noOfDaysRef,
    approverId,
    approverName,
    approverRef,
    errorDateFrom,
    errorDateTo,
    errorNoOfDays,
    computedDays,
    handleChangeDateFrom,
    handleChangeDateTo,
    handleChangeNoOfDays,
  } = useLeave();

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

    const checkDate = moment(dateFromRef.current?.value).isAfter(moment());

    if (leaveType == "SL" && checkDate)
      return toast.error("User can't file advance sick leave.");

    if (errorDateFrom)
      return toast.error(
        "This application already exists, please check duplicate application!",
      );
    if (errorDateTo) return toast.error("Invalid Date Range");
    if (errorNoOfDays) return toast.error("Invalid Number Of Days");

    const data = {
      EmpId: user?.EmpID,
      type: "LV",
      DateFiled: DateToday("datetime"),
      LeaveType: leaveType,
      OrigSched: dateFromRef.current?.value,
      StartDate: dateFromRef.current?.value,
      EndDate: dateToRef.current?.value,
      NoOfDays: noOfDaysRef.current?.value,
      Reason: reasonRef.current?.value,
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
    if (!leaveType) {
      toast.warn("Please select a leave type first.");
      return;
    }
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
            label="Leave Type"
            id="leave-type"
            value={leaveType}
            onChange={(e) => setLeaveType(e.target.value)}
            select="true"
            choices={leaveChoices[user?.Sex] ?? maleChoices}
          />
        </div>

        <div className="mt-2 flex items-center gap-3">
          <Input
            label="Date From"
            id="date-from"
            ref={dateFromRef}
            type="date"
            onBlur={handleChangeDateFrom}
          />
          <Input
            label="Date To"
            id="date-to"
            ref={dateToRef}
            type="date"
            min={dateFromRef.current?.value}
            onBlur={handleChangeDateTo}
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

        <div className="mt-2 flex items-center gap-3">
          <Input
            label="No Of Days."
            id="numDays"
            ref={noOfDaysRef}
            type="number"
            step="0.5"
            min={computedDays - 0.5}
            max={computedDays}
            onBlur={handleChangeNoOfDays}
          />
        </div>

        <div className="flex gap-3">
          {errorNoOfDays && (
            <span className="text-red-500 text-sm flex-1">
              Invalid Number of Days
            </span>
          )}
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
    </>
  );
};

export default FormLeave;
