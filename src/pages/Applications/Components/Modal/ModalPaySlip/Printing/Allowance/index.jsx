import { ParseNumber } from "@utils/ParseNumber";
import React from "react";
import Adjustments from "./Adjustments";
import CreditedEarnings from "./CreditedEarning";
import Deductibles from "./Deductibles";
import GPI from "./GPI";
import Header from "./Header";
import LoanAdvances from "./LoanAdvances";
import OvertimeNd from "./OvertimeNd";

const Allowance = React.forwardRef((props, ref) => {
  const { data } = props;
  const { salary, leaves, advances, loan, otNd, insurance, adjustments } = data;
  const {
    bpay,
    ecola,
    amount,
    ot,
    nd,
    holprem,
    adjtax,
    sus,
    late,
    absent,
    ut,
    wtax,
    sssprem,
    pagprem,
    phealth,
    cfund,
    sssmpf,
    gross,
    deduc,
    net,
  } = salary;

  const totals = {
    credited_earnings: amount,
    deduction: absent + ut + late + sus,
    deductibles:
      absent +
      ut +
      late +
      sus +
      wtax +
      sssprem +
      pagprem +
      phealth +
      cfund +
      sssmpf,
  };

  return (
    <>
      <div ref={ref} className="px-[40px] text-sm mt-10">
        {/* HEADER START */}
        <Header data={data?.salary} />
        {/* HEADER END */}

        <div className="flex gap-2 mt-2">
          {/* Left Column Start */}
          <CreditedEarnings salary={data?.salary} leaves={data?.leaves} />
          {/* Left Column End */}
          {/* Right Column Start */}
          <Deductibles
            salary={data?.salary}
            leaves={data?.leaves}
            total={totals}
          />
          {/* Right Column End */}
        </div>

        {/* Start of 2nd Row */}
        <div className="flex gap-2 mt-2">
          {/* Left Column Start */}
          <GPI {...data?.salary} />
          {/* Left Column End */}
          {/* Right Column Start */}
          <LoanAdvances loans={data?.loan} advances={data?.advances} />
          {/* Right Column End */}
        </div>
        {/* End of 2nd Row */}

        {/* Start of 3rd Row */}
        <div className="w-full mt-4">
          <h3 className="table-header">Payroll Summary</h3>
          <div className="w-[50%] ml-auto font-bold text-xl mt-1">
            <div className="td-flex py-1 border-b-2">
              <div>Gross Allowance:</div>
              <div>{ParseNumber(data?.salary?.amount)}</div>
            </div>
            <div className="td-flex py-1 border-b-2">
              <div>Total Deductions:</div>
              <div>0.00</div>
            </div>
            <div className="td-flex py-1 border-b-2">
              <div>Net Income:</div>
              <div>{ParseNumber(data?.salary?.amount)}</div>
            </div>
          </div>
        </div>

        {/* End of 3rd Row */}

        {/* Start of 4th Row */}
        <div className="flex gap-2 mt-4">
          {/* Left Column Start */}
          <Adjustments adjustments={data?.adjustments} />
          {/* Left Column End */}
          <OvertimeNd />
        </div>
        {/* End of 4th Row */}
      </div>
    </>
  );
});

export default Allowance;
