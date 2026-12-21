import Datalist from "@components/ui/Datalist";
import Input from "@components/ui/Input";
import { DateTimeFormatter, DateToday } from "@utils/DateFormatter";
import React, { useState } from "react";
import { ParseNumber } from "@utils/ParseNumber";
import { useEffect } from "react";
import { toast } from "react-toastify";
import useOB from "../../WFH/FormWFH/Hooks/useOB";
import FormButton from "@components/ui/FormButton";
import ConfirmModal from "@components/ui/ConfirmModal";
import useToggle from "@hooks/useToggle";
import { useApplication } from "../../hooks/useApplication";

const FormObt = ({ closeModal }) => {
  const {
    user,
    originRef,
    destinationRef,
    dateTimeRef,
    noOfDaysRef,
    purposeRef,
    transpoRef,
    diemRef,
    othersRef,
    forwardToRef,
    notedByRef,
    approvedByRef,
    contactPersonRef,
    employees,
    branches,
    approverId,
    approverName,
    errorDateFrom,
    handleChangeDateFrom,
  } = useOB();

  const [status, setStatus] = useState(0);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useToggle(false);
  const [RecordNo, setRecordNo] = useState("");
  const [isLoading, setLoading] = useToggle(false);
  const { handleApplication } = useApplication();

  useEffect(() => {
    if (status != 0) setLoading(false);
    if (status === 200) {
      toast.success(message);
      printOBT();
      closeModal();
    }

    if (status === 400) {
      setStatus(0);
      toast.error(message);
    }
  }, [status, message]);

  const printOBT = async () => {
    await window.open(
      `http://10.128.0.177:9000/hr-rest-api/api/reports/lvobotwfh-monitoring/print-filed-obt/${RecordNo}/${user?.EmpID}`,
      "OBT Form",
      "width=1200,height=800,status=1,toolbar=1,menubar=1",
    );
  };

  const handleSubmit = async () => {
    setOpen((val) => !val);

    if (errorDateFrom)
      return toast.error(
        "This application already exists, please check duplicate application!",
      );

    const [contactPerson] = employees.filter(
      (x) => x.value === contactPersonRef.current?.value,
    );
    const [notedBy] = employees.filter(
      (x) => x.value === notedByRef.current?.value,
    );
    const [approvedBy] = employees.filter(
      (x) => x.value === approvedByRef.current?.value,
    );

    setLoading(true);
    const data = {
      EmpId: user?.EmpID,
      type: "OBT",
      DateFiled: DateToday("datetime"),
      Origin: originRef.current?.value,
      Destination: destinationRef.current?.value,
      DepDate: DateTimeFormatter(dateTimeRef.current?.value),
      EstNoDays: noOfDaysRef.current?.value ?? 1,
      ActNoDays: noOfDaysRef.current?.value ?? 1,
      Purpose: purposeRef.current?.value,
      PerDiem: diemRef.current?.value ?? 0,
      Transpo: transpoRef.current?.value ?? 0,
      Others: othersRef.current?.value ?? 0,
      ContactId: contactPerson ? +contactPerson?.label : 0,
      ContactName: contactPersonRef.current?.value,
      Approvedby: approvedBy
        ? +approvedBy?.label
        : approvedByRef.current?.value,
      Notedby: notedBy ? +notedBy?.label : notedByRef.current?.value,
      UserId: approverId,
    };

    const {
      message: messageRequest,
      status: statusRequest,
      data: response,
    } = await handleApplication(data);

    setRecordNo(response?.RecordNo);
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
          <Datalist
            label="Origin"
            id="origin"
            ref={originRef}
            select="true"
            choices={branches}
          />
          <Datalist
            label="Destination"
            id="destination"
            ref={destinationRef}
            select="true"
            choices={branches}
          />
        </div>

        <div className="mt-2 flex items-center gap-3">
          <Input
            label="Date and Time"
            id="date-and-time"
            ref={dateTimeRef}
            type="datetime-local"
            onBlur={handleChangeDateFrom}
          />
          <Input
            label="No Of Days."
            id="numDays"
            ref={noOfDaysRef}
            type="number"
            defaultValue={1}
            min={0.5}
            step={0.5}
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
          />
        </div>

        <div className="mt-2 flex items-center gap-3">
          <Input
            label="Transpo"
            id="transpo"
            ref={transpoRef}
            type="number"
            defaultValue={0}
          />
          <Input
            label="Diem"
            id="diem"
            ref={diemRef}
            type="number"
            defaultValue={0}
          />
        </div>

        <div className="mt-2">
          <Input
            label="Others"
            id="others"
            ref={othersRef}
            type="number"
            defaultValue={0}
          />
        </div>

        <div className="mt-2 flex items-center gap-3">
          <Input
            label="Forward To"
            id="forward-to"
            ref={forwardToRef}
            type="text"
            readOnly
            defaultValue={approverName}
          />
          <Datalist
            label="Noted By"
            id="noted-by"
            ref={notedByRef}
            type="text"
            choices={employees}
          />
        </div>

        <div className="mt-2 flex items-center gap-3 max-w-full">
          <Datalist
            label="Approved By"
            id="approved-by"
            ref={approvedByRef}
            type="text"
            choices={employees}
            className="form-input max-w-[278px]"
          />
          <Datalist
            label="Contact Person"
            id="contact-person"
            ref={contactPersonRef}
            type="text"
            choices={employees}
            className="form-input max-w-[278px]"
          />
        </div>

        <FormButton isLoading={isLoading} title="Create" />
      </form>
    </>
  );
};

export default FormObt;
