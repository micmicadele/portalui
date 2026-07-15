import Datalist from "@components/ui/Datalist";
import Input from "@components/ui/Input";
import { useAddObApplicationMutation } from "@pages/Applications/Services/applicationSlice";
import { DateTimeFormatter, DateToday } from "@utils/DateFormatter";
import React from "react";
import { useEffect } from "react";
import { toast } from "react-toastify";
import useOB from "../../WFH/FormWFH/Hooks/useOB";

const FormCCTV = ({ closeModal }) => {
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

  const [addObApplication, { isLoading, isSuccess, isError, error, data }] =
    useAddObApplicationMutation();

  useEffect(() => {
    if (data?.status === 201) {
      toast.success(`${data.message}`);
      closeModal();
    }

    if (isError) {
      console.error(error);
      // toast.error(`${error.message}`);
    }
  }, [data, error]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const [contactPerson] = employees.filter(
      (x) => x.value === contactPersonRef.current?.value
    );
    const [notedBy] = employees.filter(
      (x) => x.value === notedByRef.current?.value
    );
    const [approvedBy] = employees.filter(
      (x) => x.value === approvedByRef.current?.value
    );

    const data = {
      EmpId: user?.EmpID,
      DateFiled: DateToday(),
      Origin: originRef.current?.value,
      Destination: destinationRef.current?.value,
      DepDate: DateTimeFormatter(dateTimeRef.current?.value),
      EstNoDays: +noOfDaysRef.current?.value,
      ActNoDays: +noOfDaysRef.current?.value,
      Purpose: purposeRef.current?.value,
      PerDiem: +diemRef.current?.value,
      Transpo: +transpoRef.current?.value,
      Others: +othersRef.current?.value,
      ContactId: +contactPerson?.label,
      ContactName: contactPersonRef.current?.value,
      ApprovedBy: +approvedBy?.label,
      NotedBy: +notedBy?.label,
      forwardto: approverId,
    };

    addObApplication(data);
  };
  return (
    <form onSubmit={handleSubmit}>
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
        <Input label="No Of Days." id="numDays" ref={noOfDaysRef} type="text" />
      </div>

      <div className="flex gap-3">
        {errorDateFrom && (
          <span className="text-red-500 text-sm flex-1">
            Already Filed in this date
          </span>
        )}
      </div>

      <div className="mt-2">
        <Input label="Purpose" id="purpose" ref={purposeRef} textarea="true" />
      </div>

      <div className="mt-2 flex items-center gap-3">
        <Input label="Transpo" id="transpo" ref={transpoRef} />
        <Input label="Diem" id="diem" ref={diemRef} />
      </div>

      <div className="mt-2">
        <Input label="Others" id="others" ref={othersRef} />
      </div>

      <div className="mt-2 flex items-center gap-3">
        <Input
          label="Forward To"
          id="forward-to"
          ref={forwardToRef}
          type="text"
          disabled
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

      <div className="mt-3 text-right">
        <button className="btn-primary px-4 py-2" type="submit">
          Create
        </button>
      </div>
    </form>
  );
};

export default FormCCTV;
