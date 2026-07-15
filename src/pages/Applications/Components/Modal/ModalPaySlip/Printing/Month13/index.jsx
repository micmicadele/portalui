import { ParseNumber } from "@utils/ParseNumber";
import React from "react";
import CreditedEarnings from "./CreditedEarning";
import Header from "./Header";
import Gross from "./Gross";
import Deductibles from "./Deductibles";

const Month13 = React.forwardRef((props, ref) => {
  const { data } = props;
  const { salary, leaves } = data;

  const { BPay, AbsAmt, SusAmt, ktfloan } = salary;
  const { ut, late } = leaves;

  const totals = {
    credited_earnings: BPay,
    deduction: AbsAmt + SusAmt + ktfloan,
    absSus: AbsAmt + SusAmt,
    deductibles: SusAmt + AbsAmt + ut + late + ktfloan,
  };

  return (
    <>
      <div ref={ref} className="px-[40px] text-sm mt-10">
        {/* HEADER START */}
        <Header data={data?.salary} />
        {/* HEADER END */}

        <div className="flex gap-2 mt-2">
          {/* Left Column Start */}
          <CreditedEarnings salary={data?.salary} total={totals} />
          {/* Left Column End */}
          {/* Right Column Start */}
          <Gross salary={data?.salary} total={totals} />
          {/* Right Column End */}
        </div>

        {/* Start of 2nd Row */}
        <div className="flex gap-2 mt-2">
          {/* Left Column Start */}
          {/* <Deductibles salary={data?.salary} /> */}
          {/* Left Column End */}
          {/* Right Column Start */}
          <div></div>
          {/* Right Column End */}
        </div>
        {/* End of 2nd Row */}

        {/* Start of 3rd Row */}
        <div className="w-full mt-4">
          <h3 className="table-header">Payroll Summary</h3>
          <div className="w-[50%] ml-auto font-bold text-xl mt-1">
            <div className="td-flex py-1 border-b-2">
              <div>Gross Income:</div>
              <div>{ParseNumber(data?.salary?.Gross)}</div>
            </div>
            <div className="td-flex py-1 border-b-2">
              <div>Total Deductions:</div>
              <div>{ParseNumber(totals?.deductibles)}</div>
            </div>
            <div className="td-flex py-1 border-b-2">
              <div>Net Income:</div>
              <div>{ParseNumber(data?.salary?.Net)}</div>
            </div>
          </div>
        </div>

        {/* End of 3rd Row */}
      </div>
    </>
  );
});

export default Month13;
