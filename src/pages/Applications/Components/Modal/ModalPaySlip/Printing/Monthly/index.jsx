import { ParseNumber } from "@utils/ParseNumber";
import React from "react";
import Adjustments from "./Adjustments";
import CreditedEarnings from "./CreditedEarning";
import Deductibles from "./Deductibles";
import GPI from "./GPI";
import Header from "./Header";
import LoanAdvances from "./LoanAdvances";
import OvertimeNd from "./OvertimeNd";
import PayrollSummary from "./PayrollSummary";

const Monthly = React.forwardRef((props, ref) => {
  const { data } = props;
  const { salary, leaves, advances, loan, otNd, insurance, adjustments } = data;
  const {
    bpay,
    ecola,
    allowt,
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
    credited_earnings: bpay + ecola + allowt + ot + nd + holprem + adjtax,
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
          <Deductibles salary={data?.salary} deducloan={data?.deducloan} />
          {/* Right Column End */}
        </div>

        {/* Start of 2th Row */}
        <div className="flex gap-2 mt-4">
          {/* Left Column Start */}
          <LoanAdvances loans={data?.loan} advances={data?.advances} />
          {/* Left Column End */}
          {/* Right Column Start */}
          <PayrollSummary salary={data?.salary} />
          {/* Right Column End */}
        </div>
        {/* End of 2th Row */}

        {/* Start of 3rd Row */}
        <div className="flex gap-2 mt-4">
          <OvertimeNd otNd={data?.otNd} />
        </div>
        {/* End of 3rd Row */}
      </div>
    </>
  );
});

export default Monthly;
