import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const Deductibles = ({ salary, leaves, total }) => {
  const { absent, sus, gross } = salary;
  const { late, ut } = leaves;
  const { credited_earnings, deduction } = total;

  return (
    <div className="w-[50%]">
      <div>
        <h3 className="table-header">Deductibles </h3>
        <div className="td-flex ">
          <div>Absences</div>
          <div>0.00</div>
        </div>
        <div className="td-flex">
          <div>Suspension</div>
          <div>0.00</div>
        </div>
        <div className="td-flex">
          <div>Late</div>
          <div>{late}</div>
        </div>
        <div className="td-flex">
          <div>Undertime</div>
          <div>{ut}</div>
        </div>
      </div>

      <div className="mt-5 font-bold">
        <h3 className="table-header">Gross income </h3>
        <div className="td-flex">
          <div>Credited Earnings</div>
          <div>{ParseNumber(credited_earnings)}</div>
        </div>
        <div className="td-flex">
          <div>(LESS) - Deductibles</div>
          <div>{ParseNumber(deduction)}</div>
        </div>
        <div className="td-flex">
          <div>Total Gross</div>
          <div>{ParseNumber(gross)}</div>
        </div>
      </div>
    </div>
  );
};

export default Deductibles;
