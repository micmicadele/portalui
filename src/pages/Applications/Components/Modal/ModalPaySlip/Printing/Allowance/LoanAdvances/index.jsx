import React from "react";
import RowAdvance from "./RowAdvance";
import RowLoan from "./RowLoan";

const LoanAdvances = ({ loans, advances }) => {
  return (
    <div className="w-[60%]">
      <div>
        <h3 className="table-header">Loans and Advances </h3>
        <table className="w-full">
          <thead>
            <tr className="border-b border-black">
              <th className="w-[60%] text-left">Particulars</th>
              <th className="w-[20%]">Due</th>
              <th className="w-[20%] text-right">Balance</th>
            </tr>
          </thead>
          <tbody>
            {/* {loans?.map((x, index) => (
              <RowLoan {...x} key={index} />
            ))}
            {advances?.map((x) => (
              <RowAdvance {...x} key={index} />
            ))} */}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LoanAdvances;
