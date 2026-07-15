import Input from "@components/ui/Input";
import usePayrollAdjustments from "../hooks/usePayrollAdjustments";
import {
  useCheckPayrollAdjustmentsMutation,
  useSavePayrollAdjustmentsMutation,
} from "../services/payrolladjustmentsSlice";
import React, { useEffect } from "react";
import { toast } from "react-toastify";
import LoadingSpinner from "@components/ui/LoadingSpinner";

const FormIndex = ({ handleExtractButton }) => {
  const {
    user,
    PayFreq,
    dateToAdjust,
    typeRef,
    typeAdj,
    typeOt,
    typeOfOtRef,
    minsRef,
    daysRef,
    reasonRef,
    approverId,
    excessRef,
    disOT,
    disMin,
    disDay,
    approverName,
    amountRef,
    selectedOT,
    selectType,
    selectedMinutes,
    selectedDays,
    clearInputs,
  } = usePayrollAdjustments();

  const [checkData, { data: check }] = useCheckPayrollAdjustmentsMutation();
  const [saveData, { data: fileData, isLoading }] =
    useSavePayrollAdjustmentsMutation();

  const isExisting = () => {
    const ot = typeOfOtRef?.current.value;
    const newOT = ot.split(" | ");
    const type = parseInt(newOT[0]);
    const data = {
      adjid: typeRef?.current?.value,
      otid: type,
      empid: user?.EmpID,
      adjdate: dateToAdjust?.current?.value,
    };
    checkData(data);
  };

  useEffect(() => {
    if (check?.status === 201) {
      toast.warn(`${check.message}`);
      clearInputs();
    }

    if (fileData?.status === 201) {
      toast.success(`${fileData.message}`);
      clearInputs();
    } else if (fileData?.status === 400) {
      toast.error(`${fileData.message}`);
    }
  }, [check, fileData]);

  const handleSubmitPayrollAdj = (e) => {
    e.preventDefault();
    const ot = typeOfOtRef?.current.value;
    const newOT = ot.split(" | ");
    const type = parseInt(newOT[0]);
    const otdetails = newOT[3];

    const data = {
      payfreq: PayFreq,
      adjid: typeRef.current?.value,
      otid: type,
      otdetails: otdetails,
      empid: user?.EmpID,
      adjdate: dateToAdjust.current?.value,
      reason: reasonRef.current?.value,
      approverid: approverId,
      excessreg: excessRef.current.value,
      amount: amountRef.current.value,
      days: daysRef.current.value,
      mins: minsRef.current.value,
    };

    saveData(data);
  };

  return (
    <>
      <form onSubmit={handleSubmitPayrollAdj}>
        <div className="flex flex-col gap-1">
          <Input
            label="Date to be Adjusted"
            id="start-date"
            ref={dateToAdjust}
            type="date"
          />
          <Input
            label="Type of Adjustment"
            id="type"
            select="true"
            choices={typeAdj}
            ref={typeRef}
            onChange={selectType}
          />
          <div className="form-group">
            <label>Type of Overtime</label>
            <select
              className="form-input"
              label="Type of Adjustment"
              id="type"
              ref={typeOfOtRef}
              onChange={selectedOT}
              disabled={disOT}
            >
              <option value="" ovrate="" plusxs="">
                ---
              </option>
              {typeOt.map((choice, index) => (
                <option
                  value={choice.value}
                  key={index}
                  ovrate={choice.OvRate}
                  plusxs={choice.PlusXS}
                >
                  {choice.label}
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <Input
              label="Minutes"
              type="number"
              ref={minsRef}
              disabled={disMin}
              step="any"
              onBlur={selectedMinutes}
            />
            <Input
              label="Days"
              id="days"
              ref={daysRef}
              disabled={disDay}
              type="number"
              step="any"
              onBlur={selectedDays}
            />
          </div>

          <div className="flex gap-2">
            <Input
              label="Amount"
              id="amnt"
              type="number"
              disabled
              ref={amountRef}
            />
            <Input
              label="Excess"
              id="excess"
              type="number"
              disabled
              ref={excessRef}
            />
          </div>
          <Input
            label="Reason"
            id="reason"
            ref={reasonRef}
            onClick={isExisting}
          />
          <Input
            label="Approved By"
            id="approver"
            type="text"
            readOnly
            defaultValue={approverName}
          />
        </div>

        <div className="flex justify-center items-center gap-10 mt-5">
          <button
            className="px-4 py-2 bg-green-600 rounded-md text-white"
            type="submit"
            disabled={isLoading}
          >
            {isLoading && <LoadingSpinner />}
            Save
          </button>
          <button
            className="px-4 py-2 bg-orange-600 rounded-md text-white"
            type="button"
            onClick={handleExtractButton}
          >
            Details
          </button>
        </div>
      </form>
    </>
  );
};

export default FormIndex;
