import React from "react";
import RowAdvance from "./RowAdvance";
import RowLoan from "./RowLoan";

const LoanAdvances = ({ loans, advances }) => {
  return (
    <div className="w-[50%]">
      <div>
        <h3 className="table-header">Loans and Advances </h3>
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-black">
              <th className="w-[60%] text-center">Particulars</th>
              <th className="w-[20%]">Due</th>
              <th className="w-[20%] text-right">Balance</th>
            </tr>
          </thead>
          <tbody>
            {loans?.map((x, index) => (
              <RowLoan {...x} key={index} />
            ))}
            {advances?.map((x, index) => (
              <RowAdvance {...x} key={index} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LoanAdvances;
