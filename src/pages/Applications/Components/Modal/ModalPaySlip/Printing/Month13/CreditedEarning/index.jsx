import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const CreditedEarnings = ({ salary, total }) => {
  const { BPay, ktfloan } = salary;
  const { absSus } = total;
  return (
    <div className="w-[50%]">
      <h3 className="table-header">Credited Earnings </h3>
      <div className="td-flex">
        <div>Basic Pay</div>
        <div>{ParseNumber(BPay)}</div>
      </div>
      <div className="td-flex">
        <div>Absences / Suspension</div>
        <div>{ParseNumber(absSus)}</div>
      </div>
      <div className="td-flex">
        <div>KTF</div>
        <div>{ParseNumber(ktfloan)}</div>
      </div>
    </div>
  );
};

export default CreditedEarnings;
