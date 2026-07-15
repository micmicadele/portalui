import { ParseNumber } from "@utils/ParseNumber";
import React from "react";

const CreditedEarnings = ({ salary }) => {
  const { Remarks, Net4 } = salary;

  return (
    <div className="w-[100%]">
      <h3 className="table-header">Credited Earnings </h3>
      <div className="td-flex">
        <div>{Remarks?.trim()}</div>
        <div>{ParseNumber(Net4)}</div>
      </div>
    </div>
  );
};

export default CreditedEarnings;
