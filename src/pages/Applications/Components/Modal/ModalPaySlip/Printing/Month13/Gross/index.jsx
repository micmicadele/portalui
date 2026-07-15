import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const Gross = ({ salary, total }) => {
  const { BPay } = salary;
  const { deduction } = total;

  return (
    <div className="w-[50%]">
      <div className="font-bold">
        <h3 className="table-header">Gross income </h3>
        <div className="td-flex">
          <div>Credited Earnings</div>
          <div>{BPay}</div>
        </div>
        <div className="td-flex">
          <div>(LESS) - Deductibles</div>
          <div>{deduction}</div>
        </div>
      </div>
    </div>
  );
};

export default Gross;
