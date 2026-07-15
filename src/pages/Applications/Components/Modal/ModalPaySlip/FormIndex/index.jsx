import Input from "@components/ui/Input";
import LoadingSpinner from "@components/ui/LoadingSpinner";
import usePayslip from "../hooks/usePayslip";
import Allowance from "../Printing/Allowance";
import Bonus from "../Printing/Bonus";
import Month13 from "../Printing/Month13";
import Monthly from "../Printing/Monthly";
import SemiMonthly from "../Printing/SemiMonthly";
import { toast } from "react-toastify";

const payrollTypeChoices = [
  { label: "Payroll", value: "Payroll" },
  { label: "Allowance", value: "Allowance" },
  { label: "13th Month", value: "13th Month" },
  { label: "Bonus", value: "Bonus" },
];

const payMonthChoices = [
  { label: "January", value: "JANUARY" },
  { label: "February", value: "FEBRUARY" },
  { label: "March", value: "MARCH" },
  { label: "April", value: "APRIL" },
  { label: "May", value: "MAY" },
  { label: "June", value: "JUNE" },
  { label: "July", value: "JULY" },
  { label: "August", value: "AUGUST" },
  { label: "September", value: "SEPTEMBER" },
  { label: "October", value: "OCTOBER" },
  { label: "November", value: "NOVEMBER" },
  { label: "December", value: "DECEMBER" },
];

const cutOffChoices = [
  { label: "First Cut Off", value: 1 },
  { label: "Second Cut Off", value: 2 },
];

const FormIndex = () => {
  const {
    user,
    currentYear,
    passwordError,
    formIsValid,
    typeRef,
    monthRef,
    cutOffRef,
    payYearRef,
    passwordRef,
    handlePasswordBlur,
    handleTypeChange,
    showCutoff,
    reportType,
    isLoading,
    data,
    componentRef,
    handlePrint,
  } = usePayslip();

  const handleSubmitPayslip = (e) => {
    e.preventDefault();
    const id = toast.loading("Please wait...");
    handlePrint();
    toast.update(id, {
      render: "Data found.",
      type: "success",
      isLoading: false,
      autoClose: 2000,
    });
  };

  let reportToPrint = "";
  if (reportType === "Payroll") {
    if (user?.PayFreq === "Monthly") {
      reportToPrint = <Monthly data={data} ref={componentRef} />;
    } else {
      reportToPrint = <SemiMonthly data={data} ref={componentRef} />;
    }
  } else if (reportType === "13th Month") {
    reportToPrint = <Month13 data={data} ref={componentRef} />;
  } else if (reportType === "Allowance") {
    reportToPrint = <Allowance data={data} ref={componentRef} />;
  } else if (reportType === "Bonus") {
    reportToPrint = <Bonus data={data} ref={componentRef} />;
  }

  return (
    <>
      <form>
        <div className="flex flex-col gap-4">
          <Input
            label="Type"
            id="type"
            ref={typeRef}
            select="true"
            choices={payrollTypeChoices}
            required
            onChange={handleTypeChange}
          />
          <Input
            label="Pay Month"
            id="paymonth"
            ref={monthRef}
            select="true"
            choices={payMonthChoices}
            required
          />
          {showCutoff && (
            <Input
              label="Cut off"
              id="cutoff"
              ref={cutOffRef}
              select="true"
              choices={cutOffChoices}
              required
            />
          )}

          <Input
            label="Pay Year"
            id="payyear"
            ref={payYearRef}
            type="text"
            defaultValue={currentYear}
            required
          />
          {/* <Input
            label="Password"
            id="password"
            ref={passwordRef}
            type="password"
            className={`form-input ${passwordError && "border-red-500"}`}
            onBlur={handlePasswordBlur}
            required
            title="Note: Password po ito ng portal account niyo."
          /> */}
        </div>
        <div className="flex justify-center items-center gap-10 mt-5">
          <button
            className="px-4 py-2 bg-green-600 rounded-md text-white disabled:opacity-60"
            onClick={handleSubmitPayslip}
          >
            {isLoading && <LoadingSpinner />}
            {isLoading ? "Processing" : "Extract"}
          </button>
        </div>
      </form>

      {data?.salary && <div className="hidden">{reportToPrint}</div>}
    </>
  );
};

export default FormIndex;
