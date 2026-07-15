import Input from "@components/ui/Input";
import React from "react";

const applicationChoices = [
  { label: "-", value: "" },
  { label: "WFH", value: "wfh" },
  { label: "Leave", value: "leave" },
  { label: "Overtime", value: "overtime" },
  { label: "Undertime", value: "undertime" },
  { label: "Change Rest Day", value: "crd" },
  { label: "Official Business Trip (OBT) ", value: "obt" },
  { label: "Official Business Lunch (OBL) ", value: "obl" },
  // { label: "Late Arrival Consideration ", value: "late" },
];
const FormIndex = ({
  onClickBtnCreate,
  onClickBtnExtract,
  applicationType,
  setApplicationType,
  startDateRef,
  endDateRef,
}) => {
  return (
    <>
      <div className="grid grid-cols-12 border-b-2 pb-[15px]">
        <div className="col-span-10">
          <Input
            label="Type"
            select="true"
            id="type"
            value={applicationType}
            onChange={(e) => setApplicationType(e.target.value)}
            choices={applicationChoices}
          />
        </div>
        <div className="col-span-2 flex items-end justify-end">
          <button
            className="px-4 py-2 bg-green-600 rounded-md text-white mt-auto ml-auto"
            onClick={onClickBtnCreate}
          >
            Create
          </button>
        </div>
      </div>
      <hr />
      <div className="flex mt-2 gap-4">
        <Input
          label="Start Date"
          id="start-date"
          ref={startDateRef}
          type="date"
        />
        <Input label="End Date" id="end-date" ref={endDateRef} type="date" />
      </div>
      <div className="flex justify-center items-center gap-10 mt-5">
        <button
          className="px-4 py-2 bg-orange-600 rounded-md text-white"
          onClick={onClickBtnExtract}
        >
          Extract
        </button>
      </div>
    </>
  );
};

export default FormIndex;
