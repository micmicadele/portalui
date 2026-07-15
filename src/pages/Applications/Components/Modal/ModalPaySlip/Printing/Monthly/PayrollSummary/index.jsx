import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const PayrollSummary = ({ salary }) => {
  const { gross, deduc, net } = salary;
  return (
    <div className="w-[50%] ml-auto font-bold mt-1">
      <div className="td-flex py-2 border-b-2">
        <div>Gross Income:</div>
        <div>{ParseNumber(gross)}</div>
      </div>
      <div className="td-flex py-2 border-b-2">
        <div>Less: Total Deductions:</div>
        <div>{ParseNumber(deduc)}</div>
      </div>
      <div className="td-flex py-2 border-b-2">
        <div>Net Income:</div>
        <div>{ParseNumber(net)}</div>
      </div>
    </div>
  );
};

export default PayrollSummary;
